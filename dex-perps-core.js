/* Sectora DEX · Perps sobre Hyperliquid: nucleo sin pantalla (API, firmas y formato de precios).
   - Los usuarios operan con su propia cuenta de Hyperliquid (no custodial): el dinero nunca pasa por Sectora.
   - Las ordenes las firma un "agente" (clave local del navegador) que el usuario autoriza una vez con su wallet.
     El agente solo puede operar: no puede retirar ni mover fondos.
   - Cada orden lleva el builder code de Sectora (comision 0,05 %), que el usuario aprueba una vez.
   Mismas firmas que el SDK oficial de Hyperliquid (hyperliquid-python-sdk, utils/signing.py). */
(function (root, factory) {
  var api = factory(root.ethers);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SectoraHL = api;
})(typeof window !== "undefined" ? window : globalThis, function (ethers) {
  "use strict";

  var CFG = {
    api: "https://api.hyperliquid.xyz",
    chain: "Mainnet",
    // wallet de comisiones de Sectora (builder). Vacio = las ordenes salen sin comision de Sectora.
    builder: "0xf4eb5c13dc7647cb294608078a4da4996217605c",
    builderFee: 50,          // decimas de punto basico: 50 = 0,05 %
    maxFeeRate: "0.05%",
    agentName: "Sectora DEX",
    slippage: 0.03            // ordenes a mercado: precio limite 3 % peor que el medio (IOC)
  };
  var ZERO = "0x0000000000000000000000000000000000000000";

  /* ---------- msgpack minimo: mismos bytes que msgpack.packb de Python ---------- */
  var TE = new TextEncoder();
  function mp(v, out) {
    if (v === null || v === undefined) { out.push(0xc0); return; }
    if (v === false) { out.push(0xc2); return; }
    if (v === true) { out.push(0xc3); return; }
    if (typeof v === "number") {
      if (!Number.isInteger(v)) throw new Error("msgpack: solo enteros (" + v + ")");
      return mpInt(BigInt(v), out);
    }
    if (typeof v === "bigint") return mpInt(v, out);
    if (typeof v === "string") {
      var b = TE.encode(v), n = b.length;
      if (n < 32) out.push(0xa0 | n);
      else if (n < 256) out.push(0xd9, n);
      else if (n < 65536) out.push(0xda, n >> 8, n & 255);
      else out.push(0xdb, (n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255);
      for (var i = 0; i < n; i++) out.push(b[i]);
      return;
    }
    if (Array.isArray(v)) {
      var m = v.length;
      if (m < 16) out.push(0x90 | m); else if (m < 65536) out.push(0xdc, m >> 8, m & 255);
      else out.push(0xdd, (m >>> 24) & 255, (m >>> 16) & 255, (m >>> 8) & 255, m & 255);
      v.forEach(function (x) { mp(x, out); });
      return;
    }
    if (typeof v === "object") {
      var ks = Object.keys(v).filter(function (k) { return v[k] !== undefined; }), c = ks.length;
      if (c < 16) out.push(0x80 | c); else if (c < 65536) out.push(0xde, c >> 8, c & 255);
      else out.push(0xdf, (c >>> 24) & 255, (c >>> 16) & 255, (c >>> 8) & 255, c & 255);
      ks.forEach(function (k) { mp(k, out); mp(v[k], out); });
      return;
    }
    throw new Error("msgpack: tipo no soportado");
  }
  function be(x, bytes, out) { for (var i = bytes - 1; i >= 0; i--) out.push(Number((x >> BigInt(8 * i)) & 255n)); }
  function mpInt(x, out) {
    if (x >= 0n) {
      if (x < 128n) out.push(Number(x));
      else if (x < 256n) { out.push(0xcc); be(x, 1, out); }
      else if (x < 65536n) { out.push(0xcd); be(x, 2, out); }
      else if (x < 4294967296n) { out.push(0xce); be(x, 4, out); }
      else { out.push(0xcf); be(x, 8, out); }
    } else {
      if (x >= -32n) out.push(Number(x & 255n));
      else if (x >= -128n) { out.push(0xd0); be(x & 0xffn, 1, out); }
      else if (x >= -32768n) { out.push(0xd1); be(x & 0xffffn, 2, out); }
      else if (x >= -2147483648n) { out.push(0xd2); be(x & 0xffffffffn, 4, out); }
      else { out.push(0xd3); be(x & 0xffffffffffffffffn, 8, out); }
    }
  }
  function packb(v) { var out = []; mp(v, out); return Uint8Array.from(out); }

  /* ---------- hash de una accion L1 (ordenes, cancelaciones, apalancamiento) ---------- */
  function actionHash(action, nonce, vault, expiresAfter) {
    var out = Array.from(packb(action));
    be(BigInt(nonce), 8, out);
    if (!vault) out.push(0); else { out.push(1); ethers.getBytes(vault).forEach(function (b) { out.push(b); }); }
    if (expiresAfter != null) { out.push(0); be(BigInt(expiresAfter), 8, out); }
    return ethers.keccak256(Uint8Array.from(out));
  }
  function splitSig(sig) { var s = ethers.Signature.from(sig); return { r: s.r, s: s.s, v: s.v }; }

  // firma del agente (clave local): dominio "Exchange", chainId 1337, mensaje Agent{source, connectionId}
  async function signL1(agent, action, nonce) {
    var hash = actionHash(action, nonce, null, null);
    var sig = await agent.signTypedData(
      { name: "Exchange", version: "1", chainId: 1337, verifyingContract: ZERO },
      { Agent: [{ name: "source", type: "string" }, { name: "connectionId", type: "bytes32" }] },
      { source: CFG.chain === "Mainnet" ? "a" : "b", connectionId: hash });
    return splitSig(sig);
  }

  // acciones que firma la wallet del usuario (autorizar agente, aprobar comision, retirar)
  var USER_TYPES = {
    approveAgent: ["HyperliquidTransaction:ApproveAgent", [["hyperliquidChain", "string"], ["agentAddress", "address"], ["agentName", "string"], ["nonce", "uint64"]]],
    approveBuilderFee: ["HyperliquidTransaction:ApproveBuilderFee", [["hyperliquidChain", "string"], ["maxFeeRate", "string"], ["builder", "address"], ["nonce", "uint64"]]],
    withdraw3: ["HyperliquidTransaction:Withdraw", [["hyperliquidChain", "string"], ["destination", "string"], ["amount", "string"], ["time", "uint64"]]],
    usdClassTransfer: ["HyperliquidTransaction:UsdClassTransfer", [["hyperliquidChain", "string"], ["amount", "string"], ["toPerp", "bool"], ["nonce", "uint64"]]]
  };
  function userTyped(action) {
    var spec = USER_TYPES[action.type], fields = spec[1].map(function (f) { return { name: f[0], type: f[1] }; });
    var msg = {}; spec[1].forEach(function (f) { msg[f[0]] = action[f[0]]; });
    var types = { EIP712Domain: [{ name: "name", type: "string" }, { name: "version", type: "string" }, { name: "chainId", type: "uint256" }, { name: "verifyingContract", type: "address" }] };
    types[spec[0]] = fields;
    return { domain: { name: "HyperliquidSignTransaction", version: "1", chainId: parseInt(action.signatureChainId, 16), verifyingContract: ZERO },
      types: types, primaryType: spec[0], message: msg };
  }
  // firma con un signer de ethers (pruebas) o con el proveedor de la wallet (navegador)
  async function signUser(signerOrProvider, address, action) {
    var td = userTyped(action);
    if (signerOrProvider && typeof signerOrProvider.signTypedData === "function") {
      var t2 = Object.assign({}, td.types); delete t2.EIP712Domain;
      return splitSig(await signerOrProvider.signTypedData(td.domain, t2, td.message));
    }
    var sig = await signerOrProvider.request({ method: "eth_signTypedData_v4", params: [address, JSON.stringify(td)] });
    return splitSig(sig);
  }

  /* ---------- formato de numeros como los espera Hyperliquid ---------- */
  function wire(x) {
    var s = Number(x).toFixed(8);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    if (s === "-0") s = "0";
    return s;
  }
  // precio: 5 cifras significativas y como mucho (6 - szDecimals) decimales (los enteros siempre valen)
  function roundPx(px, szDecimals) {
    if (!(px > 0)) return 0;
    var p = Number(Number(px).toPrecision(5));
    var d = Math.max(0, 6 - szDecimals);
    return Number(p.toFixed(d));
  }
  function roundSz(sz, szDecimals) { var f = Math.pow(10, szDecimals); return Math.floor(sz * f + 1e-9) / f; }

  /* ---------- API ---------- */
  // consultas de solo lectura: si la red falla o el servidor pide esperar (429/5xx) se reintenta 2 veces con pausa corta
  async function info(body, tries) {
    var max = tries == null ? 2 : tries;
    for (var k = 0; ; k++) {
      var r = null, err = null;
      try { r = await fetch(CFG.api + "/info", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); } catch (e) { err = e; }
      if (r && r.ok) return r.json();
      if ((r && r.status !== 429 && r.status < 500) || k >= max) throw err || new Error("Hyperliquid " + r.status);
      await new Promise(function (res) { setTimeout(res, 500 * Math.pow(2, k) * (0.75 + Math.random() * 0.5)); });
    }
  }
  async function exchange(action, nonce, signature) {
    var r = await fetch(CFG.api + "/exchange", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: action, nonce: nonce, signature: signature, vaultAddress: null }) });
    var j = await r.json().catch(function () { return { status: "err", response: "HTTP " + r.status }; });
    if (j.status !== "ok") throw new Error(typeof j.response === "string" ? j.response : JSON.stringify(j.response || j));
    // errores dentro de una orden aceptada a nivel de envio
    var ds = j.response && j.response.data && j.response.data.status; if (ds && ds.error) throw new Error(ds.error); // TWAP
    var st = j.response && j.response.data && j.response.data.statuses;
    if (st && st.length && st[0] && st[0].error) throw new Error(st[0].error);
    return j;
  }
  var lastNonce = 0;
  function nonce() { var n = Date.now(); if (n <= lastNonce) n = lastNonce + 1; lastNonce = n; return n; }

  /* ---------- acciones ---------- */
  async function approveAgent(provider, user, chainIdHex, agentAddress) {
    var n = nonce();
    var action = { type: "approveAgent", hyperliquidChain: CFG.chain, signatureChainId: chainIdHex, agentAddress: agentAddress, agentName: CFG.agentName, nonce: n };
    return exchange(action, n, await signUser(provider, user, action));
  }
  async function approveBuilderFee(provider, user, chainIdHex) {
    var n = nonce();
    var action = { type: "approveBuilderFee", hyperliquidChain: CFG.chain, signatureChainId: chainIdHex, maxFeeRate: CFG.maxFeeRate, builder: CFG.builder.toLowerCase(), nonce: n };
    return exchange(action, n, await signUser(provider, user, action));
  }
  async function withdraw(provider, user, chainIdHex, amount) {
    var n = nonce();
    var action = { type: "withdraw3", hyperliquidChain: CFG.chain, signatureChainId: chainIdHex, destination: user, amount: wire(amount), time: n };
    return exchange(action, n, await signUser(provider, user, action));
  }
  async function usdClassTransfer(provider, user, chainIdHex, amount, toPerp) {
    var n = nonce();
    var action = { type: "usdClassTransfer", hyperliquidChain: CFG.chain, signatureChainId: chainIdHex, amount: wire(amount), toPerp: !!toPerp, nonce: n };
    return exchange(action, n, await signUser(provider, user, action));
  }
  async function updateLeverage(agent, asset, isCross, leverage) {
    var n = nonce(), action = { type: "updateLeverage", asset: asset, isCross: !!isCross, leverage: Math.round(leverage) };
    return exchange(action, n, await signL1(agent, action, n));
  }
  // o = { asset, isBuy, px, sz, reduceOnly, tif: "Ioc"|"Gtc"|"Alo", szDecimals, trigger?: { px, tpsl: "tp"|"sl", isMarket } }
  // mismo orden de claves que order_request_to_order_wire / order_type_to_wire del SDK oficial (la firma depende de ello)
  function orderWire(o) {
    var t = o.trigger
      ? { trigger: { isMarket: o.trigger.isMarket !== false, triggerPx: wire(roundPx(o.trigger.px, o.szDecimals)), tpsl: o.trigger.tpsl } }
      : { limit: { tif: o.tif || "Gtc" } };
    return { a: o.asset, b: !!o.isBuy, p: wire(roundPx(o.px, o.szDecimals)), s: wire(roundSz(o.sz, o.szDecimals)), r: !!o.reduceOnly, t: t };
  }
  // grouping: "na" (normal), "normalTpsl" (orden + su TP/SL), "positionTpsl" (TP/SL de la posicion abierta)
  function orderAction(orders, withBuilder, grouping) {
    var action = { type: "order", orders: orders.map(orderWire), grouping: grouping || "na" };
    if (withBuilder && CFG.builder) action.builder = { b: CFG.builder.toLowerCase(), f: CFG.builderFee };
    return action;
  }
  async function placeOrders(agent, orders, withBuilder, grouping) {
    var n = nonce(), action = orderAction(orders, withBuilder, grouping);
    return exchange(action, n, await signL1(agent, action, n));
  }
  async function cancel(agent, asset, oid) { return cancelMany(agent, [{ asset: asset, oid: oid }]); }
  async function cancelMany(agent, list) {
    var n = nonce(), action = { type: "cancel", cancels: list.map(function (c) { return { a: c.asset, o: c.oid }; }) };
    return exchange(action, n, await signL1(agent, action, n));
  }
  // anadir (+) o quitar (-) margen de una posicion aislada, en USDC (mismo formato que update_isolated_margin del SDK)
  async function updateIsolatedMargin(agent, asset, usd) {
    var n = nonce(), action = { type: "updateIsolatedMargin", asset: asset, isBuy: true, ntli: Math.round(usd * 1e6) };
    return exchange(action, n, await signL1(agent, action, n));
  }
  // TWAP: reparte la orden en partes a mercado durante m minutos (5-1440); t = intervalos aleatorios
  async function twapOrder(agent, o) {
    var n = nonce(), action = { type: "twapOrder", twap: { a: o.asset, b: !!o.isBuy, s: wire(roundSz(o.sz, o.szDecimals)), r: !!o.reduceOnly, m: Math.round(o.minutes), t: !!o.randomize } };
    return exchange(action, n, await signL1(agent, action, n));
  }
  async function twapCancel(agent, asset, twapId) {
    var n = nonce(), action = { type: "twapCancel", a: asset, t: twapId };
    return exchange(action, n, await signL1(agent, action, n));
  }
  // cambiar precio y tamano de una orden abierta sin cancelarla (batchModify, igual que el SDK)
  async function modifyOrder(agent, oid, o) {
    var n = nonce(), action = { type: "batchModify", modifies: [{ oid: oid, order: orderWire(o) }] };
    return exchange(action, n, await signL1(agent, action, n));
  }
  // TP/SL a mercado: al dispararse se ejecuta a mercado; el precio limite deja 10 % de margen
  function triggerLimitPx(trig, isBuy, szDecimals) { return roundPx(trig * (isBuy ? 1.1 : 0.9), szDecimals); }
  function marketPx(mid, isBuy, szDecimals) { return roundPx(mid * (isBuy ? 1 + CFG.slippage : 1 - CFG.slippage), szDecimals); }

  return { CFG: CFG, packb: packb, actionHash: actionHash, signL1: signL1, signUser: signUser, userTyped: userTyped,
    wire: wire, roundPx: roundPx, roundSz: roundSz, info: info, exchange: exchange, nonce: nonce,
    approveAgent: approveAgent, approveBuilderFee: approveBuilderFee, withdraw: withdraw, updateLeverage: updateLeverage,
    orderWire: orderWire, orderAction: orderAction, placeOrders: placeOrders, cancel: cancel, cancelMany: cancelMany, marketPx: marketPx, triggerLimitPx: triggerLimitPx, updateIsolatedMargin: updateIsolatedMargin, twapOrder: twapOrder, twapCancel: twapCancel, modifyOrder: modifyOrder, usdClassTransfer: usdClassTransfer };
});
