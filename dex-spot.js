/* Sectora DEX · pestana Trade: mercado real SECT/USDT (Uniswap V3, Ethereum) con diseno de exchange.
   - Precio, liquidez y cotizaciones en vivo desde la propia pool (RPC publico de Ethereum, solo lectura).
   - Operaciones reales de la pool (eventos Swap) con enlace a cada transaccion.
   - Historial del grafico: CoinGecko y, si no responde, sect-price-30d.json del repo.
   - El usuario confirma la compra o la venta en su propia wallet en Uniswap (se abre con el par y el monto listos). */
(function () {
  "use strict";
  var panel = document.getElementById("dexTrade");
  if (!panel) return;
  var LW = window.LightweightCharts, E = window.ethers; // ethers puede cargar despues: se toma al usarlo

  var RPCS = ["https://ethereum-rpc.publicnode.com", "https://eth.llamarpc.com", "https://eth.drpc.org"];
  var POOL = "0xa12a11fc202827b7c734cf2019f2c7a6cf061d69";
  var SECT = "0x8C9984B06281f1CA9416e493c2E602AaB08513db";
  var USDT = "0xdAC17F958D2ee523a2206206994597C13D831ec7";
  var QUOTER = "0x61fFE014bA17989E743c5F6cB21bF9697530B21e";
  var ROUTER = "0x68b3465833fb72A70ecDF485E0e4C7bD8665Fc45"; // SwapRouter02 oficial de Uniswap en Ethereum
  var SWAP_T = "0xc42079f94a6350d7e6235f29174924f928cc2ac818eb64fed8004e115fbcca67";
  var SUPPLY = 50000000, SLIP = 0.005;
  var CG = ["https://api.coingecko.com/api/v3/coins/ethereum/contract/0x8c9984b06281f1ca9416e493c2e602aab08513db/market_chart",
    "https://api.coingecko.com/api/v3/coins/sectora/market_chart"];

  /* ---------- textos ---------- */
  var TXT = {
    en: { spot: "Spot · Uniswap V3", chg: "24h change", high: "24h high", low: "24h low", vol: "24h volume", liq: "Liquidity", mcap: "Market cap",
      trades: "Market trades", onchain: "On-chain", price: "Price", amount: "Amount", time: "Time", buy: "Buy", sell: "Sell", pay: "You pay", receive: "You receive",
      avbl: "Avbl", connect: "Connect wallet", rate: "Price", impact: "Price impact", minRecv: "Minimum received", slip: "Max. slippage", poolFee: "Pool fee", route: "Route",
      buyBtn: "Buy SECT", sellBtn: "Sell SECT", goNote: "You confirm the swap in your own wallet. It runs on the official Uniswap V3 router on Ethereum; Sectora never holds your funds.",
      noLiq: "Not enough liquidity for this amount.", quoting: "Getting the best price…", info: "Token", how: "How to buy", wallet: "Your wallet",
      contract: "Contract", pool: "Pool", network: "Network", locked: "Locked until 2035 · Team Finance", supply: "Supply", tax: "Buy / sell tax", verify: "Verify",
      copy: "Copy", copied: "Copied", buys: "Buys", sells: "Sells", value: "Value", noTrades: "No trades in the last 24 hours.", chart: "Chart", liquidityLbl: "Liquidity",
      step1: "Choose Buy or Sell and enter the amount. The price comes live from the SECT/USDT pool.", step2: "Press Buy SECT and confirm in your wallet. The first time, your wallet also asks to approve exactly that amount of USDT.",
      step3: "Confirm in your wallet on Ethereum. Always check the contract address:", walletNote: "Connect your wallet to see your SECT and USDT on Ethereum.",
      risk: "Live data from the SECT/USDT Uniswap V3 pool on Ethereum and CoinGecko. Sectora never holds your funds.", total: "24h", lock: "Liquidity lock", audit: "Audit", whitepaper: "Whitepaper" },
    es: { spot: "Spot · Uniswap V3", chg: "Cambio 24h", high: "Máx. 24h", low: "Mín. 24h", vol: "Volumen 24h", liq: "Liquidez", mcap: "Cap. de mercado",
      trades: "Operaciones", onchain: "En la blockchain", price: "Precio", amount: "Cantidad", time: "Hora", buy: "Comprar", sell: "Vender", pay: "Pagas", receive: "Recibes",
      avbl: "Disp.", connect: "Conectar wallet", rate: "Precio", impact: "Impacto en el precio", minRecv: "Mínimo a recibir", slip: "Deslizamiento máx.", poolFee: "Comisión de la pool", route: "Ruta",
      buyBtn: "Comprar SECT", sellBtn: "Vender SECT", goNote: "Confirmas el intercambio en tu propia wallet. Se ejecuta en el router oficial de Uniswap V3 en Ethereum; Sectora nunca custodia tus fondos.",
      noLiq: "No hay liquidez suficiente para este monto.", quoting: "Buscando el mejor precio…", info: "Token", how: "Cómo comprar", wallet: "Tu wallet",
      contract: "Contrato", pool: "Pool", network: "Red", locked: "Bloqueada hasta 2035 · Team Finance", supply: "Suministro", tax: "Impuesto compra / venta", verify: "Verificar",
      copy: "Copiar", copied: "Copiado", buys: "Compras", sells: "Ventas", value: "Valor", noTrades: "Sin operaciones en las últimas 24 horas.", chart: "Gráfico", liquidityLbl: "Liquidez",
      step1: "Elige Comprar o Vender y pon el monto. El precio sale en vivo de la pool SECT/USDT.", step2: "Pulsa Comprar SECT y confirma en tu wallet. La primera vez tu wallet también pide aprobar exactamente ese monto de USDT.",
      step3: "Confirma en tu wallet en Ethereum. Revisa siempre la dirección del contrato:", walletNote: "Conecta tu wallet para ver tus SECT y USDT en Ethereum.",
      risk: "Datos en vivo de la pool SECT/USDT de Uniswap V3 en Ethereum y de CoinGecko. Sectora nunca custodia tus fondos.", total: "24h", lock: "Bloqueo de liquidez", audit: "Auditoría", whitepaper: "Whitepaper" },
    pt: { spot: "Spot · Uniswap V3", chg: "Variação 24h", high: "Máx. 24h", low: "Mín. 24h", vol: "Volume 24h", liq: "Liquidez", mcap: "Cap. de mercado",
      trades: "Negócios", onchain: "Na blockchain", price: "Preço", amount: "Quantidade", time: "Hora", buy: "Comprar", sell: "Vender", pay: "Você paga", receive: "Você recebe",
      avbl: "Disp.", connect: "Conectar carteira", rate: "Preço", impact: "Impacto no preço", minRecv: "Mínimo a receber", slip: "Slippage máx.", poolFee: "Taxa da pool", route: "Rota",
      buyBtn: "Comprar SECT", sellBtn: "Vender SECT", goNote: "Você confirma a troca na sua própria carteira. Ela roda no roteador oficial da Uniswap V3 na Ethereum; a Sectora nunca guarda seus fundos.",
      noLiq: "Liquidez insuficiente para este valor.", quoting: "Buscando o melhor preço…", info: "Token", how: "Como comprar", wallet: "Sua carteira",
      contract: "Contrato", pool: "Pool", network: "Rede", locked: "Bloqueada até 2035 · Team Finance", supply: "Fornecimento", tax: "Taxa compra / venda", verify: "Verificar",
      copy: "Copiar", copied: "Copiado", buys: "Compras", sells: "Vendas", value: "Valor", noTrades: "Sem negócios nas últimas 24 horas.", chart: "Gráfico", liquidityLbl: "Liquidez",
      step1: "Escolha Comprar ou Vender e informe o valor. O preço vem ao vivo da pool SECT/USDT.", step2: "Toque em Comprar SECT e confirme na sua carteira. Na primeira vez a carteira também pede para aprovar exatamente esse valor de USDT.",
      step3: "Confirme na sua carteira na Ethereum. Sempre confira o endereço do contrato:", walletNote: "Conecte sua carteira para ver seus SECT e USDT na Ethereum.",
      risk: "Dados ao vivo da pool SECT/USDT da Uniswap V3 na Ethereum e da CoinGecko. A Sectora nunca guarda seus fundos.", total: "24h", lock: "Bloqueio de liquidez", audit: "Auditoria", whitepaper: "Whitepaper" },
    zh: { spot: "现货 · Uniswap V3", chg: "24小时涨跌", high: "24h最高", low: "24h最低", vol: "24小时成交额", liq: "流动性", mcap: "市值",
      trades: "最新成交", onchain: "链上", price: "价格", amount: "数量", time: "时间", buy: "买入", sell: "卖出", pay: "支付", receive: "获得",
      avbl: "可用", connect: "连接钱包", rate: "价格", impact: "价格影响", minRecv: "最少获得", slip: "最大滑点", poolFee: "池手续费", route: "路由",
      buyBtn: "买入 SECT", sellBtn: "卖出 SECT", goNote: "在你自己的钱包中确认兑换。交易通过 Ethereum 上官方的 Uniswap V3 路由执行；Sectora 从不托管你的资金。",
      noLiq: "该数量的流动性不足。", quoting: "正在获取最佳价格…", info: "代币", how: "如何购买", wallet: "你的钱包",
      contract: "合约", pool: "资金池", network: "网络", locked: "锁定至 2035 · Team Finance", supply: "供应量", tax: "买 / 卖税", verify: "验证",
      copy: "复制", copied: "已复制", buys: "买入", sells: "卖出", value: "价值", noTrades: "过去 24 小时没有成交。", chart: "图表", liquidityLbl: "流动性",
      step1: "选择买入或卖出并输入数量。价格实时来自 SECT/USDT 资金池。", step2: "点击买入 SECT 并在钱包中确认。首次交易时钱包还会请求授权该数量的 USDT。",
      step3: "在 Ethereum 钱包中确认。请务必核对合约地址：", walletNote: "连接钱包查看你在 Ethereum 上的 SECT 和 USDT。",
      risk: "数据实时来自 Ethereum 上的 SECT/USDT Uniswap V3 资金池和 CoinGecko。Sectora 从不托管你的资金。", total: "24h", lock: "流动性锁定", audit: "审计", whitepaper: "白皮书" }
  };
  var SWAP_TXT = {
    en: { confirmTitle: "Confirm swap", confirmBtn: "Confirm swap", approveTok: "Approve {t} (only this amount)", resetTok: "Reset the old {t} approval", swapStep: "Swap on Uniswap V3",
      confirmWallet: "Confirm in your wallet…", switching: "Switching your wallet to Ethereum…", waitTx: "Waiting for confirmation on Ethereum…", success: "Swap completed",
      viewTx: "View on Etherscan", insufficient: "Not enough {t} in your wallet on Ethereum.", needEth: "You need a little ETH on Ethereum to pay the network fee.",
      failed: "The swap could not be completed", simFail: "This swap would fail right now. Try a smaller amount or try again in a moment.", cancelled: "Cancelled in the wallet.",
      netFee: "Network fee", netFeeV: "Paid in ETH · set by your wallet", altUni: "Open in Uniswap", router: "Uniswap V3 router", done: "Done", youGot: "You received" },
    es: { confirmTitle: "Confirmar intercambio", confirmBtn: "Confirmar intercambio", approveTok: "Aprobar {t} (solo este monto)", resetTok: "Reiniciar la aprobación anterior de {t}", swapStep: "Intercambio en Uniswap V3",
      confirmWallet: "Confirma en tu wallet…", switching: "Cambiando tu wallet a Ethereum…", waitTx: "Esperando confirmación en Ethereum…", success: "Intercambio completado",
      viewTx: "Ver en Etherscan", insufficient: "No tienes suficientes {t} en tu wallet en Ethereum.", needEth: "Necesitas un poco de ETH en Ethereum para pagar la comisión de red.",
      failed: "No se pudo completar el intercambio", simFail: "Este intercambio fallaría ahora mismo. Prueba con un monto menor o inténtalo de nuevo en un momento.", cancelled: "Cancelado en la wallet.",
      netFee: "Comisión de red", netFeeV: "Se paga en ETH · la fija tu wallet", altUni: "Abrir en Uniswap", router: "Router de Uniswap V3", done: "Listo", youGot: "Recibiste" },
    pt: { confirmTitle: "Confirmar troca", confirmBtn: "Confirmar troca", approveTok: "Aprovar {t} (só este valor)", resetTok: "Zerar a aprovação antiga de {t}", swapStep: "Troca na Uniswap V3",
      confirmWallet: "Confirme na sua carteira…", switching: "Mudando sua carteira para a Ethereum…", waitTx: "Aguardando confirmação na Ethereum…", success: "Troca concluída",
      viewTx: "Ver no Etherscan", insufficient: "Você não tem {t} suficiente na carteira na Ethereum.", needEth: "Você precisa de um pouco de ETH na Ethereum para a taxa de rede.",
      failed: "Não foi possível concluir a troca", simFail: "Esta troca falharia agora. Tente um valor menor ou tente de novo em instantes.", cancelled: "Cancelado na carteira.",
      netFee: "Taxa de rede", netFeeV: "Paga em ETH · definida pela carteira", altUni: "Abrir na Uniswap", router: "Roteador da Uniswap V3", done: "Pronto", youGot: "Você recebeu" },
    zh: { confirmTitle: "确认兑换", confirmBtn: "确认兑换", approveTok: "授权 {t}（仅此数量）", resetTok: "重置之前的 {t} 授权", swapStep: "在 Uniswap V3 兑换",
      confirmWallet: "请在钱包中确认…", switching: "正在把钱包切换到 Ethereum…", waitTx: "等待 Ethereum 确认…", success: "兑换完成",
      viewTx: "在 Etherscan 查看", insufficient: "你在 Ethereum 上的 {t} 余额不足。", needEth: "你需要少量 Ethereum 上的 ETH 支付网络费。",
      failed: "兑换未能完成", simFail: "此兑换目前会失败。请减少数量或稍后再试。", cancelled: "已在钱包中取消。",
      netFee: "网络费", netFeeV: "以 ETH 支付 · 由钱包设定", altUni: "在 Uniswap 打开", router: "Uniswap V3 路由", done: "完成", youGot: "你获得" }
  };
  Object.keys(SWAP_TXT).forEach(function (l) { Object.assign(TXT[l], SWAP_TXT[l]); });
  /* los demas idiomas del selector (dex-spot-i18n.js, se carga antes) */
  var XTXT = window.SX_SPOT_TXT || {};
  Object.keys(XTXT).forEach(function (l) { TXT[l] = Object.assign({}, TXT[l] || {}, XTXT[l]); });
  function L() { var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2); return TXT[l] ? l : "en"; }
  function t(k) { return (TXT[L()][k] != null ? TXT[L()][k] : TXT.en[k]) || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- formato ---------- */
  function num(x) { return x == null || x === "" ? NaN : Number(x); }
  function fN(x, d) { x = num(x); if (!isFinite(x)) return "—"; return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fPx(p) { return fN(p, 5); }
  function fAmt(x) { x = num(x); if (!isFinite(x)) return "—"; var a = Math.abs(x); return fN(x, a >= 1000 ? 0 : a >= 1 || a === 0 ? 2 : 4); }
  function fUsd(x) { x = num(x); if (!isFinite(x)) return "—"; var a = Math.abs(x);
    return "$" + (a >= 1e9 ? (x / 1e9).toFixed(2) + "B" : a >= 1e6 ? (x / 1e6).toFixed(2) + "M" : a >= 1e4 ? (x / 1e3).toFixed(1) + "K" : fN(x, 2)); }
  function fPct(x, d) { x = num(x); if (!isFinite(x)) return "—"; return (x >= 0 ? "+" : "") + x.toFixed(d == null ? 2 : d) + "%"; }
  function hms(ms) { var d = new Date(ms); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + ":" + ("0" + d.getSeconds()).slice(-2); }
  var CARET = '<svg class="hx-caret" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg>';
  var LOGO = '<svg class="hx-ic" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="50" fill="#1569ff"/><circle cx="50" cy="50" r="24" fill="none" stroke="#fff" stroke-width="7"/></svg>';
  var USDT_I = '<svg class="hx-ic" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#26a17b"/><path d="M56 44.5V37h17V26H27v11h17v7.5c-13.8.7-24 3.4-24 6.7s10.2 6 24 6.7V74h12V57.9c13.8-.7 24-3.4 24-6.7s-10.2-6-24-6.7zm0 11.2c-.4 0-2.5.2-6 .2-2.8 0-4.9-.1-6-.2-10.6-.5-18.6-2.3-18.6-4.5s8-4 18.6-4.5v7.2c1.1.1 3.3.2 6.1.2 3.3 0 5-.1 5.9-.2v-7.2c10.6.5 18.5 2.3 18.5 4.5s-7.9 4-18.5 4.5z" fill="#fff"/></svg>';
  var UP = "#0ecb81", DN = "#f6465d";

  /* ---------- estado ---------- */
  var H = { price: NaN, dir: 1, block: 0, usdtPool: NaN, sectPool: NaN, pts: [], pts5: [], trades: [], seen: {}, lastLog: 0,
    side: "buy", quote: null, qerr: false, user: null, bal: { usdt: NaN, sect: NaN }, tf: "1h", chartOpen: false, tab: "info", cgPause: 0 };
  try { var sv = JSON.parse(localStorage.getItem("sx:spot:ui") || "{}"); if (sv.tf) H.tf = sv.tf; if (sv.chartOpen) H.chartOpen = true; } catch (e) {}
  function saveUi() { try { localStorage.setItem("sx:spot:ui", JSON.stringify({ tf: H.tf, chartOpen: H.chartOpen })); } catch (e) {} }
  function isNarrow() { return window.innerWidth <= 900; }

  /* ---------- pantalla ---------- */
  var oldGrid = panel.querySelector(".dx-trade-grid"); if (oldGrid) oldGrid.hidden = true;
  document.documentElement.classList.add("hx-on");
  function spotOn() { document.documentElement.classList.toggle("hx-spot", !panel.hidden); }
  var R = document.createElement("div"); R.className = "hx hs"; panel.appendChild(R);
  var I_CHART = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 19h16"/><path d="M7 15V9"/><path d="M12 15V5"/><path d="M17 15v-4"/></svg>';
  R.innerHTML =
    '<div class="hx-bar">' +
      '<div class="hx-pair hs-pair">' + LOGO + '<span class="hx-pair-t"><b>SECT-USDT</b><small id="hsTag"></small></span><em id="hsPairChg"></em></div>' +
      '<div class="hx-last" id="hsLast"></div><div class="hx-stats" id="hsStats"></div>' +
      '<button class="hx-ctgl" type="button" id="hsChartTgl">' + I_CHART + "</button>" +
    "</div>" +
    '<div class="hx-grid">' +
      '<section class="hx-chart"><div class="hx-ctool"><div class="hx-tfs" id="hsTfs"></div></div><div class="hx-cbox" id="hsChartBox"><div class="hx-legend" id="hsLegend"></div></div></section>' +
      '<section class="hx-book hs-trades"><div class="hx-bk-tabs" id="hsTrTabs"></div><div class="hx-bk-cols" id="hsTrCols"></div><div class="hx-bk-body" id="hsTrades"></div><div class="hx-ratio" id="hsRatio"></div></section>' +
      '<section class="hx-form" id="hsForm"></section>' +
      '<section class="hx-acct" id="hsWallet"></section>' +
      '<section class="hx-bottom"><div class="hx-tabs" id="hsTabs"></div><div class="hx-table" id="hsTable"></div></section>' +
    "</div>" +
    '<p class="hx-risk" id="hsRisk"></p>' +
    '<div class="hp-modal" id="hsModal" hidden><div class="hp-modal-box"><button type="button" class="hp-x" id="hsModalX" aria-label="Close">&times;</button><div id="hsModalBody"></div></div></div>' +
    '<div class="hp-toast" id="hsToast" hidden></div>';
  var $ = function (id) { return document.getElementById(id); };
  R.classList.toggle("hx-chart-open", H.chartOpen);
  function toast(msg, bad) { var el = $("hsToast"); el.textContent = msg; el.className = "hp-toast" + (bad ? " is-bad" : ""); el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, bad ? 8000 : 3000); }
  function modal(html) { $("hsModalBody").innerHTML = html || ""; $("hsModal").hidden = !html; }
  $("hsModalX").addEventListener("click", function () { if (!H.busy) modal(""); });
  $("hsModal").addEventListener("click", function (e) { if (e.target.id === "hsModal" && !H.busy) modal(""); });

  /* ---------- lectura de Ethereum (RPC publico, solo lectura) ---------- */
  var rpcI = 0;
  function rpcOnce(url, body, ms) {
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, ms) : 0;
    return fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: body, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { clearTimeout(tm); if (!Array.isArray(j)) throw new Error("rpc"); return j; }, function (e) { clearTimeout(tm); throw e; });
  }
  // consulta con respaldo: si el nodo principal no responde en 1,2 s se pregunta tambien a otro, y gana la primera respuesta valida
  function rpc(calls, ok) {
    var body = JSON.stringify(calls.map(function (c, n) { return { jsonrpc: "2.0", id: n, method: c[0], params: c[1] }; }));
    var order = [rpcI]; for (var k = 0; k < RPCS.length; k++) if (k !== rpcI) order.push(k);
    return new Promise(function (res, rej) {
      var done = false, started = 0, failed = 0;
      function go() {
        if (done || started >= order.length) return; var i = order[started++];
        rpcOnce(RPCS[i], body, 10000).then(function (j) {
          if (done) return; j.sort(function (x, y) { return x.id - y.id; }); var out = j.map(function (x) { return x.error ? null : x.result; });
          if (ok && !ok(out)) throw new Error("bad"); done = true; rpcI = i; res(out);
        }).catch(function () { failed++; if (done) return; if (failed >= order.length) rej(new Error("rpc")); else if (failed >= started) go(); });
      }
      go(); setTimeout(function () { if (!done && started < 2) go(); }, 1200);
    });
  }
  function word(a) { return a.slice(2).toLowerCase().padStart(64, "0"); }
  function balOf(a) { return "0x70a08231" + word(a); }
  function big(hex) { return hex && hex !== "0x" ? BigInt(hex.length > 66 ? hex.slice(0, 66) : hex) : 0n; }

  // bloque estimado por la hora (12,05 s por bloque) para pedir las operaciones sin esperar otra consulta
  var ANCHOR = { b: 26683735, t: 1797915959000 };
  try { var an = JSON.parse(localStorage.getItem("sx:spot:blk") || "null"); if (an && an.b > ANCHOR.b) ANCHOR = an; } catch (e) {}
  function estBlock() { return ANCHOR.b + Math.floor((Date.now() - ANCHOR.t) / 12050); }
  function poolCalls() { return [["eth_blockNumber", []], ["eth_call", [{ to: POOL, data: "0x3850c7bd" }, "latest"]],
    ["eth_call", [{ to: USDT, data: balOf(POOL) }, "latest"]], ["eth_call", [{ to: SECT, data: balOf(POOL) }, "latest"]]]; }
  function applyPool(r) {
    if (r[0]) { H.block = parseInt(r[0], 16); ANCHOR = { b: H.block, t: Date.now() }; try { localStorage.setItem("sx:spot:blk", JSON.stringify(ANCHOR)); } catch (e) {} }
    if (r[1]) { var sq = Number(big(r[1])), p = sq * sq / Math.pow(2, 192) * 1e12; if (p > 0) { if (isFinite(H.price) && p !== H.price) H.dir = p > H.price ? 1 : -1; H.price = p; } }
    if (r[2]) H.usdtPool = Number(big(r[2])) / 1e6;
    if (r[3]) H.sectPool = Number(big(r[3])) / 1e18;
    paintHead(); liveCandle();
  }
  function logsCall(from, to) { return ["eth_getLogs", [{ address: POOL, fromBlock: "0x" + from.toString(16), toBlock: to === "latest" ? to : "0x" + to.toString(16), topics: [SWAP_T] }]]; }
  function addLogs(logs) {
    logs.forEach(function (lg) {
      var key = lg.transactionHash + ":" + lg.logIndex; if (H.seen[key]) return; H.seen[key] = 1;
      var d = lg.data.slice(2), a0 = Number(BigInt.asIntN(256, BigInt("0x" + d.slice(0, 64)))) / 1e18, a1 = Number(BigInt.asIntN(256, BigInt("0x" + d.slice(64, 128)))) / 1e6;
      if (!a0 || !a1) return;
      var bn = parseInt(lg.blockNumber, 16), ts = lg.blockTimestamp ? parseInt(lg.blockTimestamp, 16) * 1000 : Date.now() - ((H.block || bn) - bn) * 12000;
      H.trades.push({ t: ts, buy: a0 < 0, sect: Math.abs(a0), usd: Math.abs(a1), px: Math.abs(a1) / Math.abs(a0), tx: lg.transactionHash, bn: bn, li: parseInt(lg.logIndex, 16) });
    });
    H.trades.sort(function (a, b) { return b.t - a.t || b.bn - a.bn || b.li - a.li; });
    var cut = Date.now() - 864e5 * 1.5; H.trades = H.trades.filter(function (x) { return x.t >= cut; }).slice(0, 150);
    paintTrades(); paintHead(); if (H.tf === "15m" || H.tf === "1h") setChartData(false); saveCache();
  }
  // primera carga: precio, liquidez y operaciones de 24 h en una sola consulta
  async function firstLoad() {
    var est = estBlock(), from = H.lastLog ? Math.max(H.lastLog + 1, est - 7300) : est - 7300, ok = function (o) { return o && o[1] && Array.isArray(o[4]); };
    var pre = window.__sxPre; window.__sxPre = null;
    // la consulta ya salio desde la cabecera de la pagina; si tarda, se lanza tambien la normal con respaldo
    var r = await new Promise(function (res, rej) {
      var done = false, fails = 0, n = pre ? 2 : 1, went = false, normal = function () { if (done || went) return; went = true; rpc(poolCalls().concat([logsCall(from, "latest")]), ok).then(win, bad); };
      function win(o) { if (!done) { done = true; res(o); } }
      function bad() { if (++fails >= n && !done) rej(new Error("rpc")); }
      if (pre) {
        pre.p.then(function (j) { if (!Array.isArray(j)) throw new Error("pre"); j.sort(function (x, y) { return x.id - y.id; }); var o = j.map(function (x) { return x.error ? null : x.result; }); if (!ok(o)) throw new Error("pre"); from = Math.min(from, pre.from); win(o); }).catch(function () { bad(); normal(); });
        setTimeout(normal, 1800);
      } else normal();
    });
    applyPool(r);
    if (H.block && from > H.block - 7200 && !H.lastLog) {
      var r2 = await rpc([logsCall(H.block - 7200, from - 1)], function (o) { return Array.isArray(o[0]); }); addLogs(r2[0]);
    }
    H.lastLog = Math.max(H.block || 0, H.lastLog); addLogs(r[4]);
  }
  async function loadPool() { applyPool(await rpc(poolCalls(), function (o) { return !!o[1]; })); }
  async function loadTrades() {
    if (!H.block) return;
    var to = H.block, from = H.lastLog ? H.lastLog + 1 : to - 7200; if (from > to) return; if (to - from > 7200) from = to - 7200;
    var r = await rpc([logsCall(from, to)], function (o) { return Array.isArray(o[0]); });
    H.lastLog = to; addLogs(r[0]);
  }
  /* ultimos datos guardados en el telefono: la pantalla aparece al instante y luego se actualiza */
  var saveT = 0;
  function saveCache() { clearTimeout(saveT); saveT = setTimeout(function () { try { localStorage.setItem("sx:spot:c", JSON.stringify({ v: 1, at: Date.now(), price: H.price, usdtPool: H.usdtPool, sectPool: H.sectPool, block: H.block, lastLog: H.lastLog, trades: H.trades.slice(0, 150), pts: H.pts, pts5: H.pts5 })); } catch (e) {} }, 400); }
  (function readCache() {
    try {
      var c = JSON.parse(localStorage.getItem("sx:spot:c") || "null"); if (!c || c.v !== 1) return; var age = Date.now() - c.at;
      if (age < 864e5) { H.price = c.price; H.usdtPool = c.usdtPool; H.sectPool = c.sectPool; }
      if (age < 864e5 && Array.isArray(c.trades)) { H.trades = c.trades; H.trades.forEach(function (x) { H.seen[x.tx + ":0x" + x.li.toString(16)] = 1; }); H.lastLog = age < 36e5 ? c.lastLog || 0 : 0; H.cached = true; }
      if (age < 3 * 864e5) { if (Array.isArray(c.pts)) H.pts = c.pts; if (Array.isArray(c.pts5) && age < 36e5) H.pts5 = c.pts5; }
    } catch (e) {}
  })();

  /* ---------- historial (CoinGecko, con respaldo del repo) ---------- */
  async function cg(days) {
    var pre = window.__sxCG && window.__sxCG[days];
    if (pre) { window.__sxCG[days] = null; try { var pj = await pre; if (pj && Array.isArray(pj.prices) && pj.prices.length > 1) return pj.prices; } catch (e) {} }
    if (Date.now() < H.cgPause) return null;
    for (var i = 0; i < CG.length; i++) {
      try { var r = await fetch(CG[i] + "?vs_currency=usd&days=" + days);
        if (r.status === 429) { H.cgPause = Date.now() + 300000; return null; }
        if (!r.ok) continue; var j = await r.json(); if (j && Array.isArray(j.prices) && j.prices.length > 1) return j.prices; } catch (e) {}
    }
    return null;
  }
  function clean(a) { return (a || []).filter(function (p) { return Array.isArray(p) && isFinite(p[0]) && p[1] > 0; }).map(function (p) { return [+p[0], +p[1]]; }).sort(function (a, b) { return a[0] - b[0]; }); }
  async function loadHistory(first) {
    if (first && H.pts.length) { paintHead(); setChartData(true); }
    if (first || !H.pts.length) {
      var p30 = await cg(30);
      if (!p30) { try { var f = await (await fetch("sect-price-30d.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })).json(); p30 = f && f.prices; } catch (e) {} }
      if (p30) H.pts = clean(p30);
    }
    var p1 = await cg(1); if (p1) H.pts5 = clean(p1);
    paintHead(); setChartData(first); saveCache();
  }
  // todos los precios conocidos: horas de 30 dias, 5 minutos de 24 h, operaciones reales y el precio vivo de la pool
  function series() {
    var s5 = H.pts5.length ? H.pts5[0][0] : Infinity;
    var all = H.pts.filter(function (p) { return p[0] < s5; }).concat(H.pts5);
    var tr = H.trades.map(function (x) { return [x.t, x.px]; });
    all = all.concat(tr);
    if (isFinite(H.price)) all.push([Date.now(), H.price]);
    // un punto sin precio (una fuente que fallo) rompe el grafico de velas ("Value is null"): se descarta
    all = all.filter(function (p) { return p && typeof p[0] === "number" && isFinite(p[0]) && typeof p[1] === "number" && isFinite(p[1]) && p[1] > 0; });
    return all.sort(function (a, b) { return a[0] - b[0]; });
  }
  function stats() {
    var now = Date.now(), from = now - 864e5, P = series(), prev = null, hi = -Infinity, lo = Infinity;
    P.forEach(function (p) { if (p[0] <= from) prev = p; else { if (p[1] > hi) hi = p[1]; if (p[1] < lo) lo = p[1]; } });
    var last = isFinite(H.price) ? H.price : P.length ? P[P.length - 1][1] : NaN;
    if (!prev && P.length) prev = P[0];
    var v = 0, nb = 0, ns = 0, vb = 0, vs = 0;
    H.trades.forEach(function (x) { if (x.t < from) return; v += x.usd; if (x.buy) { nb++; vb += x.usd; } else { ns++; vs += x.usd; } });
    return { last: last, chg: prev ? (last / prev[1] - 1) * 100 : NaN, hi: isFinite(hi) ? hi : NaN, lo: isFinite(lo) ? lo : NaN, vol: v, nb: nb, ns: ns, vb: vb, vs: vs };
  }

  /* ---------- cabecera ---------- */
  function paintHead() {
    var s = stats(), cls = s.chg >= 0 ? "up" : "dn", liq = H.usdtPool + H.sectPool * s.last;
    $("hsTag").textContent = t("spot");
    $("hsPairChg").textContent = fPct(s.chg); $("hsPairChg").className = cls;
    $("hsLast").innerHTML = '<b class="' + (H.dir >= 0 ? "up" : "dn") + '">' + fPx(s.last) + "</b><span>≈ $" + fPx(s.last) + "</span>";
    var st = [[t("chg"), '<span class="' + cls + '">' + fPct(s.chg) + "</span>", ""], [t("high"), fPx(s.hi), ""], [t("low"), fPx(s.lo), ""],
      [t("vol"), H.lastLog ? fUsd(s.vol) : "—", "m"], [t("liq"), isFinite(liq) ? fUsd(liq) : "—", "m"], [t("mcap"), fUsd(s.last * SUPPLY), ""], [t("poolFee"), "0.01%", ""]];
    $("hsStats").innerHTML = st.map(function (x) { return '<div class="' + x[2] + '"><span>' + x[0] + "</span><b>" + x[1] + "</b></div>"; }).join("");
    // el titulo de la pestana queda fijo (no cambia con el precio)
  }

  /* ---------- grafico (TradingView Lightweight Charts) ---------- */
  var TFS = { "15m": 9e5, "1h": 36e5, "4h": 144e5, "1d": 864e5 }, TFL = { "15m": "15m", "1h": "1H", "4h": "4H", "1d": "1D" };
  if (!TFS[H.tf]) H.tf = "1h";
  var chart = null, cS = null, maS = [], C = [], cIdx = {}, hovering = false, MAS = [[7, "#f0b90b"], [25, "#d55fd1"]];
  function tLocal(ms) { return Math.floor(ms / 1000) - new Date(ms).getTimezoneOffset() * 60; }
  function initChart() {
    if (!LW || chart) return;
    chart = LW.createChart($("hsChartBox"), {
      autoSize: true,
      layout: { attributionLogo: false, background: { type: "solid", color: "transparent" }, textColor: "#848e9c", fontSize: 11, fontFamily: "'IBM Plex Sans', system-ui, sans-serif" },
      grid: { vertLines: { color: "rgba(255,255,255,0.035)" }, horzLines: { color: "rgba(255,255,255,0.035)" } },
      crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: "#5e6673", width: 1, style: 3, labelBackgroundColor: "#2b2f36" }, horzLine: { color: "#5e6673", width: 1, style: 3, labelBackgroundColor: "#2b2f36" } },
      rightPriceScale: { borderColor: "#1c1f24", scaleMargins: { top: isNarrow() ? 0.2 : 0.12, bottom: 0.08 } },
      timeScale: { borderColor: "#1c1f24", timeVisible: true, secondsVisible: false, rightOffset: 6, barSpacing: 8, minBarSpacing: 2 },
      localization: { priceFormatter: function (p) { return fPx(p); } }
    });
    cS = chart.addCandlestickSeries({ upColor: UP, downColor: DN, borderVisible: false, wickUpColor: UP, wickDownColor: DN, priceLineStyle: 2,
      priceFormat: { type: "price", precision: 5, minMove: 0.00001 } });
    maS = MAS.map(function (x) { return chart.addLineSeries({ color: x[1], lineWidth: 1, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false }); });
    chart.subscribeCrosshairMove(function (p) {
      if (!p || p.time == null || !p.point || p.point.x < 0) { hovering = false; legend(); return; }
      hovering = true; legend(cIdx[p.time]);
    });
    /* indicadores y dibujo (dex-ta.js): protegido, si falla el grafico sigue igual */
    try { if (window.SXTA) window.SXTA.attach("spot", { LW: LW, chart: chart, series: cS, hasVol: false, box: $("hsChartBox"), tool: $("hsTfs").parentNode, legend: $("hsLegend"),
      candles: function () { return C; }, toT: tLocal, key: function () { return "SECT"; }, tfMs: function () { return TFS[H.tf]; }, fmt: fPx }); } catch (e) {}
  }
  // velas a partir de precios reales: apertura = cierre de la vela anterior
  function build() {
    var P = series(), iv = TFS[H.tf], out = [], cur = null, start = H.tf === "15m" ? Date.now() - 864e5 * 1.5 : 0;
    P.forEach(function (p) {
      if (p[0] < start) return;
      var b = Math.floor(p[0] / iv) * iv;
      if (!cur || b !== cur.t) { var o = cur ? cur.c : p[1]; cur = { t: b, o: o, h: Math.max(o, p[1]), l: Math.min(o, p[1]), c: p[1] }; out.push(cur); }
      else { cur.h = Math.max(cur.h, p[1]); cur.l = Math.min(cur.l, p[1]); cur.c = p[1]; }
    });
    return out;
  }
  function maAt(n, i) { if (i < n - 1) return NaN; var s = 0; for (var j = i - n + 1; j <= i; j++) s += C[j].c; return s / n; }
  function setChartData(fit) {
    initChart(); if (!chart) return;
    C = build(); cIdx = {}; C.forEach(function (k, i) { cIdx[tLocal(k.t)] = i; });
    cS.setData(C.map(function (k) { return { time: tLocal(k.t), open: k.o, high: k.h, low: k.l, close: k.c }; }));
    MAS.forEach(function (x, j) { var d = []; C.forEach(function (k, i) { var v = maAt(x[0], i); if (isFinite(v)) d.push({ time: tLocal(k.t), value: v }); }); maS[j].setData(d); });
    if (fit && C.length) { var n = C.length; chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, n - (isNarrow() ? 60 : 110)), to: n + 4 }); }
    if (!hovering) legend();
    try { if (window.SXTA) window.SXTA.data("spot"); } catch (e) {}
  }
  function liveCandle() {
    if (!chart || !C.length || typeof H.price !== "number" || !isFinite(H.price) || H.price <= 0) return;
    var iv = TFS[H.tf], b = Math.floor(Date.now() / iv) * iv, last = C[C.length - 1], p = H.price;
    if (b === last.t) { last.h = Math.max(last.h, p); last.l = Math.min(last.l, p); last.c = p; }
    else if (b > last.t) { last = { t: b, o: last.c, h: Math.max(last.c, p), l: Math.min(last.c, p), c: p }; C.push(last); cIdx[tLocal(b)] = C.length - 1; }
    else return;
    cS.update({ time: tLocal(last.t), open: last.o, high: last.h, low: last.l, close: last.c });
    var i = C.length - 1; MAS.forEach(function (x, j) { var v = maAt(x[0], i); if (isFinite(v)) maS[j].update({ time: tLocal(last.t), value: v }); });
    if (!hovering) legend();
    try { if (window.SXTA) window.SXTA.live("spot"); } catch (e) {}
  }
  function legend(i) {
    if (!C.length) { $("hsLegend").innerHTML = ""; return; }
    if (i == null) i = C.length - 1; var k = C[i], cls = k.c >= k.o ? "up" : "dn";
    $("hsLegend").innerHTML = '<div class="hx-lg1"><span>SECT-USDT · ' + TFL[H.tf] + "</span>" +
      ["O", "H", "L", "C"].map(function (x, j) { return "<span>" + x + ' <b class="' + cls + '">' + fPx([k.o, k.h, k.l, k.c][j]) + "</b></span>"; }).join("") +
      '<b class="' + cls + '">' + fPct((k.c / k.o - 1) * 100) + "</b></div>" +
      '<div class="hx-lg2">' + MAS.map(function (x) { return '<span style="color:' + x[1] + '">MA(' + x[0] + ") " + fPx(maAt(x[0], i)) + "</span>"; }).join("") + "</div>";
  }
  $("hsTfs").innerHTML = Object.keys(TFS).map(function (k) { return '<button type="button" data-tf="' + k + '">' + TFL[k] + "</button>"; }).join("");
  function markTf() { [].forEach.call($("hsTfs").children, function (b) { b.classList.toggle("is-on", b.dataset.tf === H.tf); }); }
  $("hsTfs").addEventListener("click", function (e) { var b = e.target.closest("[data-tf]"); if (!b) return; H.tf = b.dataset.tf; saveUi(); markTf(); setChartData(true); });
  markTf();
  $("hsChartTgl").addEventListener("click", function () { H.chartOpen = !H.chartOpen; saveUi(); R.classList.toggle("hx-chart-open", H.chartOpen); });

  /* ---------- operaciones reales de la pool ---------- */
  function paintTrades() {
    var narrow = isNarrow();
    $("hsTrTabs").innerHTML = '<button type="button" class="is-on">' + t("trades") + '</button><span class="hs-live"><i></i>' + t("onchain") + "</span>";
    $("hsTrCols").innerHTML = narrow ? "<span>" + t("price") + "<br><small>(USDT)</small></span><span>" + t("amount") + "<br><small>(SECT)</small></span>"
      : "<span>" + t("price") + " (USDT)</span><span>" + t("amount") + " (SECT)</span><span>" + t("time") + "</span>";
    if (!H.lastLog && !H.trades.length) { var sk = ""; for (var q = 0; q < (narrow ? 14 : 24); q++) sk += '<div class="hs-skel"><i style="width:' + (52 + (q * 37) % 30) + '%"></i><i style="width:' + (34 + (q * 53) % 40) + '%"></i>' + (narrow ? "" : "<i></i>") + "</div>"; $("hsTrades").innerHTML = sk; $("hsRatio").innerHTML = ""; return; }
    var body = $("hsTrades"), rowH = narrow ? 23 : 20, fit = body && body.clientHeight ? Math.floor(body.clientHeight / rowH) : (narrow ? 14 : 26);
    var list = H.trades.slice(0, Math.max(5, Math.min(60, fit)));
    $("hsTrades").innerHTML = list.length ? '<div class="hx-trd">' + list.map(function (x) {
      return '<a class="hx-lv ' + (x.buy ? "b" : "a") + '" href="https://etherscan.io/tx/' + x.tx + '" target="_blank" rel="noopener" title="' + esc((x.buy ? t("buy") : t("sell")) + " · " + fUsd(x.usd) + " · " + new Date(x.t).toLocaleString()) + '"><span>' + fPx(x.px) + "</span><span>" + fAmt(x.sect) + "</span>" + (narrow ? "" : "<span>" + hms(x.t) + "</span>") + "</a>";
    }).join("") + "</div>" : '<p class="hx-empty">' + t("noTrades") + "</p>";
    var s = stats(), pb = s.vb + s.vs > 0 ? s.vb / (s.vb + s.vs) * 100 : 50;
    $("hsRatio").innerHTML = '<span class="up">' + t("buys") + " " + s.nb + '</span><div><i style="width:' + pb.toFixed(1) + '%"></i></div><span class="dn">' + s.ns + " " + t("sells") + "</span>";
    $("hsRatio").title = t("total") + ": " + t("buys") + " " + fUsd(s.vb) + " · " + t("sells") + " " + fUsd(s.vs);
  }

  // la lista muestra solo filas completas: se vuelve a pintar cuando cambia su alto
  if (window.ResizeObserver) { var trH = 0, trR = 0; new ResizeObserver(function (en) { var h = Math.round(en[0].contentRect.height); if (h && h !== trH) { trH = h; cancelAnimationFrame(trR); trR = requestAnimationFrame(function () { if (H.lastLog) paintTrades(); }); } }).observe($("hsTrades")); }

  /* ---------- formulario: cotizacion real de Uniswap y salida a Uniswap ---------- */
  function inTok() { return H.side === "buy" ? "USDT" : "SECT"; }
  function outTok() { return H.side === "buy" ? "SECT" : "USDT"; }
  function renderForm() {
    var buy = H.side === "buy", amt = $("hsAmt") ? $("hsAmt").value : "100";
    if (renderForm.lastSide && renderForm.lastSide !== H.side) amt = "";
    renderForm.lastSide = H.side;
    $("hsForm").innerHTML =
      '<div class="hs-side"><button type="button" data-side="buy" class="' + (buy ? "is-on buy" : "") + '">' + t("buy") + '</button><button type="button" data-side="sell" class="' + (!buy ? "is-on sell" : "") + '">' + t("sell") + "</button></div>" +
      '<div class="hx-avbl"><span>' + t("avbl") + '</span><b id="hsAvbl"></b></div>' +
      '<div class="hs-box"><div class="hs-box-h"><span>' + t("pay") + "</span></div>" +
        '<div class="hs-box-r"><input id="hsAmt" inputmode="decimal" autocomplete="off" placeholder="0.00" value="' + esc(amt) + '"><span class="hs-tok">' + (buy ? USDT_I : LOGO) + inTok() + "</span></div></div>" +
      '<div class="hs-quick" id="hsQuick"></div>' +
      '<div class="hs-box is-ro"><div class="hs-box-h"><span>' + t("receive") + "</span></div>" +
        '<div class="hs-box-r"><b id="hsOut">—</b><span class="hs-tok">' + (buy ? LOGO : USDT_I) + outTok() + "</span></div></div>" +
      '<div class="hs-rows" id="hsRows"></div>' +
      '<button type="button" class="hs-go ' + (buy ? "buy" : "sell") + '" id="hsGo"></button>' +
      '<p class="hs-note"><span class="hs-note-t">' + t("goNote") + ' </span><a id="hsAlt" target="_blank" rel="noopener">' + t("altUni") + " ↗</a></p>";
    paintQuick(); paintQuote(); quoteSoon(0);
    if (H.lastLog) setTimeout(paintTrades, 0);
  }
  function paintQuick() {
    var el = $("hsQuick"); if (!el) return;
    var have = H.user && isFinite(H.side === "buy" ? H.bal.usdt : H.bal.sect);
    el.innerHTML = have ? [25, 50, 75, 100].map(function (v) { return '<button type="button" data-pct="' + v + '">' + (v === 100 ? "Max" : v + "%") + "</button>"; }).join("")
      : (H.side === "buy" ? [50, 100, 500, 1000] : [1000, 5000, 10000, 50000]).map(function (v) { return '<button type="button" data-q="' + v + '">' + v.toLocaleString("en-US") + "</button>"; }).join("");
    var b = H.side === "buy" ? H.bal.usdt : H.bal.sect;
    $("hsAvbl").textContent = (H.user ? (isFinite(b) ? fAmt(b) : "…") : "—") + " " + inTok();
  }
  function uniUrl() {
    var buy = H.side === "buy", a = num(($("hsAmt") || {}).value);
    return "https://app.uniswap.org/swap?chain=ethereum&inputCurrency=" + (buy ? USDT : SECT) + "&outputCurrency=" + (buy ? SECT : USDT) +
      (a > 0 ? "&exactAmount=" + encodeURIComponent(String(a)) + "&exactField=input" : "");
  }
  function paintQuote() {
    var q = H.quote, a = num(($("hsAmt") || {}).value), ok = q && q.amt === a && q.side === H.side;
    $("hsAlt").href = uniUrl(); paintGo();
    $("hsOut").textContent = ok ? fAmt(q.out) : a > 0 && !H.qerr ? "…" : "—";
    var spot = H.price, rows = [];
    rows.push([t("rate"), "1 SECT = " + fPx(ok ? q.exec : spot) + " USDT"]);
    if (ok) {
      var imp = Math.max(0, q.impact * 100);
      rows.push([t("impact"), '<span class="' + (imp >= 3 ? "dn" : imp >= 1 ? "hs-warn" : "") + '">' + (imp < 0.01 ? "<0.01%" : imp.toFixed(2) + "%") + "</span>"]);
      rows.push([t("minRecv"), fAmt(q.out * (1 - SLIP)) + " " + outTok()]);
    }
    rows.push([t("slip"), (SLIP * 100).toFixed(1) + "%", "x"]); rows.push([t("poolFee"), "0.01%", "x"]); rows.push([t("route"), "Uniswap V3 · Ethereum", "x"]);
    if (H.qerr && a > 0) rows.unshift(["", '<span class="dn">' + t("noLiq") + "</span>"]);
    $("hsRows").innerHTML = rows.map(function (r) { return "<div" + (r[2] ? ' class="' + r[2] + '"' : "") + "><span>" + r[0] + "</span><b>" + r[1] + "</b></div>"; }).join("");
  }
  var qT = 0, qSeq = 0;
  function quoteSoon(ms) { clearTimeout(qT); qT = setTimeout(quote, ms == null ? 300 : ms); }
  async function quote() {
    var a = num(($("hsAmt") || {}).value), buy = H.side === "buy", side = H.side;
    H.qerr = false;
    if (!(a > 0)) { H.quote = null; paintQuote(); return; }
    var dec = buy ? 6 : 18, raw;
    try { raw = BigInt(Math.round(a * 1e6)) * (10n ** BigInt(dec - 6)); } catch (e) { return; }
    var data = "0xc6a5026a" + word(buy ? USDT : SECT) + word(buy ? SECT : USDT) + raw.toString(16).padStart(64, "0") + (100).toString(16).padStart(64, "0") + "0".padStart(64, "0");
    var id = ++qSeq;
    try {
      var r = await rpc([["eth_call", [{ to: QUOTER, data: data }, "latest"]]]); if (id !== qSeq) return;
      if (!r[0] || r[0].length < 66) { H.quote = null; H.qerr = true; paintQuote(); return; }
      var out = Number(big(r[0])) / (buy ? 1e18 : 1e6), exec = buy ? a / out : out / a;
      H.quote = { amt: a, side: side, out: out, exec: exec, impact: isFinite(H.price) ? (buy ? exec / H.price - 1 : 1 - exec / H.price) : 0 };
    } catch (e) { if (id === qSeq) { H.quote = null; } }
    paintQuote();
  }
  $("hsForm").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.id === "hsGo") return startSwap();
    if (b.dataset.side) { if (H.side !== b.dataset.side) { H.side = b.dataset.side; H.quote = null; renderForm(); } return; }
    if (b.dataset.connect) { if (window.SectoraWallet) window.SectoraWallet.connect(); return; }
    var inp = $("hsAmt");
    if (b.dataset.q) { inp.value = b.dataset.q; quoteSoon(0); paintQuote(); }
    if (b.dataset.pct) { var bal = H.side === "buy" ? H.bal.usdt : H.bal.sect, v = bal * (+b.dataset.pct) / 100; inp.value = v > 0 ? String(Math.floor(v * 100) / 100) : ""; quoteSoon(0); paintQuote(); }
  });
  $("hsForm").addEventListener("input", function (e) { if (e.target.id === "hsAmt") { e.target.value = e.target.value.replace(/,/g, ".").replace(/[^0-9.]/g, ""); paintQuote(); quoteSoon(); } });

  /* ---------- intercambio real dentro del DEX ----------
     Se ejecuta con el router oficial SwapRouter02 de Uniswap V3 en Ethereum (exactInputSingle dentro de multicall con
     plazo de 20 min). La wallet aprueba solo el monto exacto. Antes de enviar se cotiza de nuevo, se fija el minimo a
     recibir (0.5 %) y se simula la operacion contra la red; si fallaria, no se envia. */
  var IR = null;
  function getIR() {
    E = E || window.ethers; if (!E) return null;
    if (!IR) IR = new E.Interface(["function multicall(uint256 deadline, bytes[] data) payable returns (bytes[])",
      "function exactInputSingle((address tokenIn,address tokenOut,uint24 fee,address recipient,uint256 amountIn,uint256 amountOutMinimum,uint160 sqrtPriceLimitX96) params) payable returns (uint256 amountOut)"]);
    return IR;
  }
  function T(k, tok) { return t(k).replace("{t}", tok); }
  function paintGo(label) {
    var b = $("hsGo"); if (!b) return; var buy = H.side === "buy";
    b.textContent = label || (H.busy ? H.busy : !H.user ? t("connect") : buy ? t("buyBtn") : t("sellBtn"));
    b.className = "hs-go " + (!H.user && !label && !H.busy ? "wht" : buy ? "buy" : "sell"); b.disabled = !!H.busy;
  }
  function trimDec(str, dec) { str = String(str || "").replace(/,/g, ".").replace(/[^0-9.]/g, ""); var i = str.indexOf("."); if (i < 0) return str || "0"; var a = str.slice(0, i) || "0", f = str.slice(i + 1).replace(/\./g, "").slice(0, dec); return f ? a + "." + f : a; }
  async function quoteRaw(tin, tout, amt) {
    var data = "0xc6a5026a" + word(tin) + word(tout) + amt.toString(16).padStart(64, "0") + (100).toString(16).padStart(64, "0") + "0".padStart(64, "0");
    var r = await rpc([["eth_call", [{ to: QUOTER, data: data }, "latest"]]]); return r[0] && r[0].length >= 66 ? big(r[0]) : null;
  }
  async function rpcCall(method, params) {
    for (var k = 0; k < RPCS.length; k++) {
      try { var r = await (await fetch(RPCS[(rpcI + k) % RPCS.length], { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params }) })).json();
        if (r.error) return { error: r.error }; return { result: r.result }; } catch (e) {}
    }
    return { error: { message: "rpc" } };
  }
  function fmtRaw(v, dec) { return fAmt(Number(v) / Math.pow(10, dec)); }
  function niceErr(e) { var m = (e && (e.shortMessage || (e.data && e.data.message) || e.message)) || String(e); if (/user rejected|denied|4001|cancel/i.test(m)) return t("cancelled"); return m.slice(0, 200); }
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  async function toMainnet(prov) {
    var c = String(await prov.request({ method: "eth_chainId" })).toLowerCase(); if (c === "0x1") return;
    await prov.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x1" }] });
    c = String(await prov.request({ method: "eth_chainId" })).toLowerCase(); if (c !== "0x1") throw new Error("Ethereum");
  }
  async function waitTx(prov, hash) {
    for (var i = 0; i < 120; i++) {
      await sleep(i ? 4000 : 2500);
      var rc = null; try { rc = await prov.request({ method: "eth_getTransactionReceipt", params: [hash] }); } catch (e) {}
      if (!rc) { var x = await rpcCall("eth_getTransactionReceipt", [hash]); rc = x.result || null; }
      if (rc) return rc;
    }
    return null;
  }
  async function sendTx(prov, user, to, data) { return prov.request({ method: "eth_sendTransaction", params: [{ from: user, to: to, data: data, value: "0x0" }] }); }
  function approveData(amt) { return "0x095ea7b3" + word(ROUTER) + amt.toString(16).padStart(64, "0"); }
  function allowanceData(user) { return "0xdd62ed3e" + word(user) + word(ROUTER); }
  function prog(steps, cur, msg) {
    var el = $("hsProg"); if (!el) return;
    el.innerHTML = steps.map(function (st, i) { return '<li class="' + (i < cur ? "ok" : i === cur ? "on" : "") + '"><i>' + (i < cur ? "✓" : i + 1) + "</i><span>" + st + "</span></li>"; }).join("");
    if (msg != null) $("hsMsg").textContent = msg;
  }
  async function startSwap() {
    if (H.busy) return;
    var W = window.SectoraWallet;
    if (!H.user || !W || !W.provider) { if (W) W.connect(); return; }
    if (!getIR()) return;
    var user = H.user, buy = H.side === "buy", tin = buy ? USDT : SECT, tout = buy ? SECT : USDT, din = buy ? 6 : 18, dout = buy ? 18 : 6, sin = inTok(), sout = outTok();
    var amt; try { amt = E.parseUnits(trimDec($("hsAmt").value, din), din); } catch (e) { amt = 0n; }
    if (!(amt > 0n)) { $("hsAmt").focus(); return; }
    H.busy = t("quoting"); paintGo();
    try {
      var r = await rpc([["eth_call", [{ to: tin, data: balOf(user) }, "latest"]], ["eth_getBalance", [user, "latest"]], ["eth_call", [{ to: tin, data: allowanceData(user) }, "latest"]]]);
      var bal = big(r[0]), eth = r[1] ? BigInt(r[1]) : 0n, allow = big(r[2]);
      if (bal < amt) throw new Error(T("insufficient", sin));
      if (eth === 0n) throw new Error(t("needEth"));
      var q = await quoteRaw(tin, tout, amt); if (!q) throw new Error(t("noLiq"));
      var outN = Number(q) / Math.pow(10, dout), inN = Number(amt) / Math.pow(10, din), exec = buy ? inN / outN : outN / inN;
      var imp = isFinite(H.price) ? Math.max(0, (buy ? exec / H.price - 1 : 1 - exec / H.price) * 100) : 0;
      var needReset = buy && allow > 0n && allow < amt, needApprove = allow < amt;
      var steps = [].concat(needReset ? [T("resetTok", sin)] : [], needApprove ? [T("approveTok", sin)] : [], [t("swapStep")]);
      H.busy = false; paintGo();
      modal("<h3>" + t("confirmTitle") + "</h3>" +
        '<div class="hs-cf"><div><span>' + t("pay") + "</span><b>" + fAmt(inN) + "</b><em>" + (buy ? USDT_I : LOGO) + sin + '</em></div><i class="hs-cf-arr">↓</i>' +
        "<div><span>" + t("receive") + "</span><b>≈ " + fAmt(outN) + "</b><em>" + (buy ? LOGO : USDT_I) + sout + "</em></div></div>" +
        '<div class="hs-rows hs-cf-rows"><div><span>' + t("rate") + "</span><b>1 SECT = " + fPx(exec) + " USDT</b></div>" +
        "<div><span>" + t("impact") + '</span><b class="' + (imp >= 3 ? "dn" : imp >= 1 ? "hs-warn" : "") + '">' + (imp < 0.01 ? "<0.01%" : imp.toFixed(2) + "%") + "</b></div>" +
        "<div><span>" + t("minRecv") + "</span><b>" + fAmt(outN * (1 - SLIP)) + " " + sout + "</b></div>" +
        "<div><span>" + t("netFee") + "</span><b>" + t("netFeeV") + "</b></div>" +
        "<div><span>" + t("route") + '</span><b><a href="https://etherscan.io/address/' + ROUTER + '" target="_blank" rel="noopener">' + t("router") + "</a></b></div></div>" +
        '<ol class="hs-prog" id="hsProg"></ol><p class="hs-msg" id="hsMsg"></p>' +
        '<button type="button" class="hs-go ' + (buy ? "buy" : "sell") + '" id="hsConfirm">' + t("confirmBtn") + "</button>");
      prog(steps, -1, "");
      $("hsConfirm").onclick = function () { runSwap({ user: user, buy: buy, tin: tin, tout: tout, amt: amt, dout: dout, sin: sin, sout: sout, needReset: needReset, needApprove: needApprove, steps: steps }); };
    } catch (e) { H.busy = false; paintGo(); toast(niceErr(e), true); }
  }
  async function runSwap(o) {
    var W = window.SectoraWallet, prov = W && W.provider; if (!prov || H.busy) return;
    var btn = $("hsConfirm"), step = 0, set = function (label) { H.busy = label; if (btn) { btn.disabled = true; btn.textContent = label; } paintGo(); };
    try {
      set(t("switching")); prog(o.steps, step, t("switching"));
      await toMainnet(prov);
      if (o.needReset) {
        set(t("confirmWallet")); prog(o.steps, step, t("confirmWallet"));
        var h0 = await sendTx(prov, o.user, o.tin, approveData(0n)); set(t("waitTx")); prog(o.steps, step, t("waitTx"));
        var r0 = await waitTx(prov, h0); if (!r0 || r0.status !== "0x1") throw new Error(t("failed")); step++;
      }
      if (o.needApprove) {
        set(t("confirmWallet")); prog(o.steps, step, t("confirmWallet"));
        var h1 = await sendTx(prov, o.user, o.tin, approveData(o.amt)); set(t("waitTx")); prog(o.steps, step, t("waitTx"));
        var r1 = await waitTx(prov, h1); if (!r1 || r1.status !== "0x1") throw new Error(t("failed"));
        for (var i = 0; i < 15; i++) { var a = await rpc([["eth_call", [{ to: o.tin, data: allowanceData(o.user) }, "latest"]]]); if (big(a[0]) >= o.amt) break; await sleep(2000); }
        step++;
      }
      set(t("quoting")); prog(o.steps, step, t("quoting"));
      var q = await quoteRaw(o.tin, o.tout, o.amt); if (!q) throw new Error(t("noLiq"));
      var minOut = q * BigInt(Math.round((1 - SLIP) * 10000)) / 10000n, deadline = BigInt(Math.floor(Date.now() / 1000) + 1200);
      var call = IR.encodeFunctionData("exactInputSingle", [{ tokenIn: o.tin, tokenOut: o.tout, fee: 100, recipient: o.user, amountIn: o.amt, amountOutMinimum: minOut, sqrtPriceLimitX96: 0n }]);
      var data = IR.encodeFunctionData("multicall", [deadline, [call]]);
      var sim = await rpcCall("eth_call", [{ from: o.user, to: ROUTER, data: data, value: "0x0" }, "latest"]);
      if (sim.error) throw new Error(t("simFail"));
      set(t("confirmWallet")); prog(o.steps, step, t("confirmWallet"));
      var h = await sendTx(prov, o.user, ROUTER, data); set(t("waitTx")); prog(o.steps, step, t("waitTx"));
      var rc = await waitTx(prov, h); if (!rc || rc.status !== "0x1") throw new Error(t("failed"));
      step++; prog(o.steps, step, "");
      var got = Number(q) / Math.pow(10, o.dout);
      $("hsModalBody").innerHTML = '<div class="hs-done"><i>✓</i><h3>' + t("success") + "</h3><p>" + t("youGot") + " ≈ " + fAmt(got) + " " + o.sout + "</p>" +
        '<a href="https://etherscan.io/tx/' + h + '" target="_blank" rel="noopener">' + t("viewTx") + ' ↗</a><button type="button" class="hs-go wht" id="hsDone">' + t("done") + "</button></div>";
      $("hsDone").onclick = function () { modal(""); };
      $("hsAmt").value = ""; H.quote = null; paintQuote();
      H.busy = false; paintGo(); loadBal(); tick();
    } catch (e) {
      H.busy = false; paintGo();
      if (btn) { btn.disabled = false; btn.textContent = t("confirmBtn"); }
      prog(o.steps, step, ""); var m = $("hsMsg"); if (m) { m.textContent = niceErr(e); m.className = "hs-msg dn"; }
    }
  }

  /* ---------- wallet del usuario (la misma que conecta la cabecera) ---------- */
  async function loadBal() {
    if (!H.user) { paintQuick(); paintWallet(); return; }
    var u = H.user;
    try { var r = await rpc([["eth_call", [{ to: USDT, data: balOf(u) }, "latest"]], ["eth_call", [{ to: SECT, data: balOf(u) }, "latest"]]]);
      if (u !== H.user) return; H.bal = { usdt: r[0] ? Number(big(r[0])) / 1e6 : NaN, sect: r[1] ? Number(big(r[1])) / 1e18 : NaN }; } catch (e) {}
    paintQuick(); paintWallet(); paintGo();
  }
  function paintWallet() {
    var el = $("hsWallet");
    if (!H.user) { el.innerHTML = "<h4>" + t("wallet") + '</h4><p class="hx-acct-p">' + t("walletNote") + '</p><button type="button" class="hx-btn hx-btn-w" data-connect="1">' + t("connect") + "</button>"; return; }
    var v = (H.bal.sect || 0) * (H.price || 0) + (H.bal.usdt || 0);
    el.innerHTML = "<h4>" + t("wallet") + ' <small>' + esc(H.user.slice(0, 6) + "…" + H.user.slice(-4)) + "</small></h4>" +
      '<div class="hs-wrow">' + LOGO + "<span>SECT</span><b>" + fAmt(H.bal.sect) + "</b><em>" + (isFinite(H.bal.sect) && isFinite(H.price) ? fUsd(H.bal.sect * H.price) : "—") + "</em></div>" +
      '<div class="hs-wrow">' + USDT_I + "<span>USDT</span><b>" + fAmt(H.bal.usdt) + "</b><em>" + (isFinite(H.bal.usdt) ? fUsd(H.bal.usdt) : "—") + "</em></div>" +
      '<div class="hx-acct-r hs-wtot"><span>' + t("value") + "</span><b>" + (isFinite(v) ? fUsd(v) : "—") + "</b></div>";
  }
  $("hsWallet").addEventListener("click", function (e) { if (e.target.closest("[data-connect]") && window.SectoraWallet) window.SectoraWallet.connect(); });
  window.addEventListener("sx:wallet", function (e) { var u = e.detail && e.detail.user; if (u === H.user) return; H.user = u || null; H.bal = { usdt: NaN, sect: NaN }; loadBal(); });

  /* ---------- informacion del token ---------- */
  function paintTable() {
    $("hsTabs").innerHTML = [["info", t("info")], ["how", t("how")]].map(function (x) { return '<button type="button" data-tt="' + x[0] + '" class="' + (H.tab === x[0] ? "is-on" : "") + '">' + x[1] + "</button>"; }).join("");
    if (H.tab === "info") {
      $("hsTable").innerHTML = '<div class="hs-info">' +
        "<div><span>" + t("contract") + '</span><b><a href="https://etherscan.io/token/' + SECT + '" target="_blank" rel="noopener">0x8C99…13db</a><button type="button" class="hs-copy" data-copy="' + SECT + '">' + t("copy") + "</button></b></div>" +
        "<div><span>" + t("pool") + '</span><b><a href="https://etherscan.io/address/' + POOL + '" target="_blank" rel="noopener">Uniswap V3 · USDT/SECT · 0.01%</a></b></div>' +
        "<div><span>" + t("network") + "</span><b>Ethereum</b></div>" +
        "<div><span>" + t("liquidityLbl") + "</span><b>" + t("locked") + "</b></div>" +
        "<div><span>" + t("supply") + "</span><b>50,000,000 → 25,000,000</b></div>" +
        "<div><span>" + t("tax") + "</span><b>0% / 0%</b></div></div>" +
        '<div class="hs-links"><span>' + t("verify") + "</span>" +
          [["https://www.coingecko.com/en/coins/sectora", "CoinGecko"], ["https://etherscan.io/token/" + SECT, "Etherscan"], ["https://www.team.finance/view-coin/0x8C9984B06281f1CA9416e493c2E602AaB08513db?name=Sectora&amp;symbol=SECT&amp;chainid=0x1&amp;serviceIdx=1", t("lock")],
           ["https://github.com/cyberscope-io/audits/blob/main/sect/audit.pdf", t("audit")], ["docs/", t("whitepaper")]].map(function (l) {
            return '<a href="' + l[0] + '" target="_blank" rel="noopener">' + esc(l[1]) + " ↗</a>"; }).join("") + "</div>";
    } else {
      $("hsTable").innerHTML = '<ol class="hs-steps"><li><i>1</i><span>' + t("step1") + "</span></li><li><i>2</i><span>" + t("step2") + "</span></li><li><i>3</i><span>" + t("step3") +
        ' <code>' + SECT + "</code></span></li></ol>";
    }
  }
  $("hsTabs").addEventListener("click", function (e) { var b = e.target.closest("[data-tt]"); if (b) { H.tab = b.dataset.tt; paintTable(); } });
  $("hsTable").addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]"); if (!b) return;
    var v = b.dataset.copy, done = function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { toast(v); }); else toast(v);
  });

  /* ---------- idioma, tamano y bucles ---------- */
  function paintAll() { $("hsChartTgl").setAttribute("aria-label", t("chart")); $("hsRisk").textContent = t("risk"); paintHead(); paintTrades(); renderForm(); paintWallet(); paintTable(); legend(); }
  new MutationObserver(paintAll).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  new MutationObserver(function () { spotOn(); if (!panel.hidden) paintHead(); }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  spotOn();
  var narrow0 = isNarrow(), rz = 0;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { var n = isNarrow(); paintTrades(); if (n !== narrow0) { narrow0 = n; if (chart) chart.priceScale("right").applyOptions({ scaleMargins: { top: n ? 0.2 : 0.12, bottom: 0.08 } }); } }, 150); });
  function vis() { return !panel.hidden && document.visibilityState === "visible"; }
  var tries = 0;
  async function tick() {
    try { if (!H.block) await firstLoad(); else { await loadPool(); await loadTrades(); } tries = 0; }
    catch (e) { if (!H.block && tries < 6) { tries++; setTimeout(tick, Math.min(8000, 1500 * tries)); } }
  }
  setInterval(function () { if (vis()) tick(); }, 12000);
  setInterval(function () { if (vis()) quoteSoon(0); }, 20000);
  setInterval(function () { if (vis()) loadHistory(false); }, 300000);
  setInterval(function () { if (H.user && vis()) loadBal(); }, 30000);

  initChart(); paintAll();
  tick().then(function () { quoteSoon(0); });
  loadHistory(true);
  if (window.SectoraWallet && window.SectoraWallet.user) { H.user = window.SectoraWallet.user; loadBal(); }
})();
