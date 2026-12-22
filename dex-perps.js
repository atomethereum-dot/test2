/* Sectora DEX · pestana Perps real sobre Hyperliquid (pantalla).
   Usa SectoraHL (dex-perps-core.js) para la API y las firmas. Solo vive dentro de #dexPerps. */
(function () {
  "use strict";
  var HL = window.SectoraHL, E = window.ethers;
  var panel = document.getElementById("dexPerps");
  if (!HL || !E || !panel) return;

  /* ---------- textos ---------- */
  var TXT = {
    en: { banner: "Perpetuals are live · Non-custodial: you trade from your own wallet · Leverage trading carries a high risk of loss",
      markets: "Markets", search: "Search market", mark: "Mark", oracle: "Oracle", chg: "24h change", vol: "24h volume", funding: "Funding / 1h", oi: "Open interest",
      book: "Order book", price: "Price", size: "Size", total: "Total", long: "Long", short: "Short", market: "Market", limit: "Limit",
      cross: "Cross", isolated: "Isolated", leverage: "Leverage", amount: "Size (USD)", limitPx: "Limit price", reduce: "Reduce only",
      posSize: "Position size", margin: "Margin required", liq: "Est. liquidation price", fees: "Fees", feeTxt: "Hyperliquid 0.045% + Sectora 0.05%",
      connect: "Connect wallet", enable: "Enable trading", deposit: "Deposit USDC", openLong: "Open long", openShort: "Open short",
      account: "Account", equity: "Account value", avail: "Available", used: "Margin used", depositBtn: "Deposit", withdrawBtn: "Withdraw",
      positions: "Positions", orders: "Open orders", noPos: "No open positions.", noOrd: "No open orders.",
      coin: "Market", side: "Side", value: "Value", entry: "Entry", pnl: "PnL (ROE)", close: "Close", cancel: "Cancel",
      chooseWallet: "Choose your wallet", noWallet: "No wallet detected in this browser. Open sectoraorg.com/dex inside your wallet app:",
      enableInfo: "One-time setup: your wallet signs two messages. 1) A trading key for this browser (it can only trade, never withdraw). 2) Sectora's 0.05% fee. No gas, no funds move.",
      depositInfo: "Your trading account has no USDC yet. Deposit at least 5 USDC from Arbitrum to start trading.",
      risk: "Trading perpetuals with leverage can lose all your margin. Sectora never holds your funds.",
      min10: "Minimum order value is $10.", filled: "Filled", resting: "Order placed", sent: "Order sent", disconnect: "Disconnect",
      signing: "Confirm in your wallet…", working: "Sending…", done: "Trading enabled", err: "Error", closing: "Closing position…", lev: "lev.",
      depTitle: "Deposit USDC", depNet: "Network: Arbitrum · native USDC only · minimum 5 USDC · arrives in about 1 minute", yourBal: "Your USDC on Arbitrum", amountUsdc: "Amount (USDC)", max: "Max", depGo: "Deposit", switching: "Switching your wallet to Arbitrum…", needGas: "You need a little ETH on Arbitrum to pay the network fee.", noArbUsdc: "No USDC on Arbitrum? Move it from any network with the Sectora wallet:", depSent: "Deposit sent. Your balance updates in about 1 minute.", min5: "Minimum deposit is 5 USDC.", waitTx: "Waiting for confirmation…", wdTitle: "Withdraw USDC", wdInfo: "Sent to this same wallet on Arbitrum within a few minutes. Network fee: 1 USDC.", wdGo: "Withdraw", wdSent: "Withdrawal sent. It arrives in your wallet on Arbitrum within a few minutes.", wdMin: "Enter more than 1 USDC and no more than your available balance.", venue: "Liquidity & execution: Hyperliquid", tradeFee: "Trading fee" },
    es: { banner: "Perpetuos en vivo · Sin custodia: operas desde tu propia wallet · Operar con apalancamiento tiene alto riesgo de pérdida",
      markets: "Mercados", search: "Buscar mercado", mark: "Marca", oracle: "Oráculo", chg: "Cambio 24h", vol: "Volumen 24h", funding: "Funding / 1h", oi: "Interés abierto",
      book: "Libro de órdenes", price: "Precio", size: "Tamaño", total: "Total", long: "Long", short: "Short", market: "Mercado", limit: "Límite",
      cross: "Cruzado", isolated: "Aislado", leverage: "Apalancamiento", amount: "Tamaño (USD)", limitPx: "Precio límite", reduce: "Solo reducir",
      posSize: "Tamaño de la posición", margin: "Margen necesario", liq: "Precio de liquidación aprox.", fees: "Comisiones", feeTxt: "Hyperliquid 0,045 % + Sectora 0,05 %",
      connect: "Conectar wallet", enable: "Activar trading", deposit: "Depositar USDC", openLong: "Abrir long", openShort: "Abrir short",
      account: "Cuenta", equity: "Valor de la cuenta", avail: "Disponible", used: "Margen usado", depositBtn: "Depositar", withdrawBtn: "Retirar",
      positions: "Posiciones", orders: "Órdenes abiertas", noPos: "Sin posiciones abiertas.", noOrd: "Sin órdenes abiertas.",
      coin: "Mercado", side: "Lado", value: "Valor", entry: "Entrada", pnl: "PnL (ROE)", close: "Cerrar", cancel: "Cancelar",
      chooseWallet: "Elige tu wallet", noWallet: "No hay wallet en este navegador. Abre sectoraorg.com/dex dentro de la app de tu wallet:",
      enableInfo: "Configuración única: tu wallet firma dos mensajes. 1) Una clave de trading para este navegador (solo puede operar, nunca retirar). 2) La comisión de Sectora del 0,05 %. Sin gas, no se mueve dinero.",
      depositInfo: "Tu cuenta de trading todavía no tiene USDC. Deposita al menos 5 USDC desde Arbitrum para empezar a operar.",
      risk: "Operar perpetuos con apalancamiento puede hacerte perder todo el margen. Sectora nunca custodia tus fondos.",
      min10: "El valor mínimo de una orden es de $10.", filled: "Ejecutada", resting: "Orden colocada", sent: "Orden enviada", disconnect: "Desconectar",
      signing: "Confirma en tu wallet…", working: "Enviando…", done: "Trading activado", err: "Error", closing: "Cerrando posición…", lev: "apal.",
      depTitle: "Depositar USDC", depNet: "Red: Arbitrum · solo USDC nativo · mínimo 5 USDC · llega en ~1 minuto", yourBal: "Tus USDC en Arbitrum", amountUsdc: "Monto (USDC)", max: "Máx.", depGo: "Depositar", switching: "Cambiando tu wallet a Arbitrum…", needGas: "Necesitas un poco de ETH en Arbitrum para pagar la comisión de red.", noArbUsdc: "¿No tienes USDC en Arbitrum? Pásalos desde cualquier red con la wallet de Sectora:", depSent: "Depósito enviado. Tu saldo se actualiza en ~1 minuto.", min5: "El depósito mínimo es de 5 USDC.", waitTx: "Esperando confirmación…", wdTitle: "Retirar USDC", wdInfo: "Llega a esta misma wallet en Arbitrum en pocos minutos. Comisión de red: 1 USDC.", wdGo: "Retirar", wdSent: "Retiro enviado. Llega a tu wallet en Arbitrum en pocos minutos.", wdMin: "Pon más de 1 USDC y no más que tu saldo disponible.", venue: "Liquidez y ejecución: Hyperliquid", tradeFee: "Comisión de trading" },
    pt: { banner: "Perpétuos ao vivo · Sem custódia: você opera da sua própria carteira · Operar com alavancagem tem alto risco de perda",
      markets: "Mercados", search: "Buscar mercado", mark: "Marca", oracle: "Oráculo", chg: "Variação 24h", vol: "Volume 24h", funding: "Funding / 1h", oi: "Interesse aberto",
      book: "Livro de ofertas", price: "Preço", size: "Tamanho", total: "Total", long: "Long", short: "Short", market: "Mercado", limit: "Limite",
      cross: "Cruzada", isolated: "Isolada", leverage: "Alavancagem", amount: "Tamanho (USD)", limitPx: "Preço limite", reduce: "Só reduzir",
      posSize: "Tamanho da posição", margin: "Margem necessária", liq: "Preço de liquidação aprox.", fees: "Taxas", feeTxt: "Hyperliquid 0,045 % + Sectora 0,05 %",
      connect: "Conectar carteira", enable: "Ativar trading", deposit: "Depositar USDC", openLong: "Abrir long", openShort: "Abrir short",
      account: "Conta", equity: "Valor da conta", avail: "Disponível", used: "Margem usada", depositBtn: "Depositar", withdrawBtn: "Sacar",
      positions: "Posições", orders: "Ordens abertas", noPos: "Sem posições abertas.", noOrd: "Sem ordens abertas.",
      coin: "Mercado", side: "Lado", value: "Valor", entry: "Entrada", pnl: "PnL (ROE)", close: "Fechar", cancel: "Cancelar",
      chooseWallet: "Escolha sua carteira", noWallet: "Nenhuma carteira neste navegador. Abra sectoraorg.com/dex dentro do app da sua carteira:",
      enableInfo: "Configuração única: sua carteira assina duas mensagens. 1) Uma chave de trading para este navegador (só opera, nunca saca). 2) A taxa da Sectora de 0,05 %. Sem gas, nenhum valor se move.",
      depositInfo: "Sua conta de trading ainda não tem USDC. Deposite pelo menos 5 USDC a partir da Arbitrum para começar.",
      risk: "Operar perpétuos com alavancagem pode fazer você perder toda a margem. A Sectora nunca guarda seus fundos.",
      min10: "O valor mínimo de uma ordem é $10.", filled: "Executada", resting: "Ordem colocada", sent: "Ordem enviada", disconnect: "Desconectar",
      signing: "Confirme na sua carteira…", working: "Enviando…", done: "Trading ativado", err: "Erro", closing: "Fechando posição…", lev: "alav.",
      depTitle: "Depositar USDC", depNet: "Rede: Arbitrum · só USDC nativo · mínimo 5 USDC · chega em ~1 minuto", yourBal: "Seus USDC na Arbitrum", amountUsdc: "Valor (USDC)", max: "Máx.", depGo: "Depositar", switching: "Mudando sua carteira para Arbitrum…", needGas: "Você precisa de um pouco de ETH na Arbitrum para a taxa de rede.", noArbUsdc: "Sem USDC na Arbitrum? Traga de qualquer rede com a carteira Sectora:", depSent: "Depósito enviado. Seu saldo atualiza em ~1 minuto.", min5: "O depósito mínimo é 5 USDC.", waitTx: "Aguardando confirmação…", wdTitle: "Sacar USDC", wdInfo: "Chega nesta mesma carteira na Arbitrum em poucos minutos. Taxa de rede: 1 USDC.", wdGo: "Sacar", wdSent: "Saque enviado. Chega na sua carteira na Arbitrum em poucos minutos.", wdMin: "Informe mais de 1 USDC e no máximo seu saldo disponível.", venue: "Liquidez e execução: Hyperliquid", tradeFee: "Taxa de trading" },
    zh: { banner: "永续合约已上线 · 非托管：用你自己的钱包交易 · 杠杆交易有很高的亏损风险",
      markets: "市场", search: "搜索市场", mark: "标记价", oracle: "预言机价", chg: "24小时涨跌", vol: "24小时成交额", funding: "资金费率 / 1小时", oi: "未平仓量",
      book: "订单簿", price: "价格", size: "数量", total: "累计", long: "做多", short: "做空", market: "市价", limit: "限价",
      cross: "全仓", isolated: "逐仓", leverage: "杠杆", amount: "仓位 (USD)", limitPx: "限价", reduce: "只减仓",
      posSize: "仓位大小", margin: "所需保证金", liq: "预估强平价", fees: "手续费", feeTxt: "Hyperliquid 0.045% + Sectora 0.05%",
      connect: "连接钱包", enable: "启用交易", deposit: "充值 USDC", openLong: "开多", openShort: "开空",
      account: "账户", equity: "账户价值", avail: "可用", used: "已用保证金", depositBtn: "充值", withdrawBtn: "提现",
      positions: "持仓", orders: "当前委托", noPos: "暂无持仓。", noOrd: "暂无委托。",
      coin: "市场", side: "方向", value: "价值", entry: "开仓价", pnl: "盈亏 (ROE)", close: "平仓", cancel: "撤单",
      chooseWallet: "选择钱包", noWallet: "此浏览器没有钱包。请在钱包 App 内打开 sectoraorg.com/dex：",
      enableInfo: "一次性设置：钱包签两条消息。1) 本浏览器的交易密钥（只能交易，不能提现）。2) Sectora 0.05% 手续费。无 Gas，不动用资金。",
      depositInfo: "你的交易账户还没有 USDC。请从 Arbitrum 充值至少 5 USDC 开始交易。",
      risk: "杠杆永续交易可能损失全部保证金。Sectora 从不托管你的资金。",
      min10: "最小下单金额为 $10。", filled: "已成交", resting: "已挂单", sent: "已发送", disconnect: "断开",
      signing: "请在钱包中确认…", working: "发送中…", done: "交易已启用", err: "错误", closing: "正在平仓…", lev: "倍",
      depTitle: "充值 USDC", depNet: "网络：Arbitrum · 仅限原生 USDC · 最少 5 USDC · 约 1 分钟到账", yourBal: "你在 Arbitrum 的 USDC", amountUsdc: "金额 (USDC)", max: "最大", depGo: "充值", switching: "正在把钱包切换到 Arbitrum…", needGas: "你需要少量 Arbitrum 上的 ETH 支付网络费。", noArbUsdc: "Arbitrum 上没有 USDC？用 Sectora 钱包从任意网络转入：", depSent: "充值已发送，余额约 1 分钟后更新。", min5: "最低充值 5 USDC。", waitTx: "等待确认…", wdTitle: "提现 USDC", wdInfo: "几分钟内到账至同一钱包（Arbitrum）。网络费：1 USDC。", wdGo: "提现", wdSent: "提现已发送，几分钟内到账（Arbitrum）。", wdMin: "请输入大于 1 USDC 且不超过可用余额的金额。", venue: "流动性与执行：Hyperliquid", tradeFee: "交易手续费" }
  };
  function L() { var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2); return TXT[l] ? l : "en"; }
  function t(k) { return (TXT[L()][k] != null ? TXT[L()][k] : TXT.en[k]) || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* textos nuevos del diseno de exchange */
  var MORE = {
    en: { pair: "Perp", orderType: "Order type", mktPrice: "Market price", priceUsd: "Price (USDC)", qtyUsd: "Amount (USDC)", bbo: "BBO",
      avbl: "Avbl", maxOpen: "Max", cost: "Cost", assets: "Assets", markPx: "Mark", ratioB: "B", ratioS: "S", amountCoin: "Amount",
      chooseMargin: "Margin mode", crossInfo: "Cross: all your balance backs your positions.", isoInfo: "Isolated: only the margin of this position is at risk.",
      setLev: "Adjust leverage", confirm: "Confirm", high: "24h high", low: "24h low" },
    es: { pair: "Perp", orderType: "Tipo de orden", mktPrice: "Precio de mercado", priceUsd: "Precio (USDC)", qtyUsd: "Cantidad (USDC)", bbo: "BBO",
      avbl: "Disp.", maxOpen: "Máx.", cost: "Coste", assets: "Activos", markPx: "Marca", ratioB: "C", ratioS: "V", amountCoin: "Cantidad",
      chooseMargin: "Modo de margen", crossInfo: "Cruzado: todo tu saldo respalda tus posiciones.", isoInfo: "Aislado: solo arriesgas el margen de esta posición.",
      setLev: "Ajustar apalancamiento", confirm: "Confirmar", high: "Máx. 24h", low: "Mín. 24h" },
    pt: { pair: "Perp", orderType: "Tipo de ordem", mktPrice: "Preço de mercado", priceUsd: "Preço (USDC)", qtyUsd: "Quantidade (USDC)", bbo: "BBO",
      avbl: "Disp.", maxOpen: "Máx.", cost: "Custo", assets: "Ativos", markPx: "Marca", ratioB: "C", ratioS: "V", amountCoin: "Quantidade",
      chooseMargin: "Modo de margem", crossInfo: "Cruzada: todo o saldo garante suas posições.", isoInfo: "Isolada: só a margem desta posição fica em risco.",
      setLev: "Ajustar alavancagem", confirm: "Confirmar", high: "Máx. 24h", low: "Mín. 24h" },
    zh: { pair: "永续", orderType: "订单类型", mktPrice: "市价", priceUsd: "价格 (USDC)", qtyUsd: "数量 (USDC)", bbo: "BBO",
      avbl: "可用", maxOpen: "最大", cost: "成本", assets: "资产", markPx: "标记价", ratioB: "买", ratioS: "卖", amountCoin: "数量",
      chooseMargin: "保证金模式", crossInfo: "全仓：全部余额为持仓担保。", isoInfo: "逐仓：只承担该仓位的保证金风险。",
      setLev: "调整杠杆", confirm: "确认", high: "24h最高", low: "24h最低" }
  };
  Object.keys(MORE).forEach(function (l) { Object.assign(TXT[l], MORE[l]); });

  /* ---------- estado ---------- */
  var S = { coin: "BTC", tf: "15m", side: "long", type: "limit", cross: true, lev: 10, markets: [], byCoin: {}, book: null, candles: [],
    user: null, provider: null, chainId: null, agent: null, acct: null, orders: [], builderOk: false, agentOk: false, busy: false, query: "",
    builderActive: false, pct: 0, lastMid: NaN, midDir: 1, hi24: NaN, lo24: NaN };
  try { var sv = JSON.parse(localStorage.getItem("sx:hl:ui") || "{}"); if (sv.coin) S.coin = sv.coin; if (sv.tf) S.tf = sv.tf; } catch (e) {}
  function saveUi() { try { localStorage.setItem("sx:hl:ui", JSON.stringify({ coin: S.coin, tf: S.tf })); } catch (e) {} }

  /* ---------- formato ---------- */
  function num(x) { return x == null || x === "" ? NaN : Number(x); }
  function pxDec(p) { var a = Math.abs(p); return a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 4 : a >= 0.01 ? 5 : 7; }
  function fmtPx(p) { p = num(p); if (!isFinite(p)) return "—"; var d = pxDec(p); return p.toLocaleString("en-US", { minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }); }
  function fmtUsd(x, d) { x = num(x); if (!isFinite(x)) return "—"; return x.toLocaleString("en-US", { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d }); }
  function fmtBig(x) { x = num(x); if (!isFinite(x)) return "—"; var a = Math.abs(x);
    return a >= 1e9 ? (x / 1e9).toFixed(2) + "B" : a >= 1e6 ? (x / 1e6).toFixed(2) + "M" : a >= 1e3 ? (x / 1e3).toFixed(1) + "K" : x.toFixed(0); }
  function fmtPct(x, d) { x = num(x); if (!isFinite(x)) return "—"; return (x >= 0 ? "+" : "") + x.toFixed(d == null ? 2 : d) + "%"; }
  function fmtSz(x) { x = num(x); if (!isFinite(x)) return "—"; var a = Math.abs(x); return x.toLocaleString("en-US", { maximumFractionDigits: a >= 1000 ? 1 : a >= 1 ? 4 : 5 }); }
  var CARET = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>';

  /* ---------- pantalla (estilo exchange) ---------- */
  var oldGrid = panel.querySelector(".dx-lev-grid"); if (oldGrid) oldGrid.hidden = true;
  document.documentElement.classList.add("hx-on");
  var R = document.createElement("div"); R.className = "hp hx"; panel.appendChild(R);
  R.innerHTML =
    '<div class="hx-top">' +
      '<button class="hx-pair" type="button" id="hpCoinBtn"><b id="hpCoin">BTC</b><span>/USDC</span><em id="hpPerpTag">Perp</em>' + CARET + '</button>' +
      '<div class="hx-chg" id="hpChg"></div>' +
      '<div class="hx-stats" id="hpStats"></div>' +
    '</div>' +
    '<div class="hp-picker" id="hpPicker" hidden><input id="hpSearch" type="text" autocomplete="off"><div class="hp-picker-list" id="hpPickerList"></div></div>' +
    '<div class="hx-grid">' +
      '<section class="hx-form" id="hpForm"></section>' +
      '<section class="hx-book"><div class="hx-book-cols" id="hpBookCols"></div><div id="hpBook"></div><div class="hx-ratio" id="hpRatio"></div></section>' +
      '<section class="hx-chart"><div class="hx-tfs" id="hpTfs"></div><div class="hx-ma" id="hpMa"></div><canvas id="hpChart"></canvas></section>' +
      '<section class="hx-bottom"><div class="hx-tabs" id="hpTabs"></div><div id="hpTable"></div></section>' +
    '</div>' +
    '<p class="hx-risk" id="hpRisk"></p>' +
    '<div class="hp-modal" id="hpModal" hidden><div class="hp-modal-box"><button type="button" class="hp-x" id="hpModalX">&times;</button><div id="hpModalBody"></div></div></div>' +
    '<div class="hp-toast" id="hpToast" hidden></div>';
  var $ = function (id) { return document.getElementById(id); };

  function toast(msg, bad) {
    var el = $("hpToast"); el.textContent = msg; el.className = "hp-toast" + (bad ? " is-bad" : ""); el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, bad ? 9000 : 4500);
  }
  function modal(html) { $("hpModalBody").innerHTML = html; $("hpModal").hidden = !html; }
  $("hpModalX").addEventListener("click", function () { modal(""); });
  $("hpModal").addEventListener("click", function (e) { if (e.target.id === "hpModal") modal(""); });

  /* ---------- mercados ---------- */
  async function loadMarkets() {
    var r = await HL.info({ type: "metaAndAssetCtxs" }), u = r[0].universe, c = r[1], list = [];
    u.forEach(function (m, i) {
      if (m.isDelisted) return;
      var x = c[i] || {};
      list.push({ coin: m.name, asset: i, szDecimals: m.szDecimals, maxLev: m.maxLeverage, onlyIsolated: !!m.onlyIsolated,
        mark: num(x.markPx), mid: num(x.midPx), oracle: num(x.oraclePx), prev: num(x.prevDayPx), vol: num(x.dayNtlVlm),
        funding: num(x.funding), oi: num(x.openInterest) * num(x.markPx) });
    });
    list.sort(function (a, b) { return b.vol - a.vol; });
    S.markets = list; S.byCoin = {}; list.forEach(function (m) { S.byCoin[m.coin] = m; });
    if (!S.byCoin[S.coin]) S.coin = "BTC";
    renderHead(); renderPicker(); if (!$("hpAmt")) renderForm(true); else calc();
  }
  function cur() { return S.byCoin[S.coin]; }
  function renderHead() {
    var m = cur(); if (!m) return;
    $("hpCoin").textContent = m.coin; $("hpPerpTag").textContent = t("pair") + " · " + m.maxLev + "x";
    var ch = m.prev ? (m.mark / m.prev - 1) * 100 : NaN;
    $("hpChg").innerHTML = '<b class="' + (ch >= 0 ? "up" : "dn") + '">' + fmtPx(m.mark) + '</b><span class="' + (ch >= 0 ? "up" : "dn") + '">' + fmtPct(ch) + "</span>";
    var st = [[t("markPx"), fmtPx(m.mark)], [t("oracle"), fmtPx(m.oracle)], [t("high"), fmtPx(S.hi24)], [t("low"), fmtPx(S.lo24)],
      [t("vol"), fmtBig(m.vol)], [t("funding"), '<span class="' + (m.funding >= 0 ? "up" : "dn") + '">' + fmtPct(m.funding * 100, 4) + "</span>"], [t("oi"), fmtBig(m.oi)]];
    $("hpStats").innerHTML = st.map(function (s) { return "<div><span>" + s[0] + "</span><b>" + s[1] + "</b></div>"; }).join("");
    document.title = m.coin + " " + fmtPx(m.mark) + " · Sectora DEX";
  }
  function renderPicker() {
    var q = S.query.trim().toUpperCase();
    $("hpPickerList").innerHTML = S.markets.filter(function (m) { return !q || m.coin.indexOf(q) >= 0; }).slice(0, 150).map(function (m) {
      var ch = m.prev ? (m.mark / m.prev - 1) * 100 : 0;
      return '<button type="button" data-coin="' + esc(m.coin) + '"><b>' + esc(m.coin) + '<small>/USDC</small></b><i>' + m.maxLev + 'x</i><span>' + fmtPx(m.mark) +
        '</span><span class="' + (ch >= 0 ? "up" : "dn") + '">' + fmtPct(ch) + "</span><span>" + fmtBig(m.vol) + "</span></button>";
    }).join("");
  }
  $("hpCoinBtn").addEventListener("click", function () { var p = $("hpPicker"); p.hidden = !p.hidden; if (!p.hidden) { $("hpSearch").value = ""; S.query = ""; renderPicker(); $("hpSearch").focus(); } });
  $("hpSearch").addEventListener("input", function (e) { S.query = e.target.value; renderPicker(); });
  $("hpPickerList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-coin]"); if (!b) return;
    S.coin = b.dataset.coin; saveUi(); $("hpPicker").hidden = true; S.book = null; S.candles = []; S.lastMid = NaN; S.hi24 = S.lo24 = NaN; S.pct = 0;
    renderHead(); renderForm(false); renderBook(); loadCandles(); loadBook(); load24h();
  });
  document.addEventListener("click", function (e) { if (!e.target.closest("#hpPicker") && !e.target.closest("#hpCoinBtn")) $("hpPicker").hidden = true; });

  /* ---------- maximo y minimo de 24 h (velas de 1 h) ---------- */
  async function load24h() {
    var coin = S.coin, end = Date.now();
    try { var c = await HL.info({ type: "candleSnapshot", req: { coin: coin, interval: "1h", startTime: end - 864e5, endTime: end } });
      if (coin !== S.coin || !c.length) return;
      S.hi24 = Math.max.apply(null, c.map(function (k) { return +k.h; })); S.lo24 = Math.min.apply(null, c.map(function (k) { return +k.l; })); renderHead(); } catch (e) {}
  }

  /* ---------- grafica de velas con medias moviles ---------- */
  var UP = "#2ebd85", DN = "#f6465d", MAS = [[7, "#f0b90b"], [25, "#e255c8"], [99, "#9a7cff"]];
  var TFS = { "1m": 60e3, "5m": 300e3, "15m": 900e3, "1h": 3600e3, "4h": 14400e3, "1d": 86400e3 };
  $("hpTfs").innerHTML = Object.keys(TFS).map(function (k) { return '<button type="button" data-tf="' + k + '">' + k + "</button>"; }).join("");
  $("hpTfs").addEventListener("click", function (e) { var b = e.target.closest("[data-tf]"); if (!b) return; S.tf = b.dataset.tf; saveUi(); S.candles = []; loadCandles(); markTf(); });
  function markTf() { [].forEach.call($("hpTfs").children, function (b) { b.classList.toggle("is-on", b.dataset.tf === S.tf); }); }
  markTf();
  async function loadCandles() {
    var coin = S.coin, tf = S.tf, end = Date.now(), start = end - TFS[tf] * 220;
    try { var c = await HL.info({ type: "candleSnapshot", req: { coin: coin, interval: tf, startTime: start, endTime: end } });
      if (coin === S.coin && tf === S.tf) { S.candles = c.map(function (k) { return { t: k.t, o: +k.o, h: +k.h, l: +k.l, c: +k.c, v: +k.v }; }); drawChart(); } } catch (e) {}
  }
  function ma(C, n) { var out = [], s = 0; for (var i = 0; i < C.length; i++) { s += C[i].c; if (i >= n) s -= C[i - n].c; out.push(i >= n - 1 ? s / n : NaN); } return out; }
  function drawChart() {
    var cv = $("hpChart"); if (!cv || panel.hidden) return;
    var w = cv.clientWidth, h = cv.clientHeight, dpr = window.devicePixelRatio || 1; if (!w || !h) return;
    cv.width = w * dpr; cv.height = h * dpr; var g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    var all = S.candles.slice(), m = cur();
    if (m && all.length && isFinite(m.mark)) { var last = Object.assign({}, all[all.length - 1]); last.c = m.mark; last.h = Math.max(last.h, m.mark); last.l = Math.min(last.l, m.mark); all[all.length - 1] = last; }
    if (!all.length) return;
    var lines = MAS.map(function (x) { return ma(all, x[0]); });
    var show = Math.max(20, Math.min(all.length, Math.floor((w - 64) / 7))), off = all.length - show, C = all.slice(off);
    var padR = 64, padT = 18, volH = Math.round(h * 0.16), padB = 18, ch = h - padT - padB - volH - 4, cw = w - padR;
    var hi = -Infinity, lo = Infinity;
    C.forEach(function (k, i) { hi = Math.max(hi, k.h); lo = Math.min(lo, k.l); lines.forEach(function (L) { var v = L[off + i]; if (isFinite(v)) { hi = Math.max(hi, v); lo = Math.min(lo, v); } }); });
    if (hi === lo) { hi *= 1.001; lo *= 0.999; }
    var y = function (p) { return padT + (hi - p) / (hi - lo) * ch; }, bw = cw / C.length;
    g.font = "10.5px IBM Plex Mono, monospace"; g.lineWidth = 1;
    for (var i = 0; i <= 4; i++) { var p = lo + (hi - lo) * i / 4, yy = Math.round(y(p)) + 0.5; g.strokeStyle = "rgba(255,255,255,.05)"; g.beginPath(); g.moveTo(0, yy); g.lineTo(cw, yy); g.stroke(); g.fillStyle = "#7a7a7a"; g.fillText(fmtPx(p), cw + 6, yy + 4); }
    var vmax = Math.max.apply(null, C.map(function (k) { return k.v || 0; })) || 1, vb = h - padB;
    C.forEach(function (k, i) {
      var x = i * bw + bw / 2, up = k.c >= k.o, col = up ? UP : DN;
      g.fillStyle = up ? "rgba(46,189,133,.35)" : "rgba(246,70,93,.35)"; var vh = (k.v || 0) / vmax * volH; g.fillRect(x - Math.max(1, bw * 0.35), vb - vh, Math.max(1.5, bw * 0.7), vh);
      g.strokeStyle = g.fillStyle = col;
      g.beginPath(); g.moveTo(Math.round(x) + 0.5, y(k.h)); g.lineTo(Math.round(x) + 0.5, y(k.l)); g.stroke();
      var t0 = y(Math.max(k.o, k.c)), t1 = y(Math.min(k.o, k.c)); g.fillRect(x - Math.max(1, bw * 0.35), t0, Math.max(1.5, bw * 0.7), Math.max(1, t1 - t0));
    });
    lines.forEach(function (L, j) {
      g.strokeStyle = MAS[j][1]; g.lineWidth = 1.2; g.beginPath(); var started = false;
      C.forEach(function (k, i) { var v = L[off + i]; if (!isFinite(v)) return; var x = i * bw + bw / 2; if (!started) { g.moveTo(x, y(v)); started = true; } else g.lineTo(x, y(v)); });
      g.stroke();
    });
    g.lineWidth = 1;
    var hiI = 0, loI = 0; C.forEach(function (k, i) { if (k.h > C[hiI].h) hiI = i; if (k.l < C[loI].l) loI = i; });
    g.fillStyle = "#d0d0d0";
    [[hiI, C[hiI].h, -4], [loI, C[loI].l, 12]].forEach(function (a) { var x = a[0] * bw + bw / 2, txt = "— " + fmtPx(a[1]), tw = g.measureText(txt).width; var left = x + tw > cw; g.fillText(left ? fmtPx(a[1]) + " —" : txt, left ? x - tw : x, y(a[1]) + a[2]); });
    var lp = C[C.length - 1].c, ly = Math.round(y(lp)) + 0.5, upLast = C[C.length - 1].c >= C[C.length - 1].o;
    g.strokeStyle = "rgba(255,255,255,.55)"; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(0, ly); g.lineTo(cw, ly); g.stroke(); g.setLineDash([]);
    g.fillStyle = upLast ? UP : DN; g.fillRect(cw, ly - 9, padR, 18); g.fillStyle = "#fff"; g.fillText(fmtPx(lp), cw + 5, ly + 4);
    g.fillStyle = "#6e6e6e";
    [0, Math.floor(C.length / 2), C.length - 1].forEach(function (i) { var d = new Date(C[i].t), s = S.tf === "1d" ? (d.getMonth() + 1) + "/" + d.getDate() : ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); g.fillText(s, Math.min(cw - 34, Math.max(0, i * bw - 12)), h - 4); });
    var lastI = all.length - 1;
    $("hpMa").innerHTML = MAS.map(function (x, j) { return '<span style="color:' + x[1] + '">MA(' + x[0] + "): " + fmtPx(lines[j][lastI]) + "</span>"; }).join("");
  }
  window.addEventListener("resize", function () { drawChart(); renderBook(); });

  /* ---------- libro de ordenes ---------- */
  async function loadBook() { var coin = S.coin; try { var b = await HL.info({ type: "l2Book", coin: coin }); if (coin === S.coin) { S.book = b; renderBook(); } } catch (e) {} }
  function renderBook() {
    var m = cur(), narrow = window.innerWidth <= 900, n = narrow ? 7 : 13;
    $("hpBookCols").innerHTML = "<span>" + t("price") + "<br><small>(USDC)</small></span><span>" + t("amountCoin") + "<br><small>(" + esc(S.coin) + ")</small></span>" + (narrow ? "" : "<span>" + t("total") + "<br><small>(" + esc(S.coin) + ")</small></span>");
    if (!S.book) { $("hpBook").innerHTML = ""; $("hpRatio").innerHTML = ""; return; }
    var lv = S.book.levels, asks = lv[1].slice(0, n), bids = lv[0].slice(0, n), max = 0;
    function rows(a) { var c = 0; return a.map(function (x) { c += +x.sz; if (c > max) max = c; return { px: x.px, sz: +x.sz, cum: c }; }); }
    var A = rows(asks), B = rows(bids);
    function row(x, cls) { return '<div class="hx-lvl ' + cls + '" data-px="' + x.px + '"><i style="width:' + (x.cum / max * 100).toFixed(1) + '%"></i><span>' + fmtPx(x.px) + "</span><span>" + fmtSz(x.sz) + "</span>" + (narrow ? "" : "<span>" + fmtSz(x.cum) + "</span>") + "</div>"; }
    var mid = asks[0] && bids[0] ? (+asks[0].px + +bids[0].px) / 2 : NaN;
    if (isFinite(mid) && isFinite(S.lastMid) && mid !== S.lastMid) S.midDir = mid > S.lastMid ? 1 : -1;
    S.lastMid = mid;
    $("hpBook").innerHTML = A.slice().reverse().map(function (x) { return row(x, "ask"); }).join("") +
      '<div class="hx-mid"><b class="' + (S.midDir >= 0 ? "up" : "dn") + '">' + fmtPx(mid) + "</b><span>≈ " + fmtPx(m ? m.mark : NaN) + " " + t("markPx") + "</span></div>" +
      B.map(function (x) { return row(x, "bid"); }).join("");
    var sb = B.length ? B[B.length - 1].cum : 0, sa = A.length ? A[A.length - 1].cum : 0, pb = sb + sa > 0 ? sb / (sb + sa) * 100 : 50;
    $("hpRatio").innerHTML = '<span class="up">' + t("ratioB") + " " + pb.toFixed(2) + '%</span><div><i style="width:' + pb.toFixed(1) + '%"></i></div><span class="dn">' + (100 - pb).toFixed(2) + "% " + t("ratioS") + "</span>";
  }
  $("hpBook").addEventListener("click", function (e) { var r = e.target.closest("[data-px]"); if (!r) return; if (S.type !== "limit") { S.type = "limit"; renderForm(true); } var i = $("hpPx"); if (i) { i.value = r.dataset.px.replace(/,/g, ""); calc(); } });

  /* ---------- formulario ---------- */
  function avail() { return S.acct ? Math.max(0, num(S.acct.withdrawable)) : 0; }
  function renderForm(keep) {
    var m = cur(); if (!m) return;
    var amt = keep && $("hpAmt") ? $("hpAmt").value : "", px = keep && $("hpPx") ? $("hpPx").value : "", red = keep && $("hpReduce") ? $("hpReduce").checked : false;
    if (m.onlyIsolated) S.cross = false;
    S.lev = Math.min(Math.max(1, S.lev), m.maxLev);
    var isL = S.side === "long";
    $("hpForm").innerHTML =
      '<div class="hx-chips"><button type="button" data-chip="mg">' + (S.cross ? t("cross") : t("isolated")) + CARET + '</button><button type="button" data-chip="lev">' + S.lev + "x" + CARET + "</button></div>" +
      '<div class="hx-side"><button type="button" data-side="long" class="' + (isL ? "is-on long" : "") + '">' + t("long") + '</button><button type="button" data-side="short" class="' + (!isL ? "is-on short" : "") + '">' + t("short") + "</button></div>" +
      '<label class="hx-select"><span class="hx-sr">' + t("orderType") + '</span><select id="hpType"><option value="limit"' + (S.type === "limit" ? " selected" : "") + ">" + t("limit") + '</option><option value="market"' + (S.type === "market" ? " selected" : "") + ">" + t("market") + "</option></select>" + CARET + "</label>" +
      (S.type === "limit"
        ? '<div class="hx-pxrow"><label class="hx-in"><span>' + t("priceUsd") + '</span><input id="hpPx" inputmode="decimal" autocomplete="off" value="' + esc(px || (isFinite(m.mid) ? String(HL.roundPx(m.mid, m.szDecimals)) : "")) + '"></label><button type="button" class="hx-bbo" data-bbo="1">' + t("bbo") + "</button></div>"
        : '<div class="hx-in hx-dis"><span>' + t("priceUsd") + "</span><b>" + t("mktPrice") + "</b></div>") +
      '<label class="hx-in"><span>' + t("qtyUsd") + '</span><input id="hpAmt" inputmode="decimal" autocomplete="off" placeholder="0.00" value="' + esc(amt) + '"></label>' +
      '<div class="hx-slider"><input type="range" id="hpPct" min="0" max="100" step="1" value="' + S.pct + '"><div class="hx-dots">' + [0, 25, 50, 75, 100].map(function (v) { return '<button type="button" data-pct="' + v + '" class="' + (S.pct >= v ? "on" : "") + '" style="left:' + v + '%"></button>'; }).join("") + "</div></div>" +
      '<label class="hx-check"><input type="checkbox" id="hpReduce"' + (red ? " checked" : "") + "><span>" + t("reduce") + "</span></label>" +
      '<div class="hx-rows" id="hpRows"></div>' +
      '<button type="button" class="hx-submit" id="hpSubmit"></button>';
    calc(); updateSubmit();
  }
  function setPct(v) {
    S.pct = Math.max(0, Math.min(100, Math.round(v)));
    var maxN = avail() * S.lev * 0.98; if ($("hpAmt")) $("hpAmt").value = S.pct > 0 && maxN > 0 ? (maxN * S.pct / 100).toFixed(2) : "";
    if ($("hpPct")) $("hpPct").value = S.pct;
    [].forEach.call(document.querySelectorAll(".hx-dots button"), function (b) { b.classList.toggle("on", S.pct >= +b.dataset.pct); });
    calc();
  }
  $("hpForm").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.side) { S.side = b.dataset.side; renderForm(true); }
    else if (b.dataset.pct != null && b.dataset.pct !== "") setPct(+b.dataset.pct);
    else if (b.dataset.bbo) { var bk = S.book && S.book.levels, best = bk ? (S.side === "long" ? bk[0][0] : bk[1][0]) : null; if (best && $("hpPx")) { $("hpPx").value = best.px; calc(); } }
    else if (b.dataset.chip === "lev") levModal();
    else if (b.dataset.chip === "mg") mgModal();
    else if (b.dataset.dep) openDeposit();
    else if (b.id === "hpSubmit") submit();
  });
  $("hpForm").addEventListener("input", function (e) {
    if (e.target.id === "hpPct") return setPct(+e.target.value);
    if (e.target.id === "hpAmt") { S.pct = 0; [].forEach.call(document.querySelectorAll(".hx-dots button"), function (b) { b.classList.remove("on"); }); if ($("hpPct")) $("hpPct").value = 0; }
    calc();
  });
  $("hpForm").addEventListener("change", function (e) { if (e.target.id === "hpType") { S.type = e.target.value; renderForm(true); } else if (e.target.id === "hpReduce") calc(); });
  function levModal() {
    var m = cur(); if (!m) return;
    modal("<h3>" + t("setLev") + '</h3><div class="hx-levbig"><button type="button" id="hpLevMinus">−</button><b id="hpLevV">' + S.lev + 'x</b><button type="button" id="hpLevPlus">+</button></div>' +
      '<input type="range" id="hpLev" min="1" max="' + m.maxLev + '" value="' + S.lev + '" class="hx-levrange"><div class="hx-ticks"><span>1x</span><span>' + Math.round(m.maxLev / 4) + "x</span><span>" + Math.round(m.maxLev / 2) + "x</span><span>" + Math.round(m.maxLev * 3 / 4) + "x</span><span>" + m.maxLev + "x</span></div>" +
      '<button type="button" class="hx-submit hx-white" id="hpLevOk">' + t("confirm") + "</button>");
    var v = S.lev, paint = function () { $("hpLevV").textContent = v + "x"; $("hpLev").value = v; };
    $("hpLev").oninput = function (e) { v = +e.target.value; paint(); };
    $("hpLevMinus").onclick = function () { v = Math.max(1, v - 1); paint(); };
    $("hpLevPlus").onclick = function () { v = Math.min(m.maxLev, v + 1); paint(); };
    $("hpLevOk").onclick = function () { S.lev = v; modal(""); renderForm(true); };
  }
  function mgModal() {
    var m = cur(); if (!m) return;
    modal("<h3>" + t("chooseMargin") + '</h3><div class="hx-mg">' +
      '<button type="button" data-m="cross" class="' + (S.cross ? "is-on" : "") + '"' + (m.onlyIsolated ? " disabled" : "") + "><b>" + t("cross") + "</b><span>" + t("crossInfo") + "</span></button>" +
      '<button type="button" data-m="iso" class="' + (!S.cross ? "is-on" : "") + '"><b>' + t("isolated") + "</b><span>" + t("isoInfo") + "</span></button></div>");
    $("hpModalBody").onclick = function (e) { var b = e.target.closest("[data-m]"); if (!b || b.disabled) return; S.cross = b.dataset.m === "cross"; modal(""); $("hpModalBody").onclick = null; renderForm(true); };
  }
  function orderPx() { var m = cur(); if (S.type === "limit") { var p = num(($("hpPx") || {}).value); return isFinite(p) && p > 0 ? p : NaN; } return m.mid || m.mark; }
  function calc() {
    var m = cur(); if (!m || !$("hpRows")) return;
    var usd = num(($("hpAmt") || {}).value), px = orderPx(), lev = S.lev, isLong = S.side === "long";
    var sz = usd > 0 && px > 0 ? HL.roundSz(usd / px, m.szDecimals) : 0, mmr = 1 / (2 * m.maxLev);
    var liq = sz > 0 ? px * (isLong ? 1 - (1 / lev - mmr) : 1 + (1 / lev - mmr)) : NaN, av = avail();
    $("hpRows").innerHTML =
      "<div><span>" + t("avbl") + "</span><b>" + fmtUsd(av) + ' USDC <button type="button" class="hx-plus" data-dep="1" aria-label="' + t("depositBtn") + '">+</button></b></div>' +
      "<div><span>" + t("maxOpen") + "</span><b>" + fmtUsd(av * lev) + " USDC</b></div>" +
      "<div><span>" + t("amountCoin") + "</span><b>" + (sz > 0 ? fmtSz(sz) + " " + esc(m.coin) : "—") + "</b></div>" +
      "<div><span>" + t("cost") + "</span><b>" + (sz > 0 ? fmtUsd(sz * px / lev) + " USDC" : "—") + "</b></div>" +
      "<div><span>" + t("liq") + "</span><b>" + (sz > 0 && !($("hpReduce") || {}).checked ? fmtPx(liq) : "—") + "</b></div>" +
      "<div><span>" + t("tradeFee") + "</span><b>" + (S.builderActive ? "0.095%" : "0.045%") + "</b></div>";
  }

  /* ---------- wallet ---------- */
  var WALLETS = [];
  window.addEventListener("eip6963:announceProvider", function (e) { var d = e.detail; if (d && d.info && !WALLETS.some(function (w) { return w.info.uuid === d.info.uuid; })) WALLETS.push(d); });
  window.dispatchEvent(new Event("eip6963:requestProvider"));
  function pickWallet() {
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    setTimeout(function () {
      var list = WALLETS.slice();
      if (!list.length && window.ethereum) list.push({ info: { name: "Browser wallet", uuid: "injected", icon: "" }, provider: window.ethereum });
      if (!list.length) {
        var u = "sectoraorg.com/dex#perps";
        modal("<h3>" + t("chooseWallet") + "</h3><p>" + t("noWallet") + '</p><div class="hp-wl">' +
          '<a href="https://metamask.app.link/dapp/' + u + '">MetaMask</a><a href="https://link.trustwallet.com/open_url?coin_id=60&url=' + encodeURIComponent("https://" + u) + '">Trust Wallet</a></div>');
        return;
      }
      if (list.length === 1) return connect(list[0].provider);
      modal("<h3>" + t("chooseWallet") + '</h3><div class="hp-wl">' + list.map(function (w, i) {
        return '<button type="button" data-w="' + i + '">' + (w.info.icon ? '<img alt="" src="' + esc(w.info.icon) + '">' : "") + esc(w.info.name) + "</button>"; }).join("") + "</div>");
      $("hpModalBody").onclick = function (e) { var b = e.target.closest("[data-w]"); if (b) { modal(""); $("hpModalBody").onclick = null; connect(list[+b.dataset.w].provider); } };
    }, 120);
  }
  async function connect(provider) {
    try {
      var acc = await provider.request({ method: "eth_requestAccounts" });
      if (!acc || !acc[0]) return;
      S.provider = provider; S.user = E.getAddress(acc[0]); S.chainId = await provider.request({ method: "eth_chainId" });
      try { localStorage.setItem("sx:hl:last", "1"); } catch (e) {}
      if (provider.on) {
        provider.on("accountsChanged", function (a) { if (!a || !a[0]) disconnect(); else { S.user = E.getAddress(a[0]); loadAgent(); refreshAcct(); } });
        provider.on("chainChanged", function (c) { S.chainId = c; });
      }
      loadAgent(); paintConnect(); await refreshAcct();
    } catch (e) { toast(t("err") + ": " + (e.shortMessage || e.message || e), true); }
  }
  function disconnect() { S.user = S.provider = S.agent = S.acct = null; S.orders = []; S.agentOk = S.builderOk = false; paintConnect(); renderTable(); calc(); updateSubmit(); }
  function paintConnect() {
    var b = document.getElementById("dexConnectBtn"); if (!b) return;
    var sp = b.querySelector("span"); if (sp) { sp.removeAttribute("data-i18n"); sp.textContent = S.user ? S.user.slice(0, 6) + "…" + S.user.slice(-4) : t("connect"); }
    b.classList.toggle("is-connected", !!S.user);
  }
  var cbtn = document.getElementById("dexConnectBtn");
  if (cbtn) cbtn.addEventListener("click", function () { if (S.user) { if (confirm(t("disconnect") + "?")) disconnect(); } else pickWallet(); });

  // clave de trading (agente) guardada solo en este navegador, por wallet
  function agentKey() { return "sx:hl:agent:" + S.user.toLowerCase(); }
  function loadAgent() { S.agent = null; S.agentOk = false; try { var k = localStorage.getItem(agentKey()); if (k) S.agent = new E.Wallet(k); } catch (e) {} }

  /* ---------- cuenta ---------- */
  async function refreshAcct() {
    if (!S.user) return;
    var u = S.user;
    try {
      var q = [HL.info({ type: "clearinghouseState", user: u }), HL.info({ type: "openOrders", user: u })];
      if (S.agent) q.push(HL.info({ type: "extraAgents", user: u })); else q.push(Promise.resolve([]));
      if (HL.CFG.builder && S.builderActive) q.push(HL.info({ type: "maxBuilderFee", user: u, builder: HL.CFG.builder.toLowerCase() })); else q.push(Promise.resolve(HL.CFG.builderFee));
      var r = await Promise.all(q); if (u !== S.user) return;
      S.acct = r[0]; S.orders = r[1] || [];
      if (S.agent) S.agentOk = (r[2] || []).some(function (a) { return a.address && a.address.toLowerCase() === S.agent.address.toLowerCase(); });
      S.builderOk = !(HL.CFG.builder && S.builderActive) || num(r[3]) >= HL.CFG.builderFee;
    } catch (e) {}
    renderTable(); calc(); updateSubmit();
  }
  function equity() { return S.acct ? num(S.acct.marginSummary.accountValue) : 0; }
  function updateSubmit() {
    var b = $("hpSubmit"); if (!b) return;
    var isLong = S.side === "long", lab, cls = "hx-submit " + (isLong ? "long" : "short");
    if (!S.user) { lab = t("connect"); cls = "hx-submit hx-white"; }
    else if (S.acct && equity() <= 0 && !(S.acct.assetPositions || []).length) { lab = t("deposit"); cls = "hx-submit hx-white"; }
    else if (!S.agent || !S.agentOk || !S.builderOk) { lab = t("enable"); cls = "hx-submit hx-white"; }
    else lab = (isLong ? t("openLong") : t("openShort")) + " " + S.coin;
    if (S.busy) lab = S.busy;
    b.textContent = lab; b.className = cls; b.disabled = !!S.busy;
  }

  /* ---------- activar trading (una vez por navegador) ---------- */
  async function enableTrading() {
    modal('<h3>' + t("enable") + "</h3><p>" + t("enableInfo") + '</p><button type="button" class="hx-submit hx-white" id="hpGo">' + t("enable") + "</button>");
    $("hpGo").onclick = async function () {
      modal(""); S.busy = t("signing"); updateSubmit();
      try {
        S.chainId = await S.provider.request({ method: "eth_chainId" });
        if (!S.agent || !S.agentOk) {
          var w = E.Wallet.createRandom();
          await HL.approveAgent(S.provider, S.user, S.chainId, w.address);
          try { localStorage.setItem(agentKey(), w.privateKey); } catch (e) {}
          S.agent = new E.Wallet(w.privateKey); S.agentOk = true;
        }
        if (HL.CFG.builder && S.builderActive && !S.builderOk) { await HL.approveBuilderFee(S.provider, S.user, S.chainId); S.builderOk = true; }
        toast(t("done"));
      } catch (e) { toast(t("err") + ": " + niceErr(e), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  function niceErr(e) { var m = (e && (e.shortMessage || e.message)) || String(e); if (/user rejected|denied|4001/i.test(m)) return "cancelado"; return m.slice(0, 220); }

  /* ---------- enviar orden ---------- */
  async function submit() {
    if (S.busy) return;
    if (!S.user) return pickWallet();
    if (S.acct && equity() <= 0 && !(S.acct.assetPositions || []).length) return openDeposit(t("depositInfo"));
    if (!S.agent || !S.agentOk || !S.builderOk) return enableTrading();
    var m = cur(), usd = num($("hpAmt").value), isBuy = S.side === "long", reduce = $("hpReduce").checked;
    var px = S.type === "market" ? HL.marketPx(m.mid || m.mark, isBuy, m.szDecimals) : orderPx();
    if (!(px > 0)) return toast(t("priceUsd") + "?", true);
    var refPx = S.type === "market" ? (m.mid || m.mark) : px, sz = HL.roundSz(usd / refPx, m.szDecimals);
    if (!(sz > 0) || sz * refPx < 10) return toast(t("min10"), true);
    S.busy = t("working"); updateSubmit();
    try {
      if (!reduce) await HL.updateLeverage(S.agent, m.asset, S.cross, S.lev);
      var r = await HL.placeOrders(S.agent, [{ asset: m.asset, isBuy: isBuy, px: px, sz: sz, reduceOnly: reduce, tif: S.type === "market" ? "Ioc" : "Gtc", szDecimals: m.szDecimals }], S.builderActive);
      var st = r.response && r.response.data && r.response.data.statuses && r.response.data.statuses[0];
      if (st && st.filled) toast(t("filled") + ": " + st.filled.totalSz + " " + m.coin + " @ " + fmtPx(st.filled.avgPx));
      else if (st && st.resting) toast(t("resting") + " #" + st.resting.oid);
      else toast(t("sent"));
      $("hpAmt").value = ""; S.pct = 0; setPct(0);
    } catch (e) {
      var msg = niceErr(e);
      if (/does not exist|not approved|Builder fee has not been approved/i.test(msg)) { S.agentOk = /does not exist/i.test(msg) ? false : S.agentOk; if (/Builder/i.test(msg)) S.builderOk = false; }
      toast(t("err") + ": " + msg, true);
    }
    S.busy = false; updateSubmit(); refreshAcct();
  }
  /* ---------- depositar y retirar dentro del DEX ----------
     Deposito: USDC nativo de Arbitrum enviado al puente oficial de Hyperliquid (Bridge2); se acredita a la misma
     direccion en ~1 minuto. Minimo 5 USDC (menos se pierde), por eso se bloquea en la pantalla.
     Retiro: accion firmada por la wallet (withdraw3); llega a la misma wallet en Arbitrum, comision de red 1 USDC. */
  var ARB = "0xa4b1", USDC_ARB = "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", BRIDGE = "0x2Df1c51E09aECF9cacB7bc98cB1742757f163dF7";
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  async function toArbitrum() {
    var c = String(await S.provider.request({ method: "eth_chainId" })).toLowerCase();
    if (c === ARB) { S.chainId = ARB; return; }
    try { await S.provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId: ARB }] }); }
    catch (e) {
      if (e && (e.code === 4902 || /unrecognized|not been added|unknown chain/i.test(e.message || ""))) {
        await S.provider.request({ method: "wallet_addEthereumChain", params: [{ chainId: ARB, chainName: "Arbitrum One", nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
          rpcUrls: ["https://arb1.arbitrum.io/rpc"], blockExplorerUrls: ["https://arbiscan.io"] }] });
      } else throw e;
    }
    var c2 = String(await S.provider.request({ method: "eth_chainId" })).toLowerCase();
    if (c2 !== ARB) throw new Error("Arbitrum");
    S.chainId = ARB;
  }
  async function arbUsdc() {
    var r = await S.provider.request({ method: "eth_call", params: [{ to: USDC_ARB, data: "0x70a08231" + S.user.slice(2).toLowerCase().padStart(64, "0") }, "latest"] });
    return Number(BigInt(r && r !== "0x" ? r : "0x0")) / 1e6;
  }
  async function arbEth() { var r = await S.provider.request({ method: "eth_getBalance", params: [S.user, "latest"] }); return Number(BigInt(r || "0x0")) / 1e18; }
  function transferData(amount) {
    var units = BigInt(Math.floor(amount * 1e6 + 1e-6));
    return "0xa9059cbb" + BRIDGE.slice(2).toLowerCase().padStart(64, "0") + units.toString(16).padStart(64, "0");
  }
  async function openDeposit(note) {
    if (!S.user) return pickWallet();
    modal("<h3>" + t("depTitle") + "</h3>" + (note ? "<p>" + esc(note) + "</p>" : "") + '<p class="hp-mnote">' + t("depNet") + '</p><p id="hpDepState">' + t("switching") + "</p>");
    try {
      await toArbitrum();
      var bal = await arbUsdc(), eth = await arbEth().catch(function () { return 1; });
      if ($("hpModal").hidden) return;
      $("hpModalBody").innerHTML = "<h3>" + t("depTitle") + "</h3>" + (note ? "<p>" + esc(note) + "</p>" : "") + '<p class="hp-mnote">' + t("depNet") + "</p>" +
        '<div class="hp-mrow"><span>' + t("yourBal") + "</span><b>" + bal.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " USDC</b></div>" +
        '<label class="hp-field"><span>' + t("amountUsdc") + '</span><input id="hpDepAmt" inputmode="decimal" autocomplete="off" placeholder="5.00"><i>USDC</i></label>' +
        '<div class="hp-mbtns"><button type="button" class="hp-ghost" id="hpDepMax">' + t("max") + '</button><button type="button" class="hp-submit" id="hpDepGo">' + t("depGo") + "</button></div>" +
        (eth < 0.000005 ? '<p class="hp-mwarn">' + t("needGas") + "</p>" : "") +
        (bal < 5 ? '<p class="hp-mnote">' + t("noArbUsdc") + ' <a href="https://getsectora.app" target="_blank" rel="noopener">getsectora.app</a></p>' : "");
      $("hpDepMax").onclick = function () { $("hpDepAmt").value = (Math.floor(bal * 100) / 100).toFixed(2); };
      $("hpDepGo").onclick = async function () {
        var a = num($("hpDepAmt").value);
        if (!(a >= 5)) return toast(t("min5"), true);
        if (a > bal + 1e-9) return toast(t("yourBal") + ": " + bal.toFixed(2) + " USDC", true);
        var go = $("hpDepGo"); go.disabled = true; go.textContent = t("signing");
        try {
          await toArbitrum();
          var hash = await S.provider.request({ method: "eth_sendTransaction", params: [{ from: S.user, to: USDC_ARB, data: transferData(a) }] });
          go.textContent = t("waitTx");
          var rc = null;
          for (var i = 0; i < 80 && !rc; i++) { await sleep(3000); rc = await S.provider.request({ method: "eth_getTransactionReceipt", params: [hash] }).catch(function () { return null; }); }
          if (rc && rc.status && rc.status !== "0x1") throw new Error("tx " + hash);
          modal(""); toast(t("depSent"));
          for (var k = 0; k < 24; k++) { await sleep(5000); await refreshAcct(); if (equity() > 0) break; }
        } catch (e) { toast(t("err") + ": " + niceErr(e), true); go.disabled = false; go.textContent = t("depGo"); }
      };
    } catch (e) { modal(""); toast(t("err") + ": " + niceErr(e), true); }
  }
  function openWithdraw() {
    if (!S.user) return pickWallet();
    var av = S.acct ? num(S.acct.withdrawable) : 0;
    modal("<h3>" + t("wdTitle") + '</h3><p class="hp-mnote">' + t("wdInfo") + "</p>" +
      '<div class="hp-mrow"><span>' + t("avail") + "</span><b>" + fmtUsd(av) + "</b></div>" +
      '<label class="hp-field"><span>' + t("amountUsdc") + '</span><input id="hpWdAmt" inputmode="decimal" autocomplete="off" placeholder="0.00"><i>USDC</i></label>' +
      '<div class="hp-mbtns"><button type="button" class="hp-ghost" id="hpWdMax">' + t("max") + '</button><button type="button" class="hp-submit" id="hpWdGo">' + t("wdGo") + "</button></div>");
    $("hpWdMax").onclick = function () { $("hpWdAmt").value = (Math.floor(av * 100) / 100).toFixed(2); };
    $("hpWdGo").onclick = async function () {
      var a = Math.floor(num($("hpWdAmt").value) * 100) / 100;
      if (!(a > 1) || a > av + 1e-9) return toast(t("wdMin"), true);
      var go = $("hpWdGo"); go.disabled = true; go.textContent = t("signing");
      try {
        S.chainId = await S.provider.request({ method: "eth_chainId" });
        await HL.withdraw(S.provider, S.user, S.chainId, a);
        modal(""); toast(t("wdSent")); refreshAcct();
      } catch (e) { toast(t("err") + ": " + niceErr(e), true); go.disabled = false; go.textContent = t("wdGo"); }
    };
  }

  /* ---------- posiciones, ordenes y activos ---------- */
  var tableTab = "pos";
  $("hpTabs").addEventListener("click", function (e) { var b = e.target.closest("[data-tt]"); if (!b) return; tableTab = b.dataset.tt; renderTable(); });
  function renderTable() {
    var pos = S.acct ? (S.acct.assetPositions || []).map(function (p) { return p.position; }) : [];
    $("hpTabs").innerHTML = [["pos", t("positions") + " (" + pos.length + ")"], ["ord", t("orders") + " (" + S.orders.length + ")"], ["assets", t("assets")]].map(function (x) {
      return '<button type="button" data-tt="' + x[0] + '" class="' + (tableTab === x[0] ? "is-on" : "") + '">' + x[1] + "</button>"; }).join("");
    var el = $("hpTable");
    if (tableTab === "pos") {
      if (!pos.length) { el.innerHTML = '<p class="hx-empty">' + t("noPos") + "</p>"; return; }
      el.innerHTML = pos.map(function (p) {
        var szi = num(p.szi), m = S.byCoin[p.coin] || {}, up = num(p.unrealizedPnl), roe = num(p.returnOnEquity) * 100, L = szi > 0;
        return '<div class="hx-pos"><div class="hx-pos-h"><span class="hx-badge ' + (L ? "long" : "short") + '">' + (L ? t("long") : t("short")) + "</span><b>" + esc(p.coin) + '/USDC</b><em>' + (p.leverage && p.leverage.type === "isolated" ? t("isolated") : t("cross")) + " " + (p.leverage ? p.leverage.value + "x" : "") + "</em>" +
          '<button type="button" data-close="' + esc(p.coin) + '">' + t("close") + "</button></div>" +
          '<div class="hx-pos-pnl"><span>' + t("pnl") + '</span><b class="' + (up >= 0 ? "up" : "dn") + '">' + (up >= 0 ? "+" : "") + fmtUsd(up) + " USDC</b><b class=\"" + (up >= 0 ? "up" : "dn") + '">' + fmtPct(roe, 2) + "</b></div>" +
          '<div class="hx-pos-g"><div><span>' + t("size") + "</span><b>" + fmtSz(Math.abs(szi)) + " " + esc(p.coin) + "</b></div><div><span>" + t("value") + "</span><b>" + fmtUsd(p.positionValue) + "</b></div><div><span>" + t("margin") + "</span><b>" + fmtUsd(p.marginUsed) + "</b></div>" +
          "<div><span>" + t("entry") + "</span><b>" + fmtPx(p.entryPx) + "</b></div><div><span>" + t("markPx") + "</span><b>" + fmtPx(m.mark) + "</b></div><div><span>" + t("liq") + '</span><b class="dn">' + fmtPx(p.liquidationPx) + "</b></div></div></div>";
      }).join("");
    } else if (tableTab === "ord") {
      if (!S.orders.length) { el.innerHTML = '<p class="hx-empty">' + t("noOrd") + "</p>"; return; }
      el.innerHTML = S.orders.map(function (o) {
        var B = o.side === "B";
        return '<div class="hx-ord"><div><span class="hx-badge ' + (B ? "long" : "short") + '">' + (B ? t("long") : t("short")) + "</span><b>" + esc(o.coin) + "/USDC</b><em>" + t("limit") + "</em></div>" +
          "<div><span>" + t("price") + "</span><b>" + fmtPx(o.limitPx) + "</b></div><div><span>" + t("size") + "</span><b>" + o.sz + "</b></div>" +
          '<button type="button" data-cancel="' + o.oid + '" data-ccoin="' + esc(o.coin) + '">' + t("cancel") + "</button></div>";
      }).join("");
    } else {
      if (!S.user) { el.innerHTML = '<p class="hx-empty"><button type="button" class="hx-submit hx-white hx-inline" data-connect="1">' + t("connect") + "</button></p>"; return; }
      var a = S.acct, ms = a ? a.marginSummary : null;
      el.innerHTML = '<div class="hx-assets"><div><span>' + t("equity") + "</span><b>" + (ms ? fmtUsd(ms.accountValue) : "—") + " USDC</b></div>" +
        "<div><span>" + t("avail") + "</span><b>" + (a ? fmtUsd(a.withdrawable) : "—") + " USDC</b></div>" +
        "<div><span>" + t("used") + "</span><b>" + (ms ? fmtUsd(ms.totalMarginUsed) : "—") + " USDC</b></div></div>" +
        '<div class="hx-assets-btns"><button type="button" class="hx-submit hx-white" data-acct="dep">' + t("depositBtn") + '</button><button type="button" class="hx-submit hx-dark" data-acct="wd">' + t("withdrawBtn") + "</button></div>";
    }
  }
  $("hpTable").addEventListener("click", async function (e) {
    var b = e.target.closest("button"); if (!b || S.busy) return;
    if (b.dataset.connect) return pickWallet();
    if (b.dataset.acct) return b.dataset.acct === "dep" ? openDeposit() : openWithdraw();
    if (!S.agent || !S.agentOk) return enableTrading();
    try {
      if (b.dataset.close) {
        var coin = b.dataset.close, m = S.byCoin[coin], p = (S.acct.assetPositions || []).map(function (x) { return x.position; }).filter(function (x) { return x.coin === coin; })[0];
        if (!m || !p) return; var szi = num(p.szi), isBuy = szi < 0;
        S.busy = t("closing"); updateSubmit();
        await HL.placeOrders(S.agent, [{ asset: m.asset, isBuy: isBuy, px: HL.marketPx(m.mid || m.mark, isBuy, m.szDecimals), sz: Math.abs(szi), reduceOnly: true, tif: "Ioc", szDecimals: m.szDecimals }], S.builderActive);
        toast(t("close") + " " + coin + " ✓");
      } else if (b.dataset.cancel) {
        var mm = S.byCoin[b.dataset.ccoin]; if (!mm) return;
        await HL.cancel(S.agent, mm.asset, +b.dataset.cancel); toast(t("cancel") + " ✓");
      }
    } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
    S.busy = false; updateSubmit(); refreshAcct();
  });

  /* ---------- textos fijos, idioma y bucles ---------- */
  function paintStatic() {
    $("hpSearch").placeholder = t("search"); $("hpRisk").innerHTML = esc(t("risk")) + " <span>" + esc(t("venue")) + "</span>";
    var bn = document.querySelector(".dx-banner [data-i18n='dex.banner'], .dx-banner .hp-banner"); if (bn) { bn.removeAttribute("data-i18n"); bn.className = "hp-banner"; bn.textContent = t("banner"); }
    renderHead(); renderBook(); renderForm(true); renderTable(); paintConnect();
  }
  new MutationObserver(paintStatic).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  function visible() { return !panel.hidden && document.visibilityState === "visible"; }
  setInterval(function () { if (document.visibilityState === "visible") loadMarkets().catch(function () {}); }, 6000);
  setInterval(function () { if (visible()) { loadBook(); drawChart(); } }, 2000);
  setInterval(function () { if (visible()) loadCandles(); }, 15000);
  setInterval(function () { if (visible()) load24h(); }, 120000);
  setInterval(function () { if (S.user && document.visibilityState === "visible") refreshAcct(); }, 5000);
  document.querySelectorAll('#dexTabs [data-tab="perps"]').forEach(function (b) { b.addEventListener("click", function () { setTimeout(function () { drawChart(); loadBook(); }, 30); }); });
  if (location.hash === "#perps") { var pb = document.querySelector('#dexTabs [data-tab="perps"]'); if (pb) setTimeout(function () { pb.click(); }, 50); }

  async function checkBuilder() {
    if (!HL.CFG.builder) { S.builderActive = false; return; }
    try { var r = await HL.info({ type: "clearinghouseState", user: HL.CFG.builder.toLowerCase() });
      var was = S.builderActive; S.builderActive = num(r.marginSummary.accountValue) >= 100;
      if (was !== S.builderActive) { calc(); if (S.user) refreshAcct(); } } catch (e) {}
  }
  checkBuilder(); setInterval(checkBuilder, 60000);

  paintStatic();
  loadMarkets().then(function () { loadCandles(); loadBook(); load24h(); }).catch(function () {});
  try {
    if (localStorage.getItem("sx:hl:last") && window.ethereum) window.ethereum.request({ method: "eth_accounts" }).then(function (a) { if (a && a[0]) connect(window.ethereum); });
  } catch (e) {}
})();
