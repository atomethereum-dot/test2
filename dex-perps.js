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
      posSize: "Position size", margin: "Margin required", liq: "Est. liquidation price", fees: "Fees", feeTxt: "Execution 0.045% + Sectora 0.05%",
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
      depTitle: "Deposit USDC", depNet: "Network: Arbitrum · native USDC only · minimum 5 USDC · arrives in about 1 minute", yourBal: "Your USDC on Arbitrum", amountUsdc: "Amount (USDC)", max: "Max", depGo: "Deposit", switching: "Switching your wallet to Arbitrum…", needGas: "You need a little ETH on Arbitrum to pay the network fee.", noArbUsdc: "No USDC on Arbitrum? Move it from any network with the Sectora wallet:", depSent: "Deposit sent. Your balance updates in about 1 minute.", min5: "Minimum deposit is 5 USDC.", waitTx: "Waiting for confirmation…", wdTitle: "Withdraw USDC", wdInfo: "Sent to this same wallet on Arbitrum within a few minutes. Network fee: 1 USDC.", wdGo: "Withdraw", wdSent: "Withdrawal sent. It arrives in your wallet on Arbitrum within a few minutes.", wdMin: "Enter more than 1 USDC and no more than your available balance.", venue: "Liquidity & execution: on-chain order book", tradeFee: "Trading fee" },
    es: { banner: "Perpetuos en vivo · Sin custodia: operas desde tu propia wallet · Operar con apalancamiento tiene alto riesgo de pérdida",
      markets: "Mercados", search: "Buscar mercado", mark: "Marca", oracle: "Oráculo", chg: "Cambio 24h", vol: "Volumen 24h", funding: "Funding / 1h", oi: "Interés abierto",
      book: "Libro de órdenes", price: "Precio", size: "Tamaño", total: "Total", long: "Long", short: "Short", market: "Mercado", limit: "Límite",
      cross: "Cruzado", isolated: "Aislado", leverage: "Apalancamiento", amount: "Tamaño (USD)", limitPx: "Precio límite", reduce: "Solo reducir",
      posSize: "Tamaño de la posición", margin: "Margen necesario", liq: "Precio de liquidación aprox.", fees: "Comisiones", feeTxt: "Ejecución 0,045 % + Sectora 0,05 %",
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
      depTitle: "Depositar USDC", depNet: "Red: Arbitrum · solo USDC nativo · mínimo 5 USDC · llega en ~1 minuto", yourBal: "Tus USDC en Arbitrum", amountUsdc: "Monto (USDC)", max: "Máx.", depGo: "Depositar", switching: "Cambiando tu wallet a Arbitrum…", needGas: "Necesitas un poco de ETH en Arbitrum para pagar la comisión de red.", noArbUsdc: "¿No tienes USDC en Arbitrum? Pásalos desde cualquier red con la wallet de Sectora:", depSent: "Depósito enviado. Tu saldo se actualiza en ~1 minuto.", min5: "El depósito mínimo es de 5 USDC.", waitTx: "Esperando confirmación…", wdTitle: "Retirar USDC", wdInfo: "Llega a esta misma wallet en Arbitrum en pocos minutos. Comisión de red: 1 USDC.", wdGo: "Retirar", wdSent: "Retiro enviado. Llega a tu wallet en Arbitrum en pocos minutos.", wdMin: "Pon más de 1 USDC y no más que tu saldo disponible.", venue: "Liquidez y ejecución: libro de órdenes on-chain", tradeFee: "Comisión de trading" },
    pt: { banner: "Perpétuos ao vivo · Sem custódia: você opera da sua própria carteira · Operar com alavancagem tem alto risco de perda",
      markets: "Mercados", search: "Buscar mercado", mark: "Marca", oracle: "Oráculo", chg: "Variação 24h", vol: "Volume 24h", funding: "Funding / 1h", oi: "Interesse aberto",
      book: "Livro de ofertas", price: "Preço", size: "Tamanho", total: "Total", long: "Long", short: "Short", market: "Mercado", limit: "Limite",
      cross: "Cruzada", isolated: "Isolada", leverage: "Alavancagem", amount: "Tamanho (USD)", limitPx: "Preço limite", reduce: "Só reduzir",
      posSize: "Tamanho da posição", margin: "Margem necessária", liq: "Preço de liquidação aprox.", fees: "Taxas", feeTxt: "Execução 0,045 % + Sectora 0,05 %",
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
      depTitle: "Depositar USDC", depNet: "Rede: Arbitrum · só USDC nativo · mínimo 5 USDC · chega em ~1 minuto", yourBal: "Seus USDC na Arbitrum", amountUsdc: "Valor (USDC)", max: "Máx.", depGo: "Depositar", switching: "Mudando sua carteira para Arbitrum…", needGas: "Você precisa de um pouco de ETH na Arbitrum para a taxa de rede.", noArbUsdc: "Sem USDC na Arbitrum? Traga de qualquer rede com a carteira Sectora:", depSent: "Depósito enviado. Seu saldo atualiza em ~1 minuto.", min5: "O depósito mínimo é 5 USDC.", waitTx: "Aguardando confirmação…", wdTitle: "Sacar USDC", wdInfo: "Chega nesta mesma carteira na Arbitrum em poucos minutos. Taxa de rede: 1 USDC.", wdGo: "Sacar", wdSent: "Saque enviado. Chega na sua carteira na Arbitrum em poucos minutos.", wdMin: "Informe mais de 1 USDC e no máximo seu saldo disponível.", venue: "Liquidez e execução: livro de ofertas on-chain", tradeFee: "Taxa de trading" },
    zh: { banner: "永续合约已上线 · 非托管：用你自己的钱包交易 · 杠杆交易有很高的亏损风险",
      markets: "市场", search: "搜索市场", mark: "标记价", oracle: "预言机价", chg: "24小时涨跌", vol: "24小时成交额", funding: "资金费率 / 1小时", oi: "未平仓量",
      book: "订单簿", price: "价格", size: "数量", total: "累计", long: "做多", short: "做空", market: "市价", limit: "限价",
      cross: "全仓", isolated: "逐仓", leverage: "杠杆", amount: "仓位 (USD)", limitPx: "限价", reduce: "只减仓",
      posSize: "仓位大小", margin: "所需保证金", liq: "预估强平价", fees: "手续费", feeTxt: "执行 0.045% + Sectora 0.05%",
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
      depTitle: "充值 USDC", depNet: "网络：Arbitrum · 仅限原生 USDC · 最少 5 USDC · 约 1 分钟到账", yourBal: "你在 Arbitrum 的 USDC", amountUsdc: "金额 (USDC)", max: "最大", depGo: "充值", switching: "正在把钱包切换到 Arbitrum…", needGas: "你需要少量 Arbitrum 上的 ETH 支付网络费。", noArbUsdc: "Arbitrum 上没有 USDC？用 Sectora 钱包从任意网络转入：", depSent: "充值已发送，余额约 1 分钟后更新。", min5: "最低充值 5 USDC。", waitTx: "等待确认…", wdTitle: "提现 USDC", wdInfo: "几分钟内到账至同一钱包（Arbitrum）。网络费：1 USDC。", wdGo: "提现", wdSent: "提现已发送，几分钟内到账（Arbitrum）。", wdMin: "请输入大于 1 USDC 且不超过可用余额的金额。", venue: "流动性与执行：链上订单簿", tradeFee: "交易手续费" }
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

  /* textos del diseno de exchange (nivel tier 1) */
  var MORE2 = {
    en: { orderBook: "Order book", trades: "Trades", time: "Time", buyLong: "Buy / Long", sellShort: "Sell / Short", postOnly: "Post only", history: "Trade history",
      noHist: "No trades yet.", fee: "Fee", closedPnl: "Realized PnL", favorites: "Favorites", all: "All", lastPx: "Last price", symbol: "Symbol",
      fundingCd: "Funding / Countdown", index: "Index", chart: "Chart", unrealized: "Unrealized PnL", typeCol: "Type", reduceCol: "Reduce only",
      yes: "Yes", no: "No", mktClose: "Market", connectToTrade: "Connect your wallet to see your positions.", sizeLbl: "Size", priceLbl: "Price",
      noMarkets: "No markets found.", noFav: "Tap the star of any market to add it here.", perpetual: "Perpetual", liqShort: "Liq. price", costShort: "Cost", maxShort: "Max",
      feesLbl: "Fees", acctTitle: "Account", startTrading: "Deposit USDC from Arbitrum and start trading in about a minute.", depth: "Depth" },
    es: { orderBook: "Libro de órdenes", trades: "Operaciones", time: "Hora", buyLong: "Comprar / Long", sellShort: "Vender / Short", postOnly: "Solo maker", history: "Historial",
      noHist: "Aún no hay operaciones.", fee: "Comisión", closedPnl: "PnL realizado", favorites: "Favoritos", all: "Todos", lastPx: "Último precio", symbol: "Símbolo",
      fundingCd: "Funding / Cuenta atrás", index: "Índice", chart: "Gráfico", unrealized: "PnL no realizado", typeCol: "Tipo", reduceCol: "Solo reducir",
      yes: "Sí", no: "No", mktClose: "Mercado", connectToTrade: "Conecta tu wallet para ver tus posiciones.", sizeLbl: "Tamaño", priceLbl: "Precio",
      noMarkets: "No hay mercados.", noFav: "Toca la estrella de un mercado para añadirlo aquí.", perpetual: "Perpetuo", liqShort: "Precio liq.", costShort: "Coste", maxShort: "Máx.",
      feesLbl: "Comisiones", acctTitle: "Cuenta", startTrading: "Deposita USDC desde Arbitrum y empieza a operar en un minuto.", depth: "Profundidad" },
    pt: { orderBook: "Livro de ofertas", trades: "Negócios", time: "Hora", buyLong: "Comprar / Long", sellShort: "Vender / Short", postOnly: "Só maker", history: "Histórico",
      noHist: "Ainda sem negócios.", fee: "Taxa", closedPnl: "PnL realizado", favorites: "Favoritos", all: "Todos", lastPx: "Último preço", symbol: "Símbolo",
      fundingCd: "Funding / Contagem", index: "Índice", chart: "Gráfico", unrealized: "PnL não realizado", typeCol: "Tipo", reduceCol: "Só reduzir",
      yes: "Sim", no: "Não", mktClose: "Mercado", connectToTrade: "Conecte sua carteira para ver suas posições.", sizeLbl: "Tamanho", priceLbl: "Preço",
      noMarkets: "Nenhum mercado.", noFav: "Toque na estrela de um mercado para adicioná-lo aqui.", perpetual: "Perpétuo", liqShort: "Preço liq.", costShort: "Custo", maxShort: "Máx.",
      feesLbl: "Taxas", acctTitle: "Conta", startTrading: "Deposite USDC da Arbitrum e comece a operar em um minuto.", depth: "Profundidade" },
    zh: { orderBook: "订单簿", trades: "最新成交", time: "时间", buyLong: "买入 / 做多", sellShort: "卖出 / 做空", postOnly: "只做Maker", history: "成交历史",
      noHist: "暂无成交。", fee: "手续费", closedPnl: "已实现盈亏", favorites: "自选", all: "全部", lastPx: "最新价", symbol: "交易对",
      fundingCd: "资金费率 / 倒计时", index: "指数价", chart: "图表", unrealized: "未实现盈亏", typeCol: "类型", reduceCol: "只减仓",
      yes: "是", no: "否", mktClose: "市价", connectToTrade: "连接钱包查看持仓。", sizeLbl: "数量", priceLbl: "价格",
      noMarkets: "没有找到市场。", noFav: "点击市场的星标即可加入自选。", perpetual: "永续", liqShort: "强平价", costShort: "成本", maxShort: "最大",
      feesLbl: "手续费", acctTitle: "账户", startTrading: "从 Arbitrum 充值 USDC，约一分钟即可开始交易。", depth: "深度" }
  };
  Object.keys(MORE2).forEach(function (l) { Object.assign(TXT[l], MORE2[l]); });
  /* los demas idiomas del selector (dex-perps-i18n.js, se carga antes) */
  var XTXT = window.SX_PERPS_TXT || {};
  Object.keys(XTXT).forEach(function (l) { TXT[l] = Object.assign({}, TXT[l] || {}, XTXT[l]); });
  /* TP/SL, cierre parcial o limite y cancelar todas (14 idiomas) */
  var TPX = {en:{tpsl:"TP/SL",tpPx:"TP price",slPx:"SL price",tpslTitle:"Take profit / Stop loss",tpslNote:"Executes at market when the trigger price is reached.",closeTitle:"Close position",cancelAll:"Cancel all",tpMkt:"Take profit",slMkt:"Stop loss",trigger:"Trigger",estPnl:"Est. PnL",badTpsl:"Check TP/SL: on a long, TP above and SL below the price; on a short, the reverse.",tpslOk:"TP/SL placed",remove:"Remove",confirm:"Confirm",whole:"Entire position"},es:{tpsl:"TP/SL",tpPx:"Precio TP",slPx:"Precio SL",tpslTitle:"Take profit / Stop loss",tpslNote:"Se ejecuta a mercado al tocar el precio de activación.",closeTitle:"Cerrar posición",cancelAll:"Cancelar todas",tpMkt:"Take profit",slMkt:"Stop loss",trigger:"Activación",estPnl:"PnL estimado",badTpsl:"Revisa TP/SL: en long, TP arriba y SL abajo del precio; en short, al revés.",tpslOk:"TP/SL colocado",remove:"Quitar",confirm:"Confirmar",whole:"Toda la posición"},pt:{tpsl:"TP/SL",tpPx:"Preço TP",slPx:"Preço SL",tpslTitle:"Take profit / Stop loss",tpslNote:"Executa a mercado ao atingir o preço de ativação.",closeTitle:"Fechar posição",cancelAll:"Cancelar todas",tpMkt:"Take profit",slMkt:"Stop loss",trigger:"Ativação",estPnl:"PnL estimado",badTpsl:"Revise TP/SL: no long, TP acima e SL abaixo do preço; no short, o inverso.",tpslOk:"TP/SL colocado",remove:"Remover",confirm:"Confirmar",whole:"Posição inteira"},zh:{tpsl:"止盈/止损",tpPx:"止盈价",slPx:"止损价",tpslTitle:"止盈 / 止损",tpslNote:"触发价到达时以市价执行。",closeTitle:"平仓",cancelAll:"全部撤单",tpMkt:"止盈",slMkt:"止损",trigger:"触发价",estPnl:"预估盈亏",badTpsl:"请检查止盈/止损：做多时止盈高于价格、止损低于价格；做空相反。",tpslOk:"止盈/止损已设置",remove:"移除",confirm:"确认",whole:"全部仓位"},hi:{tpsl:"TP/SL",tpPx:"TP कीमत",slPx:"SL कीमत",tpslTitle:"टेक प्रॉफिट / स्टॉप लॉस",tpslNote:"ट्रिगर कीमत पहुँचने पर मार्केट पर निष्पादित होता है।",closeTitle:"पोज़िशन बंद करें",cancelAll:"सभी रद्द करें",tpMkt:"टेक प्रॉफिट",slMkt:"स्टॉप लॉस",trigger:"ट्रिगर",estPnl:"अनुमानित PnL",badTpsl:"TP/SL जाँचें: लॉन्ग में TP कीमत से ऊपर और SL नीचे; शॉर्ट में उल्टा।",tpslOk:"TP/SL लगाया गया",remove:"हटाएँ",confirm:"पुष्टि करें",whole:"पूरी पोज़िशन"},ar:{tpsl:"TP/SL",tpPx:"سعر جني الربح",slPx:"سعر وقف الخسارة",tpslTitle:"جني الربح / وقف الخسارة",tpslNote:"يُنفَّذ بسعر السوق عند بلوغ سعر التفعيل.",closeTitle:"إغلاق المركز",cancelAll:"إلغاء الكل",tpMkt:"جني الربح",slMkt:"وقف الخسارة",trigger:"التفعيل",estPnl:"الربح/الخسارة المتوقع",badTpsl:"تحقق من TP/SL: في الشراء يكون جني الربح أعلى من السعر ووقف الخسارة أدنى منه، وفي البيع العكس.",tpslOk:"تم وضع TP/SL",remove:"إزالة",confirm:"تأكيد",whole:"المركز بالكامل"},fr:{tpsl:"TP/SL",tpPx:"Prix TP",slPx:"Prix SL",tpslTitle:"Take profit / Stop loss",tpslNote:"S'exécute au marché quand le prix de déclenchement est atteint.",closeTitle:"Fermer la position",cancelAll:"Tout annuler",tpMkt:"Take profit",slMkt:"Stop loss",trigger:"Déclenchement",estPnl:"PnL estimé",badTpsl:"Vérifiez TP/SL : en long, TP au-dessus et SL en dessous du prix ; en short, l'inverse.",tpslOk:"TP/SL placé",remove:"Retirer",confirm:"Confirmer",whole:"Position entière"},ru:{tpsl:"TP/SL",tpPx:"Цена TP",slPx:"Цена SL",tpslTitle:"Тейк-профит / Стоп-лосс",tpslNote:"Исполняется по рынку при достижении цены срабатывания.",closeTitle:"Закрыть позицию",cancelAll:"Отменить все",tpMkt:"Тейк-профит",slMkt:"Стоп-лосс",trigger:"Срабатывание",estPnl:"Оценка PnL",badTpsl:"Проверьте TP/SL: в лонге TP выше цены, а SL ниже; в шорте наоборот.",tpslOk:"TP/SL установлен",remove:"Убрать",confirm:"Подтвердить",whole:"Вся позиция"},de:{tpsl:"TP/SL",tpPx:"TP-Preis",slPx:"SL-Preis",tpslTitle:"Take-Profit / Stop-Loss",tpslNote:"Wird bei Erreichen des Auslösepreises zum Marktpreis ausgeführt.",closeTitle:"Position schließen",cancelAll:"Alle stornieren",tpMkt:"Take-Profit",slMkt:"Stop-Loss",trigger:"Auslöser",estPnl:"Gesch. PnL",badTpsl:"TP/SL prüfen: bei Long TP über und SL unter dem Preis, bei Short umgekehrt.",tpslOk:"TP/SL gesetzt",remove:"Entfernen",confirm:"Bestätigen",whole:"Gesamte Position"},ja:{tpsl:"TP/SL",tpPx:"利確価格",slPx:"損切り価格",tpslTitle:"利確 / 損切り",tpslNote:"トリガー価格に達すると成行で執行されます。",closeTitle:"ポジションを決済",cancelAll:"すべてキャンセル",tpMkt:"利確",slMkt:"損切り",trigger:"トリガー",estPnl:"推定損益",badTpsl:"TP/SLを確認してください：ロングは利確が価格より上、損切りが下。ショートは逆です。",tpslOk:"TP/SLを設定しました",remove:"削除",confirm:"確認",whole:"全ポジション"},ko:{tpsl:"TP/SL",tpPx:"익절가",slPx:"손절가",tpslTitle:"익절 / 손절",tpslNote:"트리거 가격에 도달하면 시장가로 체결됩니다.",closeTitle:"포지션 종료",cancelAll:"모두 취소",tpMkt:"익절",slMkt:"손절",trigger:"트리거",estPnl:"예상 손익",badTpsl:"TP/SL을 확인하세요: 롱은 익절가가 가격보다 위, 손절가가 아래이며 숏은 반대입니다.",tpslOk:"TP/SL 설정 완료",remove:"제거",confirm:"확인",whole:"전체 포지션"},it:{tpsl:"TP/SL",tpPx:"Prezzo TP",slPx:"Prezzo SL",tpslTitle:"Take profit / Stop loss",tpslNote:"Si esegue a mercato al raggiungimento del prezzo di attivazione.",closeTitle:"Chiudi posizione",cancelAll:"Annulla tutti",tpMkt:"Take profit",slMkt:"Stop loss",trigger:"Attivazione",estPnl:"PnL stimato",badTpsl:"Controlla TP/SL: in long, TP sopra e SL sotto il prezzo; in short, il contrario.",tpslOk:"TP/SL impostato",remove:"Rimuovi",confirm:"Conferma",whole:"Intera posizione"},tr:{tpsl:"TP/SL",tpPx:"TP fiyatı",slPx:"SL fiyatı",tpslTitle:"Kâr al / Zarar durdur",tpslNote:"Tetik fiyatına ulaşıldığında piyasa fiyatından gerçekleşir.",closeTitle:"Pozisyonu kapat",cancelAll:"Tümünü iptal et",tpMkt:"Kâr al",slMkt:"Zarar durdur",trigger:"Tetik",estPnl:"Tahmini PnL",badTpsl:"TP/SL'yi kontrol edin: long'da TP fiyatın üstünde, SL altında; short'ta tersi.",tpslOk:"TP/SL ayarlandı",remove:"Kaldır",confirm:"Onayla",whole:"Tüm pozisyon"},vi:{tpsl:"TP/SL",tpPx:"Giá TP",slPx:"Giá SL",tpslTitle:"Chốt lời / Cắt lỗ",tpslNote:"Khớp theo giá thị trường khi chạm giá kích hoạt.",closeTitle:"Đóng vị thế",cancelAll:"Hủy tất cả",tpMkt:"Chốt lời",slMkt:"Cắt lỗ",trigger:"Kích hoạt",estPnl:"PnL ước tính",badTpsl:"Kiểm tra TP/SL: với long, TP trên giá và SL dưới giá; với short thì ngược lại.",tpslOk:"Đã đặt TP/SL",remove:"Gỡ",confirm:"Xác nhận",whole:"Toàn bộ vị thế"}};
  Object.keys(TPX).forEach(function (l) { TXT[l] = Object.assign({}, TXT[l] || {}, TPX[l]); });
  var PRX = {en:{stopMkt:"Stop Market",stopLim:"Stop Limit",scale:"Scale",pro:"Pro",trigPx:"Trigger price",limPx:"Limit price",startPx:"Start price",endPx:"End price",nOrders:"Orders",margin:"Margin",addM:"Add",remM:"Remove",amount:"Amount",fundHist:"Funding",payment:"Payment",rate:"Rate",placedN:"{n} orders placed",minEach:"Each order must be at least 10 USDC",stopOk:"Stop order placed",noFund:"No funding payments in the last 7 days."},es:{stopMkt:"Stop Market",stopLim:"Stop Límite",scale:"Escalonada",pro:"Pro",trigPx:"Precio de activación",limPx:"Precio límite",startPx:"Precio inicial",endPx:"Precio final",nOrders:"Órdenes",margin:"Margen",addM:"Añadir",remM:"Quitar",amount:"Cantidad",fundHist:"Funding",payment:"Pago",rate:"Tasa",placedN:"{n} órdenes colocadas",minEach:"Cada orden debe ser de al menos 10 USDC",stopOk:"Orden stop colocada",noFund:"Sin pagos de funding en los últimos 7 días."},pt:{stopMkt:"Stop Market",stopLim:"Stop Limit",scale:"Escalonada",pro:"Pro",trigPx:"Preço de ativação",limPx:"Preço limite",startPx:"Preço inicial",endPx:"Preço final",nOrders:"Ordens",margin:"Margem",addM:"Adicionar",remM:"Remover",amount:"Quantia",fundHist:"Funding",payment:"Pagamento",rate:"Taxa",placedN:"{n} ordens colocadas",minEach:"Cada ordem deve ter pelo menos 10 USDC",stopOk:"Ordem stop colocada",noFund:"Sem pagamentos de funding nos últimos 7 dias."},zh:{stopMkt:"止损市价",stopLim:"止损限价",scale:"分批下单",pro:"高级",trigPx:"触发价",limPx:"限价",startPx:"起始价",endPx:"结束价",nOrders:"订单数",margin:"保证金",addM:"增加",remM:"减少",amount:"金额",fundHist:"资金费",payment:"支付",rate:"费率",placedN:"已下 {n} 笔订单",minEach:"每笔订单至少 10 USDC",stopOk:"止损单已下",noFund:"近 7 天没有资金费记录。"},hi:{stopMkt:"स्टॉप मार्केट",stopLim:"स्टॉप लिमिट",scale:"स्केल",pro:"प्रो",trigPx:"ट्रिगर कीमत",limPx:"लिमिट कीमत",startPx:"शुरुआती कीमत",endPx:"अंतिम कीमत",nOrders:"ऑर्डर",margin:"मार्जिन",addM:"जोड़ें",remM:"हटाएँ",amount:"राशि",fundHist:"फंडिंग",payment:"भुगतान",rate:"दर",placedN:"{n} ऑर्डर लगाए गए",minEach:"हर ऑर्डर कम से कम 10 USDC का होना चाहिए",stopOk:"स्टॉप ऑर्डर लगाया गया",noFund:"पिछले 7 दिनों में कोई फंडिंग भुगतान नहीं।"},ar:{stopMkt:"إيقاف بسعر السوق",stopLim:"إيقاف محدد",scale:"أوامر متدرجة",pro:"متقدم",trigPx:"سعر التفعيل",limPx:"السعر المحدد",startPx:"سعر البداية",endPx:"سعر النهاية",nOrders:"الأوامر",margin:"الهامش",addM:"إضافة",remM:"سحب",amount:"المبلغ",fundHist:"التمويل",payment:"الدفعة",rate:"المعدل",placedN:"تم وضع {n} أوامر",minEach:"يجب ألا يقل كل أمر عن 10 USDC",stopOk:"تم وضع أمر الإيقاف",noFund:"لا توجد دفعات تمويل في آخر 7 أيام."},fr:{stopMkt:"Stop marché",stopLim:"Stop limite",scale:"Échelonné",pro:"Pro",trigPx:"Prix de déclenchement",limPx:"Prix limite",startPx:"Prix de départ",endPx:"Prix final",nOrders:"Ordres",margin:"Marge",addM:"Ajouter",remM:"Retirer",amount:"Montant",fundHist:"Funding",payment:"Paiement",rate:"Taux",placedN:"{n} ordres placés",minEach:"Chaque ordre doit faire au moins 10 USDC",stopOk:"Ordre stop placé",noFund:"Aucun paiement de funding ces 7 derniers jours."},ru:{stopMkt:"Стоп-рыночный",stopLim:"Стоп-лимит",scale:"Сетка",pro:"Про",trigPx:"Цена срабатывания",limPx:"Лимитная цена",startPx:"Начальная цена",endPx:"Конечная цена",nOrders:"Ордера",margin:"Маржа",addM:"Добавить",remM:"Вывести",amount:"Сумма",fundHist:"Фандинг",payment:"Платёж",rate:"Ставка",placedN:"Размещено ордеров: {n}",minEach:"Каждый ордер должен быть не меньше 10 USDC",stopOk:"Стоп-ордер размещён",noFund:"За последние 7 дней выплат фандинга нет."},de:{stopMkt:"Stop-Market",stopLim:"Stop-Limit",scale:"Gestaffelt",pro:"Pro",trigPx:"Auslösepreis",limPx:"Limitpreis",startPx:"Startpreis",endPx:"Endpreis",nOrders:"Orders",margin:"Margin",addM:"Hinzufügen",remM:"Entfernen",amount:"Betrag",fundHist:"Funding",payment:"Zahlung",rate:"Rate",placedN:"{n} Orders platziert",minEach:"Jede Order muss mindestens 10 USDC betragen",stopOk:"Stop-Order platziert",noFund:"Keine Funding-Zahlungen in den letzten 7 Tagen."},ja:{stopMkt:"ストップ成行",stopLim:"ストップ指値",scale:"分割注文",pro:"プロ",trigPx:"トリガー価格",limPx:"指値価格",startPx:"開始価格",endPx:"終了価格",nOrders:"注文数",margin:"証拠金",addM:"追加",remM:"削除",amount:"数量",fundHist:"ファンディング",payment:"支払い",rate:"レート",placedN:"{n}件の注文を発注しました",minEach:"各注文は10 USDC以上が必要です",stopOk:"ストップ注文を発注しました",noFund:"過去7日間のファンディング支払いはありません。"},ko:{stopMkt:"스탑 마켓",stopLim:"스탑 리밋",scale:"분할 주문",pro:"프로",trigPx:"트리거 가격",limPx:"지정가",startPx:"시작 가격",endPx:"종료 가격",nOrders:"주문 수",margin:"증거금",addM:"추가",remM:"제거",amount:"금액",fundHist:"펀딩",payment:"지급",rate:"비율",placedN:"{n}건 주문 완료",minEach:"각 주문은 최소 10 USDC여야 합니다",stopOk:"스탑 주문 완료",noFund:"최근 7일간 펀딩 지급 내역이 없습니다."},it:{stopMkt:"Stop a mercato",stopLim:"Stop limite",scale:"Scaglionato",pro:"Pro",trigPx:"Prezzo di attivazione",limPx:"Prezzo limite",startPx:"Prezzo iniziale",endPx:"Prezzo finale",nOrders:"Ordini",margin:"Margine",addM:"Aggiungi",remM:"Rimuovi",amount:"Importo",fundHist:"Funding",payment:"Pagamento",rate:"Tasso",placedN:"{n} ordini inseriti",minEach:"Ogni ordine deve essere di almeno 10 USDC",stopOk:"Ordine stop inserito",noFund:"Nessun pagamento di funding negli ultimi 7 giorni."},tr:{stopMkt:"Stop Market",stopLim:"Stop Limit",scale:"Kademeli",pro:"Pro",trigPx:"Tetik fiyatı",limPx:"Limit fiyatı",startPx:"Başlangıç fiyatı",endPx:"Bitiş fiyatı",nOrders:"Emir sayısı",margin:"Teminat",addM:"Ekle",remM:"Çıkar",amount:"Tutar",fundHist:"Fonlama",payment:"Ödeme",rate:"Oran",placedN:"{n} emir verildi",minEach:"Her emir en az 10 USDC olmalı",stopOk:"Stop emri verildi",noFund:"Son 7 günde fonlama ödemesi yok."},vi:{stopMkt:"Stop thị trường",stopLim:"Stop giới hạn",scale:"Chia lệnh",pro:"Pro",trigPx:"Giá kích hoạt",limPx:"Giá giới hạn",startPx:"Giá bắt đầu",endPx:"Giá kết thúc",nOrders:"Số lệnh",margin:"Ký quỹ",addM:"Thêm",remM:"Rút",amount:"Số tiền",fundHist:"Funding",payment:"Thanh toán",rate:"Tỷ lệ",placedN:"Đã đặt {n} lệnh",minEach:"Mỗi lệnh phải tối thiểu 10 USDC",stopOk:"Đã đặt lệnh stop",noFund:"Không có khoản funding nào trong 7 ngày qua."}};
  Object.keys(PRX).forEach(function (l) { Object.assign(TXT[l], PRX[l]); });
  var TWX = {en:{twap:"TWAP",minutes:"Minutes",runTime:"Running time",randomize:"Randomize",twapOk:"TWAP started",twapTab:"TWAP",executed:"Executed",avgPx:"Avg. price",ordHist:"Order history",status:"Status",stFilled:"Filled",stCanceled:"Canceled",stOpen:"Open",stTriggered:"Triggered",stRejected:"Rejected",modify:"Edit",modifyTitle:"Edit order",noTwap:"No TWAP orders yet.",noHistOrd:"No orders yet.",stFinished:"Finished",stActive:"Running",stTerminated:"Stopped"},es:{twap:"TWAP",minutes:"Minutos",runTime:"Duración",randomize:"Aleatorio",twapOk:"TWAP iniciado",twapTab:"TWAP",executed:"Ejecutado",avgPx:"Precio medio",ordHist:"Historial de órdenes",status:"Estado",stFilled:"Ejecutada",stCanceled:"Cancelada",stOpen:"Abierta",stTriggered:"Activada",stRejected:"Rechazada",modify:"Editar",modifyTitle:"Editar orden",noTwap:"Aún no hay órdenes TWAP.",noHistOrd:"Aún no hay órdenes.",stFinished:"Terminado",stActive:"En curso",stTerminated:"Detenido"},pt:{twap:"TWAP",minutes:"Minutos",runTime:"Duração",randomize:"Aleatório",twapOk:"TWAP iniciado",twapTab:"TWAP",executed:"Executado",avgPx:"Preço médio",ordHist:"Histórico de ordens",status:"Status",stFilled:"Executada",stCanceled:"Cancelada",stOpen:"Aberta",stTriggered:"Ativada",stRejected:"Rejeitada",modify:"Editar",modifyTitle:"Editar ordem",noTwap:"Ainda não há ordens TWAP.",noHistOrd:"Ainda não há ordens.",stFinished:"Concluído",stActive:"Em andamento",stTerminated:"Interrompido"},zh:{twap:"TWAP",minutes:"分钟",runTime:"执行时长",randomize:"随机化",twapOk:"TWAP 已启动",twapTab:"TWAP",executed:"已成交",avgPx:"均价",ordHist:"历史委托",status:"状态",stFilled:"已成交",stCanceled:"已撤销",stOpen:"未成交",stTriggered:"已触发",stRejected:"已拒绝",modify:"修改",modifyTitle:"修改订单",noTwap:"暂无 TWAP 订单。",noHistOrd:"暂无订单。",stFinished:"已完成",stActive:"进行中",stTerminated:"已停止"},hi:{twap:"TWAP",minutes:"मिनट",runTime:"अवधि",randomize:"रैंडम",twapOk:"TWAP शुरू हुआ",twapTab:"TWAP",executed:"निष्पादित",avgPx:"औसत कीमत",ordHist:"ऑर्डर इतिहास",status:"स्थिति",stFilled:"भरा गया",stCanceled:"रद्द",stOpen:"खुला",stTriggered:"ट्रिगर हुआ",stRejected:"अस्वीकृत",modify:"बदलें",modifyTitle:"ऑर्डर बदलें",noTwap:"अभी कोई TWAP ऑर्डर नहीं।",noHistOrd:"अभी कोई ऑर्डर नहीं।",stFinished:"पूरा",stActive:"चल रहा है",stTerminated:"रुका"},ar:{twap:"TWAP",minutes:"دقائق",runTime:"المدة",randomize:"عشوائي",twapOk:"بدأ أمر TWAP",twapTab:"TWAP",executed:"المنفَّذ",avgPx:"متوسط السعر",ordHist:"سجل الأوامر",status:"الحالة",stFilled:"منفَّذ",stCanceled:"ملغى",stOpen:"مفتوح",stTriggered:"مُفعَّل",stRejected:"مرفوض",modify:"تعديل",modifyTitle:"تعديل الأمر",noTwap:"لا توجد أوامر TWAP بعد.",noHistOrd:"لا توجد أوامر بعد.",stFinished:"منتهٍ",stActive:"قيد التنفيذ",stTerminated:"متوقف"},fr:{twap:"TWAP",minutes:"Minutes",runTime:"Durée",randomize:"Aléatoire",twapOk:"TWAP lancé",twapTab:"TWAP",executed:"Exécuté",avgPx:"Prix moyen",ordHist:"Historique des ordres",status:"Statut",stFilled:"Exécuté",stCanceled:"Annulé",stOpen:"Ouvert",stTriggered:"Déclenché",stRejected:"Rejeté",modify:"Modifier",modifyTitle:"Modifier l'ordre",noTwap:"Aucun ordre TWAP pour l'instant.",noHistOrd:"Aucun ordre pour l'instant.",stFinished:"Terminé",stActive:"En cours",stTerminated:"Arrêté"},ru:{twap:"TWAP",minutes:"Минуты",runTime:"Длительность",randomize:"Случайно",twapOk:"TWAP запущен",twapTab:"TWAP",executed:"Исполнено",avgPx:"Средняя цена",ordHist:"История ордеров",status:"Статус",stFilled:"Исполнен",stCanceled:"Отменён",stOpen:"Открыт",stTriggered:"Сработал",stRejected:"Отклонён",modify:"Изменить",modifyTitle:"Изменить ордер",noTwap:"TWAP-ордеров пока нет.",noHistOrd:"Ордеров пока нет.",stFinished:"Завершён",stActive:"Выполняется",stTerminated:"Остановлен"},de:{twap:"TWAP",minutes:"Minuten",runTime:"Laufzeit",randomize:"Zufällig",twapOk:"TWAP gestartet",twapTab:"TWAP",executed:"Ausgeführt",avgPx:"Durchschnittspreis",ordHist:"Orderverlauf",status:"Status",stFilled:"Ausgeführt",stCanceled:"Storniert",stOpen:"Offen",stTriggered:"Ausgelöst",stRejected:"Abgelehnt",modify:"Bearbeiten",modifyTitle:"Order bearbeiten",noTwap:"Noch keine TWAP-Orders.",noHistOrd:"Noch keine Orders.",stFinished:"Beendet",stActive:"Läuft",stTerminated:"Gestoppt"},ja:{twap:"TWAP",minutes:"分",runTime:"実行時間",randomize:"ランダム化",twapOk:"TWAPを開始しました",twapTab:"TWAP",executed:"約定済み",avgPx:"平均価格",ordHist:"注文履歴",status:"ステータス",stFilled:"約定",stCanceled:"キャンセル",stOpen:"未約定",stTriggered:"発動",stRejected:"拒否",modify:"編集",modifyTitle:"注文を編集",noTwap:"TWAP注文はまだありません。",noHistOrd:"注文はまだありません。",stFinished:"完了",stActive:"実行中",stTerminated:"停止"},ko:{twap:"TWAP",minutes:"분",runTime:"실행 시간",randomize:"랜덤화",twapOk:"TWAP 시작됨",twapTab:"TWAP",executed:"체결됨",avgPx:"평균가",ordHist:"주문 내역",status:"상태",stFilled:"체결",stCanceled:"취소됨",stOpen:"미체결",stTriggered:"트리거됨",stRejected:"거부됨",modify:"수정",modifyTitle:"주문 수정",noTwap:"아직 TWAP 주문이 없습니다.",noHistOrd:"아직 주문이 없습니다.",stFinished:"완료",stActive:"진행 중",stTerminated:"중지됨"},it:{twap:"TWAP",minutes:"Minuti",runTime:"Durata",randomize:"Casuale",twapOk:"TWAP avviato",twapTab:"TWAP",executed:"Eseguito",avgPx:"Prezzo medio",ordHist:"Storico ordini",status:"Stato",stFilled:"Eseguito",stCanceled:"Annullato",stOpen:"Aperto",stTriggered:"Attivato",stRejected:"Rifiutato",modify:"Modifica",modifyTitle:"Modifica ordine",noTwap:"Ancora nessun ordine TWAP.",noHistOrd:"Ancora nessun ordine.",stFinished:"Terminato",stActive:"In corso",stTerminated:"Interrotto"},tr:{twap:"TWAP",minutes:"Dakika",runTime:"Süre",randomize:"Rastgele",twapOk:"TWAP başladı",twapTab:"TWAP",executed:"Gerçekleşen",avgPx:"Ort. fiyat",ordHist:"Emir geçmişi",status:"Durum",stFilled:"Gerçekleşti",stCanceled:"İptal edildi",stOpen:"Açık",stTriggered:"Tetiklendi",stRejected:"Reddedildi",modify:"Düzenle",modifyTitle:"Emri düzenle",noTwap:"Henüz TWAP emri yok.",noHistOrd:"Henüz emir yok.",stFinished:"Bitti",stActive:"Sürüyor",stTerminated:"Durduruldu"},vi:{twap:"TWAP",minutes:"Phút",runTime:"Thời gian chạy",randomize:"Ngẫu nhiên",twapOk:"Đã bắt đầu TWAP",twapTab:"TWAP",executed:"Đã khớp",avgPx:"Giá TB",ordHist:"Lịch sử lệnh",status:"Trạng thái",stFilled:"Đã khớp",stCanceled:"Đã hủy",stOpen:"Đang mở",stTriggered:"Đã kích hoạt",stRejected:"Bị từ chối",modify:"Sửa",modifyTitle:"Sửa lệnh",noTwap:"Chưa có lệnh TWAP.",noHistOrd:"Chưa có lệnh.",stFinished:"Hoàn tất",stActive:"Đang chạy",stTerminated:"Đã dừng"}};
  Object.keys(TWX).forEach(function (l) { Object.assign(TXT[l], TWX[l]); });
  var FLX = {en:{slip:"Slippage",slipTitle:"Max slippage",mRatio:"Cross margin ratio",maint:"Maintenance margin",acctLev:"Account leverage",transfer:"Transfer",toSpot:"Perps → Spot",toPerp:"Spot → Perps",spotBal:"Spot balance",perpBal:"Perps balance",gainPct:"Gain %",lossPct:"Loss %",fundCol:"Funding",entryLn:"Entry",liqLn:"Liq.",trOk:"Transfer done",slipNote:"Market orders fill only within this price range."},es:{slip:"Deslizamiento",slipTitle:"Deslizamiento máximo",mRatio:"Ratio de margen cruzado",maint:"Margen de mantenimiento",acctLev:"Apalancamiento de la cuenta",transfer:"Transferir",toSpot:"Perpetuos → Spot",toPerp:"Spot → Perpetuos",spotBal:"Saldo spot",perpBal:"Saldo perpetuos",gainPct:"Ganancia %",lossPct:"Pérdida %",fundCol:"Funding",entryLn:"Entrada",liqLn:"Liq.",trOk:"Transferencia hecha",slipNote:"Las órdenes a mercado solo se ejecutan dentro de este rango de precio."},pt:{slip:"Slippage",slipTitle:"Slippage máximo",mRatio:"Índice de margem cruzada",maint:"Margem de manutenção",acctLev:"Alavancagem da conta",transfer:"Transferir",toSpot:"Perpétuos → Spot",toPerp:"Spot → Perpétuos",spotBal:"Saldo spot",perpBal:"Saldo perpétuos",gainPct:"Ganho %",lossPct:"Perda %",fundCol:"Funding",entryLn:"Entrada",liqLn:"Liq.",trOk:"Transferência feita",slipNote:"Ordens a mercado só executam dentro desta faixa de preço."},zh:{slip:"滑点",slipTitle:"最大滑点",mRatio:"全仓保证金率",maint:"维持保证金",acctLev:"账户杠杆",transfer:"划转",toSpot:"永续 → 现货",toPerp:"现货 → 永续",spotBal:"现货余额",perpBal:"永续余额",gainPct:"盈利 %",lossPct:"亏损 %",fundCol:"资金费",entryLn:"开仓",liqLn:"强平",trOk:"划转完成",slipNote:"市价单仅在此价格范围内成交。"},hi:{slip:"स्लिपेज",slipTitle:"अधिकतम स्लिपेज",mRatio:"क्रॉस मार्जिन अनुपात",maint:"मेंटेनेंस मार्जिन",acctLev:"खाता लीवरेज",transfer:"ट्रांसफर",toSpot:"परपेचुअल → स्पॉट",toPerp:"स्पॉट → परपेचुअल",spotBal:"स्पॉट बैलेंस",perpBal:"परपेचुअल बैलेंस",gainPct:"लाभ %",lossPct:"हानि %",fundCol:"फंडिंग",entryLn:"एंट्री",liqLn:"लिक्विडेशन",trOk:"ट्रांसफर हो गया",slipNote:"मार्केट ऑर्डर केवल इसी कीमत सीमा में भरते हैं।"},ar:{slip:"الانزلاق",slipTitle:"أقصى انزلاق",mRatio:"نسبة الهامش المتقاطع",maint:"هامش الصيانة",acctLev:"رافعة الحساب",transfer:"تحويل",toSpot:"العقود الدائمة → الفوري",toPerp:"الفوري → العقود الدائمة",spotBal:"رصيد الفوري",perpBal:"رصيد العقود الدائمة",gainPct:"الربح %",lossPct:"الخسارة %",fundCol:"التمويل",entryLn:"الدخول",liqLn:"التصفية",trOk:"تم التحويل",slipNote:"تُنفَّذ أوامر السوق ضمن نطاق السعر هذا فقط."},fr:{slip:"Slippage",slipTitle:"Slippage max.",mRatio:"Ratio de marge croisée",maint:"Marge de maintien",acctLev:"Levier du compte",transfer:"Transférer",toSpot:"Perpétuels → Spot",toPerp:"Spot → Perpétuels",spotBal:"Solde spot",perpBal:"Solde perpétuels",gainPct:"Gain %",lossPct:"Perte %",fundCol:"Funding",entryLn:"Entrée",liqLn:"Liq.",trOk:"Transfert effectué",slipNote:"Les ordres au marché ne s'exécutent que dans cette plage de prix."},ru:{slip:"Проскальзывание",slipTitle:"Макс. проскальзывание",mRatio:"Коэффициент кросс-маржи",maint:"Поддерживающая маржа",acctLev:"Плечо аккаунта",transfer:"Перевод",toSpot:"Бессрочные → Спот",toPerp:"Спот → Бессрочные",spotBal:"Баланс спот",perpBal:"Баланс бессрочных",gainPct:"Прибыль %",lossPct:"Убыток %",fundCol:"Фандинг",entryLn:"Вход",liqLn:"Ликв.",trOk:"Перевод выполнен",slipNote:"Рыночные ордера исполняются только в этом диапазоне цены."},de:{slip:"Slippage",slipTitle:"Max. Slippage",mRatio:"Cross-Margin-Quote",maint:"Erhaltungsmarge",acctLev:"Konto-Hebel",transfer:"Übertragen",toSpot:"Perpetuals → Spot",toPerp:"Spot → Perpetuals",spotBal:"Spot-Guthaben",perpBal:"Perpetuals-Guthaben",gainPct:"Gewinn %",lossPct:"Verlust %",fundCol:"Funding",entryLn:"Einstieg",liqLn:"Liq.",trOk:"Übertragung erledigt",slipNote:"Market-Orders werden nur innerhalb dieser Preisspanne ausgeführt."},ja:{slip:"スリッページ",slipTitle:"最大スリッページ",mRatio:"クロス証拠金率",maint:"維持証拠金",acctLev:"口座レバレッジ",transfer:"振替",toSpot:"無期限 → 現物",toPerp:"現物 → 無期限",spotBal:"現物残高",perpBal:"無期限残高",gainPct:"利益 %",lossPct:"損失 %",fundCol:"ファンディング",entryLn:"エントリー",liqLn:"清算",trOk:"振替完了",slipNote:"成行注文はこの価格範囲内でのみ約定します。"},ko:{slip:"슬리피지",slipTitle:"최대 슬리피지",mRatio:"교차 증거금 비율",maint:"유지 증거금",acctLev:"계정 레버리지",transfer:"이체",toSpot:"무기한 → 현물",toPerp:"현물 → 무기한",spotBal:"현물 잔고",perpBal:"무기한 잔고",gainPct:"수익 %",lossPct:"손실 %",fundCol:"펀딩",entryLn:"진입",liqLn:"청산",trOk:"이체 완료",slipNote:"시장가 주문은 이 가격 범위 안에서만 체결됩니다."},it:{slip:"Slippage",slipTitle:"Slippage max",mRatio:"Rapporto di margine cross",maint:"Margine di mantenimento",acctLev:"Leva del conto",transfer:"Trasferisci",toSpot:"Perpetui → Spot",toPerp:"Spot → Perpetui",spotBal:"Saldo spot",perpBal:"Saldo perpetui",gainPct:"Guadagno %",lossPct:"Perdita %",fundCol:"Funding",entryLn:"Entrata",liqLn:"Liq.",trOk:"Trasferimento eseguito",slipNote:"Gli ordini a mercato si eseguono solo entro questo intervallo di prezzo."},tr:{slip:"Kayma",slipTitle:"Maks. kayma",mRatio:"Çapraz teminat oranı",maint:"Koruma teminatı",acctLev:"Hesap kaldıracı",transfer:"Transfer",toSpot:"Sürekli → Spot",toPerp:"Spot → Sürekli",spotBal:"Spot bakiye",perpBal:"Sürekli bakiye",gainPct:"Kâr %",lossPct:"Zarar %",fundCol:"Fonlama",entryLn:"Giriş",liqLn:"Tasfiye",trOk:"Transfer yapıldı",slipNote:"Piyasa emirleri yalnızca bu fiyat aralığında gerçekleşir."},vi:{slip:"Trượt giá",slipTitle:"Trượt giá tối đa",mRatio:"Tỷ lệ ký quỹ chéo",maint:"Ký quỹ duy trì",acctLev:"Đòn bẩy tài khoản",transfer:"Chuyển",toSpot:"Vĩnh cửu → Giao ngay",toPerp:"Giao ngay → Vĩnh cửu",spotBal:"Số dư giao ngay",perpBal:"Số dư vĩnh cửu",gainPct:"Lãi %",lossPct:"Lỗ %",fundCol:"Funding",entryLn:"Vào lệnh",liqLn:"Thanh lý",trOk:"Đã chuyển",slipNote:"Lệnh thị trường chỉ khớp trong khoảng giá này."}};
  Object.keys(FLX).forEach(function (l) { Object.assign(TXT[l], FLX[l]); });
  var FL2 = {en:{fillB:"Buy filled",fillS:"Sell filled",liqd:"Liquidation",csv:"Export CSV"},es:{fillB:"Compra ejecutada",fillS:"Venta ejecutada",liqd:"Liquidación",csv:"Exportar CSV"},pt:{fillB:"Compra executada",fillS:"Venda executada",liqd:"Liquidação",csv:"Exportar CSV"},zh:{fillB:"买入成交",fillS:"卖出成交",liqd:"强平",csv:"导出 CSV"},hi:{fillB:"खरीद पूरी हुई",fillS:"बिक्री पूरी हुई",liqd:"लिक्विडेशन",csv:"CSV निर्यात करें"},ar:{fillB:"تم تنفيذ الشراء",fillS:"تم تنفيذ البيع",liqd:"تصفية",csv:"تصدير CSV"},fr:{fillB:"Achat exécuté",fillS:"Vente exécutée",liqd:"Liquidation",csv:"Exporter CSV"},ru:{fillB:"Покупка исполнена",fillS:"Продажа исполнена",liqd:"Ликвидация",csv:"Экспорт CSV"},de:{fillB:"Kauf ausgeführt",fillS:"Verkauf ausgeführt",liqd:"Liquidation",csv:"CSV exportieren"},ja:{fillB:"買い約定",fillS:"売り約定",liqd:"清算",csv:"CSVを書き出す"},ko:{fillB:"매수 체결",fillS:"매도 체결",liqd:"청산",csv:"CSV 내보내기"},it:{fillB:"Acquisto eseguito",fillS:"Vendita eseguita",liqd:"Liquidazione",csv:"Esporta CSV"},tr:{fillB:"Alım gerçekleşti",fillS:"Satış gerçekleşti",liqd:"Tasfiye",csv:"CSV dışa aktar"},vi:{fillB:"Đã khớp lệnh mua",fillS:"Đã khớp lệnh bán",liqd:"Thanh lý",csv:"Xuất CSV"}};
  Object.keys(FL2).forEach(function (l) { Object.assign(TXT[l], FL2[l]); });
  var WLX = {"en":{"wTitleM":"Open this page in your wallet","wNoteM":"To connect from your phone, open this page inside your wallet app. Tap your wallet:","wOpens":"Opens this page in the app","wDetected":"Detected in this browser","wExt":"Browser extension","wOthers":"Other compatible wallets","wInstall":"Install the browser extension","wPhoneApp":"Phone app · copy the link and open it there","wPhone":"Wallet on your phone","wAnother":"Another wallet","wCopySub":"Copy the link and open it in your wallet’s browser","wCopy":"Copy link","wCopiedBtn":"Copied ✓","wCopied":"Link copied. Open your wallet app, go to its browser and paste it.","wNoExt":"To connect here, install a wallet extension. On your phone, open this page inside your wallet app.","wFoot":"Trading, deposits and withdrawals work the same inside your wallet app.","wWcSubD":"QR code · Tangem, Ledger Live, Safe and more","wWcSubM":"Connection link · Tangem, Ledger Live, Safe and more","wWcScan":"Scan this QR code with your wallet, or copy the connection link and paste it in its connect section.","wWcCopy":"Copy connection link","wWcPrep":"Preparing a secure connection…","wWcFail":"The connection did not load. Check your connection and try again.","wWcExp":"The link expired.","wWcRej":"The connection was rejected in the wallet.","wWcRetry":"Try again","wWcClose":"✕ Close QR connection","wWcReadyD":"Scan the code with your phone to connect.","wWcReadyM":"Copy the connection link, open your wallet, go to its connect section and paste it. Then come back to this tab."},"es":{"wTitleM":"Abre esta página en tu wallet","wNoteM":"Para conectar desde el teléfono, abre esta página dentro de la app de tu wallet. Toca tu wallet:","wOpens":"Abre esta página en la app","wDetected":"Detectada en este navegador","wExt":"Extensión del navegador","wOthers":"Otras wallets compatibles","wInstall":"Instalar la extensión del navegador","wPhoneApp":"App del teléfono · copia el enlace y ábrelo allí","wPhone":"Wallet en tu teléfono","wAnother":"Otra wallet","wCopySub":"Copia el enlace y ábrelo en el navegador de tu wallet","wCopy":"Copiar enlace","wCopiedBtn":"Copiado ✓","wCopied":"Enlace copiado. Abre la app de tu wallet, ve a su navegador y pégalo.","wNoExt":"Para conectar aquí, instala una extensión de wallet. En el teléfono, abre esta página dentro de la app de tu wallet.","wFoot":"Operar, depositar y retirar funciona igual dentro de la app de tu wallet.","wWcSubD":"Código QR · Tangem, Ledger Live, Safe y más","wWcSubM":"Enlace de conexión · Tangem, Ledger Live, Safe y más","wWcScan":"Escanea este código QR con tu wallet, o copia el enlace de conexión y pégalo en su sección de conectar.","wWcCopy":"Copiar enlace de conexión","wWcPrep":"Preparando una conexión segura…","wWcFail":"La conexión no cargó. Revisa tu conexión e inténtalo de nuevo.","wWcExp":"El enlace caducó.","wWcRej":"La conexión fue rechazada en la wallet.","wWcRetry":"Reintentar","wWcClose":"✕ Cerrar conexión QR","wWcReadyD":"Escanea el código con tu teléfono para conectar.","wWcReadyM":"Copia el enlace de conexión, abre tu wallet, ve a su sección de conectar y pégalo. Luego vuelve a esta pestaña."},"pt":{"wTitleM":"Abra esta página na sua carteira","wNoteM":"Para conectar pelo celular, abra esta página dentro do app da sua carteira. Toque na sua carteira:","wOpens":"Abre esta página no app","wDetected":"Detectada neste navegador","wExt":"Extensão do navegador","wOthers":"Outras carteiras compatíveis","wInstall":"Instalar a extensão do navegador","wPhoneApp":"App do celular · copie o link e abra lá","wPhone":"Carteira no seu celular","wAnother":"Outra carteira","wCopySub":"Copie o link e abra no navegador da sua carteira","wCopy":"Copiar link","wCopiedBtn":"Copiado ✓","wCopied":"Link copiado. Abra o app da sua carteira, vá ao navegador dele e cole.","wNoExt":"Para conectar aqui, instale uma extensão de carteira. No celular, abra esta página dentro do app da sua carteira.","wFoot":"Negociar, depositar e sacar funciona igual dentro do app da sua carteira.","wWcSubD":"Código QR · Tangem, Ledger Live, Safe e mais","wWcSubM":"Link de conexão · Tangem, Ledger Live, Safe e mais","wWcScan":"Escaneie este código QR com sua carteira ou copie o link de conexão e cole na seção de conectar.","wWcCopy":"Copiar link de conexão","wWcPrep":"Preparando uma conexão segura…","wWcFail":"A conexão não carregou. Verifique sua conexão e tente de novo.","wWcExp":"O link expirou.","wWcRej":"A conexão foi rejeitada na carteira.","wWcRetry":"Tentar de novo","wWcClose":"✕ Fechar conexão QR","wWcReadyD":"Escaneie o código com seu celular para conectar.","wWcReadyM":"Copie o link de conexão, abra sua carteira, vá à seção de conectar e cole. Depois volte a esta aba."},"zh":{"wTitleM":"在钱包中打开此页面","wNoteM":"要在手机上连接，请在钱包 App 内打开此页面。点击你的钱包：","wOpens":"在 App 中打开此页面","wDetected":"已在此浏览器中检测到","wExt":"浏览器扩展","wOthers":"其他兼容钱包","wInstall":"安装浏览器扩展","wPhoneApp":"手机 App · 复制链接并在其中打开","wPhone":"手机上的钱包","wAnother":"其他钱包","wCopySub":"复制链接并在钱包的浏览器中打开","wCopy":"复制链接","wCopiedBtn":"已复制 ✓","wCopied":"链接已复制。打开钱包 App，进入其浏览器并粘贴。","wNoExt":"要在这里连接，请安装钱包浏览器扩展。在手机上，请在钱包 App 内打开此页面。","wFoot":"在钱包 App 内交易、充值和提现的方式完全相同。","wWcSubD":"二维码 · Tangem、Ledger Live、Safe 等","wWcSubM":"连接链接 · Tangem、Ledger Live、Safe 等","wWcScan":"用钱包扫描此二维码，或复制连接链接并粘贴到钱包的连接页面。","wWcCopy":"复制连接链接","wWcPrep":"正在准备安全连接…","wWcFail":"连接未能加载。请检查网络后重试。","wWcExp":"链接已过期。","wWcRej":"钱包拒绝了连接。","wWcRetry":"重试","wWcClose":"✕ 关闭二维码连接","wWcReadyD":"用手机扫描二维码即可连接。","wWcReadyM":"复制连接链接，打开钱包，进入其连接页面并粘贴，然后回到此标签页。"},"hi":{"wTitleM":"इस पेज को अपने वॉलेट में खोलें","wNoteM":"फ़ोन से कनेक्ट करने के लिए, इस पेज को अपने वॉलेट ऐप के अंदर खोलें। अपना वॉलेट चुनें:","wOpens":"इस पेज को ऐप में खोलता है","wDetected":"इस ब्राउज़र में मिला","wExt":"ब्राउज़र एक्सटेंशन","wOthers":"अन्य संगत वॉलेट","wInstall":"ब्राउज़र एक्सटेंशन इंस्टॉल करें","wPhoneApp":"फ़ोन ऐप · लिंक कॉपी करें और वहाँ खोलें","wPhone":"आपके फ़ोन पर वॉलेट","wAnother":"दूसरा वॉलेट","wCopySub":"लिंक कॉपी करें और अपने वॉलेट के ब्राउज़र में खोलें","wCopy":"लिंक कॉपी करें","wCopiedBtn":"कॉपी हो गया ✓","wCopied":"लिंक कॉपी हो गया। अपना वॉलेट ऐप खोलें, उसके ब्राउज़र में जाएँ और पेस्ट करें।","wNoExt":"यहाँ कनेक्ट करने के लिए वॉलेट एक्सटेंशन इंस्टॉल करें। फ़ोन पर, इस पेज को अपने वॉलेट ऐप के अंदर खोलें।","wFoot":"वॉलेट ऐप के अंदर ट्रेडिंग, डिपॉज़िट और निकासी वैसे ही काम करते हैं।","wWcSubD":"QR कोड · Tangem, Ledger Live, Safe और अन्य","wWcSubM":"कनेक्शन लिंक · Tangem, Ledger Live, Safe और अन्य","wWcScan":"इस QR कोड को अपने वॉलेट से स्कैन करें, या कनेक्शन लिंक कॉपी करके उसके कनेक्ट सेक्शन में पेस्ट करें।","wWcCopy":"कनेक्शन लिंक कॉपी करें","wWcPrep":"सुरक्षित कनेक्शन तैयार हो रहा है…","wWcFail":"कनेक्शन लोड नहीं हुआ। अपना इंटरनेट जाँचें और फिर से कोशिश करें।","wWcExp":"लिंक की समय-सीमा समाप्त हो गई।","wWcRej":"वॉलेट में कनेक्शन अस्वीकार कर दिया गया।","wWcRetry":"फिर से कोशिश करें","wWcClose":"✕ QR कनेक्शन बंद करें","wWcReadyD":"कनेक्ट करने के लिए अपने फ़ोन से कोड स्कैन करें।","wWcReadyM":"कनेक्शन लिंक कॉपी करें, अपना वॉलेट खोलें, उसके कनेक्ट सेक्शन में पेस्ट करें। फिर इस टैब पर वापस आएँ।"},"ar":{"wTitleM":"افتح هذه الصفحة في محفظتك","wNoteM":"للاتصال من هاتفك، افتح هذه الصفحة داخل تطبيق محفظتك. اضغط على محفظتك:","wOpens":"يفتح هذه الصفحة في التطبيق","wDetected":"مكتشفة في هذا المتصفح","wExt":"إضافة المتصفح","wOthers":"محافظ متوافقة أخرى","wInstall":"ثبّت إضافة المتصفح","wPhoneApp":"تطبيق الهاتف · انسخ الرابط وافتحه هناك","wPhone":"محفظة على هاتفك","wAnother":"محفظة أخرى","wCopySub":"انسخ الرابط وافتحه في متصفح محفظتك","wCopy":"نسخ الرابط","wCopiedBtn":"تم النسخ ✓","wCopied":"تم نسخ الرابط. افتح تطبيق محفظتك، واذهب إلى متصفحه والصقه.","wNoExt":"للاتصال هنا، ثبّت إضافة محفظة. على هاتفك، افتح هذه الصفحة داخل تطبيق محفظتك.","wFoot":"التداول والإيداع والسحب تعمل بالطريقة نفسها داخل تطبيق محفظتك.","wWcSubD":"رمز QR · Tangem وLedger Live وSafe وغيرها","wWcSubM":"رابط الاتصال · Tangem وLedger Live وSafe وغيرها","wWcScan":"امسح رمز QR هذا بمحفظتك، أو انسخ رابط الاتصال والصقه في قسم الاتصال فيها.","wWcCopy":"نسخ رابط الاتصال","wWcPrep":"جارٍ تجهيز اتصال آمن…","wWcFail":"لم يتم تحميل الاتصال. تحقق من اتصالك وحاول مرة أخرى.","wWcExp":"انتهت صلاحية الرابط.","wWcRej":"تم رفض الاتصال في المحفظة.","wWcRetry":"حاول مرة أخرى","wWcClose":"✕ إغلاق اتصال QR","wWcReadyD":"امسح الرمز بهاتفك للاتصال.","wWcReadyM":"انسخ رابط الاتصال، وافتح محفظتك، واذهب إلى قسم الاتصال والصقه. ثم عد إلى هذه الصفحة."},"fr":{"wTitleM":"Ouvrez cette page dans votre wallet","wNoteM":"Pour vous connecter depuis votre téléphone, ouvrez cette page dans l’app de votre wallet. Touchez votre wallet :","wOpens":"Ouvre cette page dans l’app","wDetected":"Détecté dans ce navigateur","wExt":"Extension du navigateur","wOthers":"Autres wallets compatibles","wInstall":"Installer l’extension du navigateur","wPhoneApp":"App mobile · copiez le lien et ouvrez-le dedans","wPhone":"Wallet sur votre téléphone","wAnother":"Autre wallet","wCopySub":"Copiez le lien et ouvrez-le dans le navigateur de votre wallet","wCopy":"Copier le lien","wCopiedBtn":"Copié ✓","wCopied":"Lien copié. Ouvrez l’app de votre wallet, allez dans son navigateur et collez-le.","wNoExt":"Pour vous connecter ici, installez une extension de wallet. Sur votre téléphone, ouvrez cette page dans l’app de votre wallet.","wFoot":"Trader, déposer et retirer fonctionne de la même façon dans l’app de votre wallet.","wWcSubD":"Code QR · Tangem, Ledger Live, Safe et plus","wWcSubM":"Lien de connexion · Tangem, Ledger Live, Safe et plus","wWcScan":"Scannez ce code QR avec votre wallet, ou copiez le lien de connexion et collez-le dans sa section de connexion.","wWcCopy":"Copier le lien de connexion","wWcPrep":"Préparation d’une connexion sécurisée…","wWcFail":"La connexion n’a pas chargé. Vérifiez votre connexion et réessayez.","wWcExp":"Le lien a expiré.","wWcRej":"La connexion a été refusée dans le wallet.","wWcRetry":"Réessayer","wWcClose":"✕ Fermer la connexion QR","wWcReadyD":"Scannez le code avec votre téléphone pour vous connecter.","wWcReadyM":"Copiez le lien de connexion, ouvrez votre wallet, allez dans sa section de connexion et collez-le. Puis revenez sur cet onglet."},"ru":{"wTitleM":"Откройте эту страницу в кошельке","wNoteM":"Чтобы подключиться с телефона, откройте эту страницу в приложении кошелька. Выберите кошелёк:","wOpens":"Открывает эту страницу в приложении","wDetected":"Найден в этом браузере","wExt":"Расширение браузера","wOthers":"Другие совместимые кошельки","wInstall":"Установить расширение браузера","wPhoneApp":"Приложение для телефона · скопируйте ссылку и откройте там","wPhone":"Кошелёк на телефоне","wAnother":"Другой кошелёк","wCopySub":"Скопируйте ссылку и откройте её в браузере кошелька","wCopy":"Копировать ссылку","wCopiedBtn":"Скопировано ✓","wCopied":"Ссылка скопирована. Откройте приложение кошелька, перейдите в его браузер и вставьте её.","wNoExt":"Чтобы подключиться здесь, установите расширение кошелька. На телефоне откройте эту страницу в приложении кошелька.","wFoot":"Торговля, депозиты и вывод работают так же внутри приложения кошелька.","wWcSubD":"QR-код · Tangem, Ledger Live, Safe и другие","wWcSubM":"Ссылка для подключения · Tangem, Ledger Live, Safe и другие","wWcScan":"Отсканируйте этот QR-код кошельком или скопируйте ссылку для подключения и вставьте её в разделе подключения.","wWcCopy":"Копировать ссылку для подключения","wWcPrep":"Готовим защищённое подключение…","wWcFail":"Подключение не загрузилось. Проверьте интернет и попробуйте снова.","wWcExp":"Срок действия ссылки истёк.","wWcRej":"Подключение отклонено в кошельке.","wWcRetry":"Повторить","wWcClose":"✕ Закрыть QR-подключение","wWcReadyD":"Отсканируйте код телефоном, чтобы подключиться.","wWcReadyM":"Скопируйте ссылку для подключения, откройте кошелёк, перейдите в раздел подключения и вставьте её. Затем вернитесь на эту вкладку."},"de":{"wTitleM":"Diese Seite in deiner Wallet öffnen","wNoteM":"Um dich vom Handy aus zu verbinden, öffne diese Seite in deiner Wallet-App. Tippe auf deine Wallet:","wOpens":"Öffnet diese Seite in der App","wDetected":"In diesem Browser erkannt","wExt":"Browser-Erweiterung","wOthers":"Weitere kompatible Wallets","wInstall":"Browser-Erweiterung installieren","wPhoneApp":"Handy-App · Link kopieren und dort öffnen","wPhone":"Wallet auf deinem Handy","wAnother":"Andere Wallet","wCopySub":"Kopiere den Link und öffne ihn im Browser deiner Wallet","wCopy":"Link kopieren","wCopiedBtn":"Kopiert ✓","wCopied":"Link kopiert. Öffne deine Wallet-App, geh zu ihrem Browser und füge ihn ein.","wNoExt":"Um dich hier zu verbinden, installiere eine Wallet-Erweiterung. Öffne diese Seite auf dem Handy in deiner Wallet-App.","wFoot":"Handeln, Einzahlen und Auszahlen funktioniert in deiner Wallet-App genauso.","wWcSubD":"QR-Code · Tangem, Ledger Live, Safe und mehr","wWcSubM":"Verbindungslink · Tangem, Ledger Live, Safe und mehr","wWcScan":"Scanne diesen QR-Code mit deiner Wallet oder kopiere den Verbindungslink und füge ihn im Verbinden-Bereich ein.","wWcCopy":"Verbindungslink kopieren","wWcPrep":"Sichere Verbindung wird vorbereitet…","wWcFail":"Die Verbindung wurde nicht geladen. Prüfe deine Verbindung und versuche es erneut.","wWcExp":"Der Link ist abgelaufen.","wWcRej":"Die Verbindung wurde in der Wallet abgelehnt.","wWcRetry":"Erneut versuchen","wWcClose":"✕ QR-Verbindung schließen","wWcReadyD":"Scanne den Code mit deinem Handy, um dich zu verbinden.","wWcReadyM":"Kopiere den Verbindungslink, öffne deine Wallet, geh zum Verbinden-Bereich und füge ihn ein. Komm dann zu diesem Tab zurück."},"ja":{"wTitleM":"このページをウォレットで開く","wNoteM":"スマホから接続するには、ウォレットアプリ内でこのページを開いてください。ウォレットを選択：","wOpens":"アプリでこのページを開きます","wDetected":"このブラウザで検出","wExt":"ブラウザ拡張機能","wOthers":"その他の対応ウォレット","wInstall":"ブラウザ拡張機能をインストール","wPhoneApp":"スマホアプリ · リンクをコピーしてアプリで開く","wPhone":"スマホのウォレット","wAnother":"その他のウォレット","wCopySub":"リンクをコピーしてウォレットのブラウザで開く","wCopy":"リンクをコピー","wCopiedBtn":"コピーしました ✓","wCopied":"リンクをコピーしました。ウォレットアプリのブラウザを開いて貼り付けてください。","wNoExt":"ここで接続するには、ウォレットの拡張機能をインストールしてください。スマホではウォレットアプリ内でこのページを開いてください。","wFoot":"ウォレットアプリ内でも取引・入金・出金は同じように使えます。","wWcSubD":"QRコード · Tangem、Ledger Live、Safe など","wWcSubM":"接続リンク · Tangem、Ledger Live、Safe など","wWcScan":"このQRコードをウォレットでスキャンするか、接続リンクをコピーしてウォレットの接続画面に貼り付けてください。","wWcCopy":"接続リンクをコピー","wWcPrep":"安全な接続を準備中…","wWcFail":"接続を読み込めませんでした。通信状況を確認して再試行してください。","wWcExp":"リンクの有効期限が切れました。","wWcRej":"ウォレットで接続が拒否されました。","wWcRetry":"再試行","wWcClose":"✕ QR接続を閉じる","wWcReadyD":"スマホでコードをスキャンして接続します。","wWcReadyM":"接続リンクをコピーし、ウォレットの接続画面に貼り付けてから、このタブに戻ってください。"},"ko":{"wTitleM":"이 페이지를 지갑에서 열기","wNoteM":"휴대폰에서 연결하려면 지갑 앱 안에서 이 페이지를 여세요. 지갑을 선택하세요:","wOpens":"앱에서 이 페이지를 엽니다","wDetected":"이 브라우저에서 감지됨","wExt":"브라우저 확장 프로그램","wOthers":"기타 호환 지갑","wInstall":"브라우저 확장 프로그램 설치","wPhoneApp":"휴대폰 앱 · 링크를 복사해 앱에서 열기","wPhone":"휴대폰의 지갑","wAnother":"다른 지갑","wCopySub":"링크를 복사해 지갑의 브라우저에서 여세요","wCopy":"링크 복사","wCopiedBtn":"복사됨 ✓","wCopied":"링크가 복사되었습니다. 지갑 앱의 브라우저로 가서 붙여넣으세요.","wNoExt":"여기서 연결하려면 지갑 확장 프로그램을 설치하세요. 휴대폰에서는 지갑 앱 안에서 이 페이지를 여세요.","wFoot":"지갑 앱 안에서도 거래, 입금, 출금이 똑같이 작동합니다.","wWcSubD":"QR 코드 · Tangem, Ledger Live, Safe 등","wWcSubM":"연결 링크 · Tangem, Ledger Live, Safe 등","wWcScan":"지갑으로 이 QR 코드를 스캔하거나 연결 링크를 복사해 지갑의 연결 메뉴에 붙여넣으세요.","wWcCopy":"연결 링크 복사","wWcPrep":"안전한 연결을 준비하는 중…","wWcFail":"연결을 불러오지 못했습니다. 인터넷을 확인하고 다시 시도하세요.","wWcExp":"링크가 만료되었습니다.","wWcRej":"지갑에서 연결이 거부되었습니다.","wWcRetry":"다시 시도","wWcClose":"✕ QR 연결 닫기","wWcReadyD":"휴대폰으로 코드를 스캔해 연결하세요.","wWcReadyM":"연결 링크를 복사해 지갑의 연결 메뉴에 붙여넣은 뒤 이 탭으로 돌아오세요."},"it":{"wTitleM":"Apri questa pagina nel tuo wallet","wNoteM":"Per collegarti dal telefono, apri questa pagina nell’app del tuo wallet. Tocca il tuo wallet:","wOpens":"Apre questa pagina nell’app","wDetected":"Rilevato in questo browser","wExt":"Estensione del browser","wOthers":"Altri wallet compatibili","wInstall":"Installa l’estensione del browser","wPhoneApp":"App per telefono · copia il link e aprilo lì","wPhone":"Wallet sul tuo telefono","wAnother":"Altro wallet","wCopySub":"Copia il link e aprilo nel browser del tuo wallet","wCopy":"Copia link","wCopiedBtn":"Copiato ✓","wCopied":"Link copiato. Apri l’app del tuo wallet, vai al suo browser e incollalo.","wNoExt":"Per collegarti qui, installa un’estensione wallet. Sul telefono, apri questa pagina nell’app del tuo wallet.","wFoot":"Fare trading, depositare e prelevare funziona allo stesso modo nell’app del tuo wallet.","wWcSubD":"Codice QR · Tangem, Ledger Live, Safe e altri","wWcSubM":"Link di connessione · Tangem, Ledger Live, Safe e altri","wWcScan":"Scansiona questo codice QR con il tuo wallet, oppure copia il link di connessione e incollalo nella sua sezione di connessione.","wWcCopy":"Copia link di connessione","wWcPrep":"Preparazione di una connessione sicura…","wWcFail":"La connessione non si è caricata. Controlla la connessione e riprova.","wWcExp":"Il link è scaduto.","wWcRej":"La connessione è stata rifiutata nel wallet.","wWcRetry":"Riprova","wWcClose":"✕ Chiudi connessione QR","wWcReadyD":"Scansiona il codice con il telefono per collegarti.","wWcReadyM":"Copia il link di connessione, apri il tuo wallet, vai alla sezione di connessione e incollalo. Poi torna a questa scheda."},"tr":{"wTitleM":"Bu sayfayı cüzdanında aç","wNoteM":"Telefondan bağlanmak için bu sayfayı cüzdan uygulamanın içinde aç. Cüzdanına dokun:","wOpens":"Bu sayfayı uygulamada açar","wDetected":"Bu tarayıcıda algılandı","wExt":"Tarayıcı uzantısı","wOthers":"Diğer uyumlu cüzdanlar","wInstall":"Tarayıcı uzantısını yükle","wPhoneApp":"Telefon uygulaması · bağlantıyı kopyala ve orada aç","wPhone":"Telefonundaki cüzdan","wAnother":"Başka bir cüzdan","wCopySub":"Bağlantıyı kopyala ve cüzdanının tarayıcısında aç","wCopy":"Bağlantıyı kopyala","wCopiedBtn":"Kopyalandı ✓","wCopied":"Bağlantı kopyalandı. Cüzdan uygulamanı aç, tarayıcısına git ve yapıştır.","wNoExt":"Burada bağlanmak için bir cüzdan uzantısı yükle. Telefonda bu sayfayı cüzdan uygulamanın içinde aç.","wFoot":"İşlem yapmak, yatırmak ve çekmek cüzdan uygulamanın içinde de aynı şekilde çalışır.","wWcSubD":"QR kodu · Tangem, Ledger Live, Safe ve diğerleri","wWcSubM":"Bağlantı linki · Tangem, Ledger Live, Safe ve diğerleri","wWcScan":"Bu QR kodunu cüzdanınla tara veya bağlantı linkini kopyalayıp cüzdanının bağlan bölümüne yapıştır.","wWcCopy":"Bağlantı linkini kopyala","wWcPrep":"Güvenli bağlantı hazırlanıyor…","wWcFail":"Bağlantı yüklenmedi. İnternetini kontrol edip tekrar dene.","wWcExp":"Linkin süresi doldu.","wWcRej":"Bağlantı cüzdanda reddedildi.","wWcRetry":"Tekrar dene","wWcClose":"✕ QR bağlantısını kapat","wWcReadyD":"Bağlanmak için kodu telefonunla tara.","wWcReadyM":"Bağlantı linkini kopyala, cüzdanını aç, bağlan bölümüne git ve yapıştır. Sonra bu sekmeye geri dön."},"vi":{"wTitleM":"Mở trang này trong ví của bạn","wNoteM":"Để kết nối từ điện thoại, hãy mở trang này trong ứng dụng ví. Chạm vào ví của bạn:","wOpens":"Mở trang này trong ứng dụng","wDetected":"Đã phát hiện trong trình duyệt này","wExt":"Tiện ích trình duyệt","wOthers":"Các ví tương thích khác","wInstall":"Cài tiện ích trình duyệt","wPhoneApp":"Ứng dụng điện thoại · sao chép liên kết và mở ở đó","wPhone":"Ví trên điện thoại","wAnother":"Ví khác","wCopySub":"Sao chép liên kết và mở trong trình duyệt của ví","wCopy":"Sao chép liên kết","wCopiedBtn":"Đã sao chép ✓","wCopied":"Đã sao chép liên kết. Mở ứng dụng ví, vào trình duyệt của ví và dán vào.","wNoExt":"Để kết nối tại đây, hãy cài tiện ích ví. Trên điện thoại, hãy mở trang này trong ứng dụng ví.","wFoot":"Giao dịch, nạp và rút hoạt động giống hệt bên trong ứng dụng ví.","wWcSubD":"Mã QR · Tangem, Ledger Live, Safe và nhiều ví khác","wWcSubM":"Liên kết kết nối · Tangem, Ledger Live, Safe và nhiều ví khác","wWcScan":"Quét mã QR này bằng ví của bạn, hoặc sao chép liên kết kết nối và dán vào mục kết nối của ví.","wWcCopy":"Sao chép liên kết kết nối","wWcPrep":"Đang chuẩn bị kết nối an toàn…","wWcFail":"Không tải được kết nối. Hãy kiểm tra mạng và thử lại.","wWcExp":"Liên kết đã hết hạn.","wWcRej":"Ví đã từ chối kết nối.","wWcRetry":"Thử lại","wWcClose":"✕ Đóng kết nối QR","wWcReadyD":"Quét mã bằng điện thoại để kết nối.","wWcReadyM":"Sao chép liên kết kết nối, mở ví, vào mục kết nối và dán vào. Sau đó quay lại tab này."}};
  Object.keys(WLX).forEach(function (l) { Object.assign(TXT[l], WLX[l]); });
  var WL2 = {"en":{"wApprove":"Approve in the app","wUniPrep":"Preparing the connection… tap again in a second.","wUniGo":"Approve the connection in Uniswap Wallet, then come back to this tab.","wBnSub":"Opens Binance to approve the connection","wBnGo":"Opening Binance Wallet… approve the connection there, then come back to this tab.","wBnFail":"Binance Wallet did not connect. Try again."},"es":{"wApprove":"Aprueba en la app","wUniPrep":"Preparando la conexión… vuelve a tocar en un segundo.","wUniGo":"Aprueba la conexión en Uniswap Wallet y vuelve a esta pestaña.","wBnSub":"Abre Binance para aprobar la conexión","wBnGo":"Abriendo Binance Wallet… aprueba la conexión allí y vuelve a esta pestaña.","wBnFail":"Binance Wallet no se conectó. Inténtalo de nuevo."},"pt":{"wApprove":"Aprove no app","wUniPrep":"Preparando a conexão… toque de novo em um segundo.","wUniGo":"Aprove a conexão na Uniswap Wallet e volte a esta aba.","wBnSub":"Abre a Binance para aprovar a conexão","wBnGo":"Abrindo a Binance Wallet… aprove a conexão lá e volte a esta aba.","wBnFail":"A Binance Wallet não conectou. Tente de novo."},"zh":{"wApprove":"在 App 中批准","wUniPrep":"正在准备连接…请稍后再点一次。","wUniGo":"在 Uniswap Wallet 中批准连接，然后回到此标签页。","wBnSub":"打开 Binance 批准连接","wBnGo":"正在打开 Binance Wallet…请在其中批准连接，然后回到此标签页。","wBnFail":"Binance Wallet 未连接。请重试。"},"hi":{"wApprove":"ऐप में मंज़ूरी दें","wUniPrep":"कनेक्शन तैयार हो रहा है… एक सेकंड में फिर से टैप करें।","wUniGo":"Uniswap Wallet में कनेक्शन मंज़ूर करें, फिर इस टैब पर लौटें।","wBnSub":"कनेक्शन मंज़ूर करने के लिए Binance खोलता है","wBnGo":"Binance Wallet खुल रहा है… वहाँ कनेक्शन मंज़ूर करें, फिर इस टैब पर लौटें।","wBnFail":"Binance Wallet कनेक्ट नहीं हुआ। फिर से कोशिश करें।"},"ar":{"wApprove":"وافق في التطبيق","wUniPrep":"جارٍ تجهيز الاتصال… اضغط مرة أخرى بعد ثانية.","wUniGo":"وافق على الاتصال في Uniswap Wallet، ثم عد إلى هذه الصفحة.","wBnSub":"يفتح Binance للموافقة على الاتصال","wBnGo":"جارٍ فتح Binance Wallet… وافق على الاتصال هناك، ثم عد إلى هذه الصفحة.","wBnFail":"لم يتصل Binance Wallet. حاول مرة أخرى."},"fr":{"wApprove":"Approuvez dans l’app","wUniPrep":"Préparation de la connexion… touchez à nouveau dans une seconde.","wUniGo":"Approuvez la connexion dans Uniswap Wallet, puis revenez sur cet onglet.","wBnSub":"Ouvre Binance pour approuver la connexion","wBnGo":"Ouverture de Binance Wallet… approuvez la connexion, puis revenez sur cet onglet.","wBnFail":"Binance Wallet ne s’est pas connecté. Réessayez."},"ru":{"wApprove":"Подтвердите в приложении","wUniPrep":"Готовим подключение… нажмите ещё раз через секунду.","wUniGo":"Подтвердите подключение в Uniswap Wallet и вернитесь на эту вкладку.","wBnSub":"Открывает Binance для подтверждения подключения","wBnGo":"Открываем Binance Wallet… подтвердите подключение там и вернитесь на эту вкладку.","wBnFail":"Binance Wallet не подключился. Попробуйте ещё раз."},"de":{"wApprove":"In der App bestätigen","wUniPrep":"Verbindung wird vorbereitet… tippe in einer Sekunde erneut.","wUniGo":"Bestätige die Verbindung in Uniswap Wallet und komm dann zu diesem Tab zurück.","wBnSub":"Öffnet Binance, um die Verbindung zu bestätigen","wBnGo":"Binance Wallet wird geöffnet… bestätige dort die Verbindung und komm dann zu diesem Tab zurück.","wBnFail":"Binance Wallet hat sich nicht verbunden. Versuche es erneut."},"ja":{"wApprove":"アプリで承認","wUniPrep":"接続を準備中…1秒後にもう一度タップしてください。","wUniGo":"Uniswap Wallet で接続を承認してから、このタブに戻ってください。","wBnSub":"Binance を開いて接続を承認","wBnGo":"Binance Wallet を開いています…接続を承認してから、このタブに戻ってください。","wBnFail":"Binance Wallet に接続できませんでした。もう一度お試しください。"},"ko":{"wApprove":"앱에서 승인","wUniPrep":"연결을 준비하는 중… 잠시 후 다시 탭하세요.","wUniGo":"Uniswap Wallet에서 연결을 승인한 뒤 이 탭으로 돌아오세요.","wBnSub":"Binance를 열어 연결을 승인합니다","wBnGo":"Binance Wallet을 여는 중… 연결을 승인한 뒤 이 탭으로 돌아오세요.","wBnFail":"Binance Wallet이 연결되지 않았습니다. 다시 시도하세요."},"it":{"wApprove":"Approva nell’app","wUniPrep":"Preparazione della connessione… tocca di nuovo tra un secondo.","wUniGo":"Approva la connessione in Uniswap Wallet, poi torna a questa scheda.","wBnSub":"Apre Binance per approvare la connessione","wBnGo":"Apertura di Binance Wallet… approva la connessione lì, poi torna a questa scheda.","wBnFail":"Binance Wallet non si è collegato. Riprova."},"tr":{"wApprove":"Uygulamada onayla","wUniPrep":"Bağlantı hazırlanıyor… bir saniye sonra tekrar dokun.","wUniGo":"Bağlantıyı Uniswap Wallet’ta onayla, sonra bu sekmeye dön.","wBnSub":"Bağlantıyı onaylamak için Binance’i açar","wBnGo":"Binance Wallet açılıyor… bağlantıyı orada onayla, sonra bu sekmeye dön.","wBnFail":"Binance Wallet bağlanmadı. Tekrar dene."},"vi":{"wApprove":"Phê duyệt trong ứng dụng","wUniPrep":"Đang chuẩn bị kết nối… hãy chạm lại sau một giây.","wUniGo":"Phê duyệt kết nối trong Uniswap Wallet, rồi quay lại tab này.","wBnSub":"Mở Binance để phê duyệt kết nối","wBnGo":"Đang mở Binance Wallet… hãy phê duyệt kết nối ở đó, rồi quay lại tab này.","wBnFail":"Binance Wallet chưa kết nối. Hãy thử lại."}};
  Object.keys(WL2).forEach(function (l) { Object.assign(TXT[l], WL2[l]); });
  var CAX = {en:{closeAll:"Close all",closeAllQ:"Close all positions at market price?"},es:{closeAll:"Cerrar todas",closeAllQ:"¿Cerrar todas las posiciones a precio de mercado?"},pt:{closeAll:"Fechar todas",closeAllQ:"Fechar todas as posições a preço de mercado?"},zh:{closeAll:"全部平仓",closeAllQ:"以市价平掉全部仓位？"},hi:{closeAll:"सभी बंद करें",closeAllQ:"सभी पोज़िशन मार्केट कीमत पर बंद करें?"},ar:{closeAll:"إغلاق الكل",closeAllQ:"إغلاق جميع المراكز بسعر السوق؟"},fr:{closeAll:"Tout fermer",closeAllQ:"Fermer toutes les positions au prix du marché ?"},ru:{closeAll:"Закрыть все",closeAllQ:"Закрыть все позиции по рыночной цене?"},de:{closeAll:"Alle schließen",closeAllQ:"Alle Positionen zum Marktpreis schließen?"},ja:{closeAll:"すべて決済",closeAllQ:"すべてのポジションを成行で決済しますか？"},ko:{closeAll:"모두 종료",closeAllQ:"모든 포지션을 시장가로 종료할까요?"},it:{closeAll:"Chiudi tutte",closeAllQ:"Chiudere tutte le posizioni a prezzo di mercato?"},tr:{closeAll:"Tümünü kapat",closeAllQ:"Tüm pozisyonlar piyasa fiyatından kapatılsın mı?"},vi:{closeAll:"Đóng tất cả",closeAllQ:"Đóng tất cả vị thế theo giá thị trường?"}};
  Object.keys(CAX).forEach(function (l) { Object.assign(TXT[l], CAX[l]); });

  /* ---------- estado ---------- */
  var TFS = { "1m": "1m", "5m": "5m", "15m": "15m", "1h": "1H", "4h": "4H", "1d": "1D", "1w": "1W" };
  var TFMS = { "1m": 60e3, "5m": 300e3, "15m": 900e3, "1h": 3600e3, "4h": 14400e3, "1d": 864e5, "1w": 6048e5 };
  var S = { coin: "BTC", tf: "15m", type: "limit", tif: "Gtc", unit: "usd", cross: true, lev: 10, markets: [], byCoin: {}, book: null, trades: [], candles: [],
    user: null, provider: null, chainId: null, agent: null, acct: null, orders: [], fills: [], builderOk: false, agentOk: false, busy: false, busySide: null,
    query: "", builderActive: false, pct: 0, lastPx: NaN, lastDir: 1, hi24: NaN, lo24: NaN, bookTab: "book", bookView: "both", group: 0,
    pickTab: "all", sort: "vol", sortDir: -1, fav: [], chartOpen: false, wsOk: false, lastBookAt: 0, narrow: false };
  try { var sv = JSON.parse(localStorage.getItem("sx:hl:ui") || "{}"); if (sv.coin) S.coin = sv.coin; if (TFS[sv.tf]) S.tf = sv.tf; if (Array.isArray(sv.fav)) S.fav = sv.fav; if (sv.chartOpen) S.chartOpen = true; } catch (e) {}
  function saveUi() { try { localStorage.setItem("sx:hl:ui", JSON.stringify({ coin: S.coin, tf: S.tf, fav: S.fav, chartOpen: S.chartOpen })); } catch (e) {} }
  function isNarrow() { return window.innerWidth <= 900; }
  S.narrow = isNarrow();
  // deslizamiento maximo de las ordenes a mercado (lo elige cada persona, se recuerda en el navegador)
  S.slip = 3; try { var sl0 = parseFloat(localStorage.getItem("sx:hl:slip")); if (sl0 > 0 && sl0 <= 20) S.slip = sl0; } catch (e) {}
  HL.CFG.slippage = S.slip / 100;

  /* ---------- formato ---------- */
  function num(x) { return x == null || x === "" ? NaN : Number(x); }
  function decOf(px, szDec) { px = Math.abs(num(px)); if (!(px > 0)) return 2; return Math.max(0, Math.min(6 - (szDec || 0), 4 - Math.floor(Math.log10(px)))); }
  function mDec(m) { return m ? decOf(m.mark || m.mid, m.szDecimals) : 2; }
  function fmtN(x, d) { x = num(x); if (!isFinite(x)) return "—"; return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fmtPx(p, m) { m = m || cur(); return fmtN(p, m ? mDec(m) : 2); }
  function fmtUsd(x, d) { return fmtN(x, d == null ? 2 : d); }
  function fmtBig(x) { x = num(x); if (!isFinite(x)) return "—"; var a = Math.abs(x);
    return a >= 1e9 ? (x / 1e9).toFixed(2) + "B" : a >= 1e6 ? (x / 1e6).toFixed(2) + "M" : a >= 1e3 ? (x / 1e3).toFixed(2) + "K" : x.toFixed(2); }
  function fmtPct(x, d) { x = num(x); if (!isFinite(x)) return "—"; return (x >= 0 ? "+" : "") + x.toFixed(d == null ? 2 : d) + "%"; }
  function fmtSz(x, m) { x = num(x); if (!isFinite(x)) return "—"; m = m || cur(); var a = Math.abs(x);
    if (a >= 1e6) return fmtBig(x); return fmtN(x, m ? m.szDecimals : 4); }
  function hms(ms) { var d = new Date(ms); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2) + ":" + ("0" + d.getSeconds()).slice(-2); }
  function dtm(ms) { var d = new Date(ms); return (d.getMonth() + 1 + "").padStart(2, "0") + "-" + (d.getDate() + "").padStart(2, "0") + " " + hms(ms); }
  var CARET = '<svg class="hx-caret" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg>';
  var UP = "#0ecb81", DN = "#f6465d", MAS = [[7, "#f0b90b"], [25, "#d55fd1"], [99, "#7b8cff"]];

  /* iconos de monedas (CC0, servidos desde este mismo sitio); el resto lleva su inicial */
  var ICONS = "aave ada algo atom avax bch bnb bsv btc comp crv dash doge dot etc eth fil icp link ltc neo paxg sand snx sol stx sushi trx uma uni xlm xmr xrp zec zen".split(" ");
  // logos oficiales de cada mercado, guardados en dex-icons (no dependen de ningun servicio externo)
  var ICONP = "0g 2z ace aero aixbt alt anime ape apt ar arb aster avnt axs aztec baby banana bera bigtime bio blur bome bonk brett cake cashcat cc celo cfx chip dydx dym eigen ena ens ethfi fartcoin fet floki fogo gala gas gmt gmx goat gram grass griffain hbar hemi hmstr hype hyper imx init inj io iota jto jup kaito kas layer ldo linea lit lunc manta me mega melania meme merl met mina mnt mon moodeng morpho move near neiro nil not nxpc ondo op ordi pendle pengu people pepe pol polyx pons popcat prove pump purr pyth render resolv rez rsr rune s saga sei shib skr sky soph spx stable stbl strk sui super syrup tao tia tnsr trb trump turbo useless usual virtual vvv w wct wif wld wlfi xai xpl xten ygg zeta zk zora zro".split(" ");
  function icon(coin) {
    var b = String(coin).replace(/^k(?=[A-Z])/, "").toLowerCase();
    if (ICONS.indexOf(b) >= 0) return '<img class="hx-ic" alt="" src="dex-icons/' + b + '.svg">';
    if (ICONP.indexOf(b) >= 0) return '<img class="hx-ic" alt="" loading="lazy" src="dex-icons/' + b + '.png">';
    var h = 0; for (var i = 0; i < b.length; i++) h = (h * 31 + b.charCodeAt(i)) % 360;
    return '<span class="hx-ic hx-ic-l" style="background:hsl(' + h + ',32%,28%)">' + esc(b.charAt(0).toUpperCase()) + "</span>";
  }

  /* ---------- pantalla ---------- */
  var oldGrid = panel.querySelector(".dx-lev-grid"); if (oldGrid) oldGrid.hidden = true;
  document.documentElement.classList.add("hx-on");
  function perpsOn() { document.documentElement.classList.toggle("hx-perps", !panel.hidden); }
  var R = document.createElement("div"); R.className = "hp hx"; panel.appendChild(R);
  var I_CHART = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 19h16"/><path d="M7 15V9"/><path d="M12 15V5"/><path d="M17 15v-4"/></svg>';
  var I_SEARCH = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  R.innerHTML =
    '<div class="hx-bar">' +
      '<button class="hx-pair" type="button" id="hpCoinBtn"><span id="hpIcon"></span><span class="hx-pair-t"><b id="hpCoin">BTC-USDC</b><small id="hpPerpTag"></small></span>' + CARET + '<em id="hpPairChg"></em></button>' +
      '<div class="hx-last" id="hpLast"></div>' +
      '<div class="hx-stats" id="hpStats"></div>' +
      '<button class="hx-ctgl" type="button" id="hpChartTgl">' + I_CHART + "</button>" +
    "</div>" +
    '<div class="hx-picker" id="hpPicker" hidden>' +
      '<div class="hx-pk-top"><label class="hx-pk-search">' + I_SEARCH + '<input id="hpSearch" type="text" autocomplete="off" spellcheck="false"></label><button type="button" class="hx-pk-x" id="hpPickX" aria-label="Close">&times;</button></div>' +
      '<div class="hx-pk-tabs" id="hpPickTabs"></div><div class="hx-pk-head" id="hpPickHead"></div><div class="hx-pk-list" id="hpPickerList"></div>' +
    "</div>" +
    '<div class="hx-grid">' +
      '<section class="hx-chart" id="hpChartSec"><div class="hx-ctool"><div class="hx-tfs" id="hpTfs"></div></div><div class="hx-cbox" id="hpChartBox"><div class="hx-legend" id="hpLegend"></div></div></section>' +
      '<section class="hx-book" id="hpBookSec"><div class="hx-bk-tabs" id="hpBookTabs"></div><div class="hx-bk-tools" id="hpBookTools"></div><div class="hx-bk-cols" id="hpBookCols"></div><div class="hx-bk-body" id="hpBook"></div><div class="hx-ratio" id="hpRatio"></div></section>' +
      '<section class="hx-form" id="hpForm"></section>' +
      '<section class="hx-acct" id="hpAcct"></section>' +
      '<section class="hx-bottom"><div class="hx-tabs" id="hpTabs"></div><div class="hx-table" id="hpTable"></div></section>' +
    "</div>" +
    '<p class="hx-risk" id="hpRisk"></p>' +
    '<div class="hp-modal" id="hpModal" hidden><div class="hp-modal-box"><button type="button" class="hp-x" id="hpModalX" aria-label="Close">&times;</button><div id="hpModalBody"></div></div></div>' +
    '<div class="hp-toast" id="hpToast" hidden></div>';
  var $ = function (id) { return document.getElementById(id); };
  R.classList.toggle("hx-chart-open", S.chartOpen);

  function toast(msg, bad) {
    var el = $("hpToast"); el.textContent = msg; el.className = "hp-toast" + (bad ? " is-bad" : ""); el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, bad ? 9000 : 4500);
  }
  // con una ventana abierta el aviso de cookies se aparta (en telefono tapaba el boton de confirmar) y vuelve al cerrarla
  function modal(html) { $("hpModal").classList.remove("is-wl"); $("hpModalBody").oninput = null; $("hpModalBody").innerHTML = html; $("hpModal").hidden = !html; if (!html) $("hpModalBody").onclick = null; document.documentElement.classList.toggle("hp-mod-on", !!html); }
  $("hpModalX").addEventListener("click", function () { modal(""); });
  $("hpModal").addEventListener("click", function (e) { if (e.target.id === "hpModal") modal(""); });
  (function () { var mr = document.createElement("div"); mr.className = "hx hx-mroot"; document.body.appendChild(mr); mr.appendChild($("hpModal")); })();

  /* render agrupado por cuadro de animacion */
  var dirty = {};
  function schedule(k) {
    dirty[k] = 1; if (schedule.r) return;
    schedule.r = (window.requestAnimationFrame || setTimeout)(function () { schedule.r = 0; var d = dirty; dirty = {};
      if (d.head) renderHead(); if (d.book) renderBook(); if (d.trades && S.bookTab === "trades") renderBook(); if (d.calc) calc(); });
  }

  /* ---------- tiempo real (WebSocket) con respaldo por consultas ---------- */
  var W = { ws: null, subs: {}, retry: 0 };
  var WSURL = HL.CFG.api.replace(/^http/, "ws") + "/ws";
  function wsSend(o) { if (W.ws && W.ws.readyState === 1) { try { W.ws.send(JSON.stringify(o)); } catch (e) {} } }
  function wsSub(key, sub) {
    var old = W.subs[key]; if (old && JSON.stringify(old) === JSON.stringify(sub)) return;
    if (old) wsSend({ method: "unsubscribe", subscription: old });
    W.subs[key] = sub; wsSend({ method: "subscribe", subscription: sub });
  }
  function wsUnsub(key) { var o = W.subs[key]; if (!o) return; delete W.subs[key]; wsSend({ method: "unsubscribe", subscription: o }); }
  /* cuenta en tiempo real: saldo, posiciones, ordenes abiertas y ejecuciones llegan por el WebSocket en cuanto cambian
     (la consulta cada 5 s sigue como respaldo y para la clave de trading y la comision) */
  function subUser() {
    if (!S.user) { wsUnsub("uch"); wsUnsub("uoo"); wsUnsub("ufl"); return; }
    var u = S.user.toLowerCase();
    wsSub("uch", { type: "clearinghouseState", user: u }); wsSub("uoo", { type: "openOrders", user: u }); wsSub("ufl", { type: "userFills", user: u });
  }
  function mine(d) { return d && S.user && String(d.user || "").toLowerCase() === S.user.toLowerCase(); }
  function wsOpen() {
    if (!("WebSocket" in window)) return;
    if (W.ws && W.ws.readyState <= 1) return; // ya hay una conexion abierta o abriendose
    var ws; try { ws = new WebSocket(WSURL); } catch (e) { return; }
    W.ws = ws; W.lastMsg = Date.now(); clearTimeout(W.t);
    ws.onopen = function () { if (W.ws !== ws) return; S.wsOk = true; W.retry = 0; W.lastMsg = Date.now(); Object.keys(W.subs).forEach(function (k) { wsSend({ method: "subscribe", subscription: W.subs[k] }); }); };
    ws.onclose = function () { if (W.ws !== ws) return; S.wsOk = false; W.ws = null; clearTimeout(W.t); W.t = setTimeout(wsOpen, Math.min(15000, 1000 * Math.pow(2, W.retry++))); };
    ws.onerror = function () { try { ws.close(); } catch (e) {} };
    ws.onmessage = function (ev) { W.lastMsg = Date.now(); var d; try { d = JSON.parse(ev.data); } catch (e) { return; } onWs(d.channel, d.data); };
  }
  // reconectar ya (sin esperar el reintento): al volver a la pestana, al desbloquear el telefono o al recuperar internet
  function wsNow() { clearTimeout(W.t); W.retry = 0; if (W.ws && W.ws.readyState !== 1) { var o = W.ws; W.ws = null; S.wsOk = false; try { o.close(); } catch (e) {} } wsOpen(); }
  setInterval(function () { wsSend({ method: "ping" }); }, 10000);
  // libro completo (WebSocket o consulta): se guarda y se le aplica encima el mejor precio si es mas reciente
  function setBook(b) {
    if (!b || !b.levels || b.coin !== S.coin) return;
    var key = JSON.stringify(bookSub()); if (S.book && S.bookKey === key && S.book.time > b.time) return;
    S.book = { coin: b.coin, time: b.time, levels: [b.levels[0] || [], b.levels[1] || []] }; S.bookKey = key; S.lastBookAt = Date.now();
    if (!patchBbo()) schedule("book");
  }
  function patchBbo() {
    var d = S.bbo, bk = S.book; if (!d || !bk || d.coin !== S.coin || bk.coin !== S.coin || groupOpt().ns || !(d.time > bk.time)) return false;
    var b = d.bbo[0], a = d.bbo[1], bids = bk.levels[0], asks = bk.levels[1];
    if (b) { var bp = +b.px; bids = [{ px: b.px, sz: b.sz, n: b.n }].concat(bids.filter(function (x) { return +x.px < bp; })); }
    if (a) { var ap = +a.px; asks = [{ px: a.px, sz: a.sz, n: a.n }].concat(asks.filter(function (x) { return +x.px > ap; })); }
    if (bids[0] && asks[0] && +bids[0].px >= +asks[0].px) return false;
    bk.levels = [bids, asks]; schedule("book"); return true;
  }
  function bookSub() { var g = groupOpt(), s = { type: "l2Book", coin: S.coin }; if (g.ns) s.nSigFigs = g.ns; if (g.mant) s.mantissa = g.mant; return s; }
  function subCoin() {
    wsSub("book", bookSub()); wsSub("trades", { type: "trades", coin: S.coin });
    wsSub("ctx", { type: "activeAssetCtx", coin: S.coin }); wsSub("candle", { type: "candle", coin: S.coin, interval: S.tf });
    wsSub("bbo", { type: "bbo", coin: S.coin });
  }
  /* en la miniatura del cover (iframe) los datos en vivo se pintan como mucho una vez por segundo por canal: se ve igual
     de viva y gasta mucho menos. La terminal real (fuera del iframe) no cambia. */
  var EMB = window.self !== window.top, EMBT = {};
  function onWs(ch, d) {
    if (!d) return;
    if (EMB) { var nwE = Date.now(); if (nwE - (EMBT[ch] || 0) < 1000) return; EMBT[ch] = nwE; }
    if (ch === "l2Book") { if (d.coin !== S.coin) return; setBook(d); }
    else if (ch === "trades") { if (!d.length || d[0].coin !== S.coin) return; addTrades(d); }
    else if (ch === "activeAssetCtx") { var m = S.byCoin[d.coin]; if (!m || !d.ctx) return; applyCtx(m, d.ctx); if (d.coin === S.coin) { schedule("head"); schedule("calc"); } if (posOf(d.coin)) livePos(); }
    else if (ch === "candle") { if (d.s !== S.coin || d.i !== S.tf) return; liveCandle(d); }
    // el mejor precio llega varias veces por segundo: se pinta al instante arriba del libro; si el libro completo tiene
    // mas de 2 s se pide de nuevo (una consulta a la vez, como mucho cada 2 s)
    else if (ch === "allMids") { var md = d.mids || {}; Object.keys(md).forEach(function (c) { var m = S.byCoin[c]; if (m) m.mid = num(md[c]); }); if (MKH) MKH(); }
    else if (ch === "bbo") {
      if (d.coin !== S.coin || !d.bbo) return; S.bbo = d; patchBbo();
      if (visible() && Date.now() - S.lastBookAt > 2000 && Date.now() - (S.bookAskAt || 0) > 2000) loadBook();
    }
    else if (ch === "clearinghouseState") { if (!mine(d) || (d.dex && d.dex !== "") || !d.clearinghouseState) return; S.acct = d.clearinghouseState; S.wsAcctAt = Date.now(); renderTable(); renderAcct(); updateSubmit(); }
    else if (ch === "openOrders") { if (!mine(d) || (d.dex && d.dex !== "")) return; setOrders(d.orders || [], false); renderTable(); updateSubmit(); }
    else if (ch === "userFills") {
      if (!mine(d) || d.isSnapshot || !d.fills || !d.fills.length) return;
      var seen = {}; S.fills.forEach(function (f) { seen[f.tid + ":" + f.oid] = 1; });
      var nw = d.fills.filter(function (f) { return !seen[f.tid + ":" + f.oid]; });
      S.fills = nw.concat(S.fills).sort(function (a, b) { return b.time - a.time; }).slice(0, 60);
      fillToast(nw);
      if (tableTab === "hist") renderTable();
    }
  }
  // agrupa las ejecuciones nuevas por orden y avisa (precio medio y tamano total)
  function fillToast(list) {
    var g = {}, last = null;
    list.forEach(function (f) {
      if (!S.byCoin[f.coin] || Date.now() - num(f.time) > 120000) return;
      var k = f.oid; if (!g[k]) g[k] = { coin: f.coin, side: f.side, sz: 0, ntl: 0, liq: false };
      g[k].sz += num(f.sz); g[k].ntl += num(f.sz) * num(f.px); if (f.liquidation) g[k].liq = true; last = g[k];
    });
    if (!last || !(last.sz > 0)) return; var m = S.byCoin[last.coin];
    toast((last.liq ? t("liqd") + " · " : "") + (last.side === "B" ? t("fillB") : t("fillS")) + " · " + fmtSz(last.sz, m) + " " + last.coin + " @ " + fmtPx(last.ntl / last.sz, m), last.liq);
  }
  function applyCtx(m, c) {
    m.mark = num(c.markPx); if (isFinite(num(c.midPx))) m.mid = num(c.midPx); m.oracle = num(c.oraclePx); m.prev = num(c.prevDayPx);
    m.vol = num(c.dayNtlVlm); m.funding = num(c.funding); m.oi = num(c.openInterest) * m.mark;
  }
  function addTrades(arr) {
    var seen = {}; S.trades.forEach(function (x) { seen[x.tid] = 1; });
    arr.forEach(function (x) { if (!seen[x.tid]) S.trades.push(x); });
    S.trades.sort(function (a, b) { return b.time - a.time || b.tid - a.tid; }); S.trades = S.trades.slice(0, 80);
    var p = num(S.trades[0].px); if (isFinite(S.lastPx) && p !== S.lastPx) S.lastDir = p > S.lastPx ? 1 : -1; S.lastPx = p;
    if (isFinite(S.hi24) && p > S.hi24) S.hi24 = p; if (isFinite(S.lo24) && p < S.lo24) S.lo24 = p;
    schedule("trades"); schedule("book"); schedule("head");
  }

  /* ---------- mercados ---------- */
  async function loadMarkets() {
    var r = await HL.info({ type: "metaAndAssetCtxs" }), u = r[0].universe, c = r[1], list = [];
    u.forEach(function (m, i) {
      if (m.isDelisted) return;
      var x = c[i] || {}, o = { coin: m.name, asset: i, szDecimals: m.szDecimals, maxLev: m.maxLeverage, onlyIsolated: !!m.onlyIsolated, mid: NaN };
      applyCtx(o, x); list.push(o);
    });
    S.markets = list; S.byCoin = {}; list.forEach(function (m) { S.byCoin[m.coin] = m; });
    if (!S.byCoin[S.coin]) S.coin = "BTC";
    renderHead(); if (!$("hpPicker").hidden) renderPicker();
    if (!$("hpAmt")) { renderForm(); renderBookFrame(); } else calc();
    livePos();
  }
  function cur() { return S.byCoin[S.coin]; }
  function lastPx() { var m = cur(); return isFinite(S.lastPx) ? S.lastPx : m ? (m.mid || m.mark) : NaN; }
  function countdown() { var s = 3600 - Math.floor(Date.now() / 1000) % 3600; return ("0" + Math.floor(s / 3600)).slice(-2) + ":" + ("0" + Math.floor(s % 3600 / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2); }
  function renderHead() {
    var m = cur(); if (!m) return;
    var lp = lastPx(), ch = m.prev ? (lp / m.prev - 1) * 100 : NaN, abs = lp - m.prev, cls = ch >= 0 ? "up" : "dn";
    $("hpIcon").innerHTML = icon(m.coin); $("hpCoin").textContent = m.coin + "-USDC"; $("hpPerpTag").textContent = t("perpetual") + " · " + m.maxLev + "x";
    $("hpPairChg").textContent = fmtPct(ch); $("hpPairChg").className = cls;
    $("hpLast").innerHTML = '<b class="' + (S.lastDir >= 0 ? "up" : "dn") + '">' + fmtPx(lp) + "</b><span>" + t("markPx") + " " + fmtPx(m.mark) + "</span>";
    var st = [
      [t("chg"), '<span class="' + cls + '">' + (isFinite(abs) ? (abs >= 0 ? "+" : "") + fmtPx(abs) : "—") + " " + fmtPct(ch) + "</span>", ""],
      [t("mark"), fmtPx(m.mark), "m"], [t("index"), fmtPx(m.oracle), ""],
      [t("fundingCd"), '<span class="' + (m.funding >= 0 ? "up" : "dn") + '">' + fmtPct(m.funding * 100, 4) + '</span> / <span class="hx-cd">' + countdown() + "</span>", "m"],
      [t("high"), fmtPx(S.hi24), ""], [t("low"), fmtPx(S.lo24), ""], [t("vol") + " (USDC)", fmtBig(m.vol), ""], [t("oi") + " (USDC)", fmtBig(m.oi), ""]];
    $("hpStats").innerHTML = st.map(function (s) { return '<div class="' + s[2] + '"><span>' + s[0] + "</span><b>" + s[1] + "</b></div>"; }).join("");
    // el titulo de la pestana queda fijo (no cambia con el precio)
  }

  /* selector de mercados */
  function renderPicker() {
    var q = S.query.trim().toUpperCase();
    $("hpPickTabs").innerHTML = [["fav", "★ " + t("favorites")], ["all", t("all")]].map(function (x) {
      return '<button type="button" data-pt="' + x[0] + '" class="' + (S.pickTab === x[0] ? "is-on" : "") + '">' + x[1] + "</button>"; }).join("");
    var cols = [["coin", t("symbol")], ["px", t("lastPx")], ["chg", t("chg")], ["vol", t("vol")]];
    $("hpPickHead").innerHTML = cols.map(function (c) { return '<button type="button" data-sort="' + c[0] + '" class="' + (S.sort === c[0] ? "is-on" : "") + '">' + c[1] +
      (S.sort === c[0] ? (S.sortDir < 0 ? " ↓" : " ↑") : "") + "</button>"; }).join("");
    var list = S.markets.filter(function (m) { return (!q || m.coin.toUpperCase().indexOf(q) >= 0) && (S.pickTab !== "fav" || S.fav.indexOf(m.coin) >= 0); });
    var key = { coin: function (m) { return m.coin; }, px: function (m) { return m.mark; }, chg: function (m) { return m.prev ? m.mark / m.prev - 1 : 0; }, vol: function (m) { return m.vol; } }[S.sort];
    list.sort(function (a, b) { var x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : 0) * S.sortDir; });
    if (!list.length) { $("hpPickerList").innerHTML = '<p class="hx-empty">' + (S.pickTab === "fav" && !q ? t("noFav") : t("noMarkets")) + "</p>"; return; }
    $("hpPickerList").innerHTML = list.slice(0, 220).map(function (m) {
      var ch = m.prev ? (m.mark / m.prev - 1) * 100 : 0, f = S.fav.indexOf(m.coin) >= 0;
      return '<div class="hx-pk-row' + (m.coin === S.coin ? " is-cur" : "") + '" data-coin="' + esc(m.coin) + '"><span class="hx-pk-sym"><i class="hx-star' + (f ? " on" : "") + '" data-star="' + esc(m.coin) + '">★</i>' + icon(m.coin) +
        "<b>" + esc(m.coin) + "<small>-USDC</small></b><em>" + m.maxLev + "x</em></span><span>" + fmtPx(m.mark, m) + '</span><span class="' + (ch >= 0 ? "up" : "dn") + '">' + fmtPct(ch) +
        "</span><span>" + fmtBig(m.vol) + "</span></div>";
    }).join("");
  }
  function openPicker(on) {
    var p = $("hpPicker"); p.hidden = !on; R.classList.toggle("hx-pk-open", on);
    if (on) { $("hpSearch").value = ""; S.query = ""; $("hpSearch").placeholder = t("search"); renderPicker(); if (!isNarrow()) $("hpSearch").focus(); }
  }
  $("hpCoinBtn").addEventListener("click", function () { openPicker($("hpPicker").hidden); });
  $("hpPickX").addEventListener("click", function () { openPicker(false); });
  $("hpSearch").addEventListener("input", function (e) { S.query = e.target.value; renderPicker(); });
  $("hpPicker").addEventListener("click", function (e) {
    var st = e.target.closest("[data-star]");
    if (st) { var c = st.dataset.star, i = S.fav.indexOf(c); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(c); saveUi(); renderPicker(); return; }
    var pt = e.target.closest("[data-pt]"); if (pt) { S.pickTab = pt.dataset.pt; renderPicker(); return; }
    var so = e.target.closest("[data-sort]"); if (so) { var k = so.dataset.sort; if (S.sort === k) S.sortDir = -S.sortDir; else { S.sort = k; S.sortDir = k === "coin" ? 1 : -1; } renderPicker(); return; }
    var row = e.target.closest("[data-coin]"); if (row) setCoin(row.dataset.coin);
  });
  document.addEventListener("click", function (e) {
    if ($("hpPicker").hidden) return;
    var path = e.composedPath ? e.composedPath() : [e.target];
    if (path.indexOf($("hpPicker")) >= 0 || path.indexOf($("hpCoinBtn")) >= 0) return;
    openPicker(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { openPicker(false); if (!$("hpModal").hidden) modal(""); } });
  function setCoin(c) {
    openPicker(false); if (!S.byCoin[c]) return;
    S.coin = c; saveUi(); S.book = null; S.bbo = null; S.trades = []; S.candles = []; S.lastPx = NaN; S.lastDir = 1; S.hi24 = S.lo24 = NaN; S.pct = 0; S.group = 0;
    var px = $("hpPx"); if (px) px.value = "";
    var am = $("hpAmt"); if (am) am.value = "";
    renderHead(); renderBookFrame(); renderBook(); renderForm(); loadCandles(true); loadBook(); load24h(); subCoin();
  }

  /* ---------- maximo y minimo de 24 h ---------- */
  async function load24h() {
    var coin = S.coin, end = Date.now();
    try { var c = await HL.info({ type: "candleSnapshot", req: { coin: coin, interval: "15m", startTime: end - 864e5, endTime: end } });
      if (coin !== S.coin || !c.length) return;
      S.hi24 = Math.max.apply(null, c.map(function (k) { return +k.h; })); S.lo24 = Math.min.apply(null, c.map(function (k) { return +k.l; })); renderHead(); } catch (e) {}
  }

  /* ---------- grafico profesional (TradingView Lightweight Charts) ---------- */
  var LW = window.LightweightCharts, chart = null, cS = null, vS = null, maS = [], hovering = false;
  function tLocal(ms) { return Math.floor(ms / 1000) - new Date(ms).getTimezoneOffset() * 60; }
  function initChart() {
    if (!LW || chart) return;
    chart = LW.createChart($("hpChartBox"), {
      autoSize: true,
      layout: { attributionLogo: false, background: { type: "solid", color: "transparent" }, textColor: "#848e9c", fontSize: 11, fontFamily: "'IBM Plex Sans', system-ui, sans-serif" },
      grid: { vertLines: { color: "rgba(255,255,255,0.035)" }, horzLines: { color: "rgba(255,255,255,0.035)" } },
      crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: "#5e6673", width: 1, style: 3, labelBackgroundColor: "#2b2f36" }, horzLine: { color: "#5e6673", width: 1, style: 3, labelBackgroundColor: "#2b2f36" } },
      rightPriceScale: { borderColor: "#1c1f24", scaleMargins: { top: isNarrow() ? 0.2 : 0.1, bottom: 0.24 } },
      timeScale: { borderColor: "#1c1f24", timeVisible: true, secondsVisible: false, rightOffset: 8, barSpacing: 8, minBarSpacing: 2 },
      localization: { priceFormatter: function (p) { return fmtPx(p); } },
      handleScale: { axisPressedMouseMove: { time: true, price: true } }
    });
    cS = chart.addCandlestickSeries({ upColor: UP, downColor: DN, borderVisible: false, wickUpColor: UP, wickDownColor: DN, priceLineVisible: true, priceLineStyle: 2, lastValueVisible: true });
    vS = chart.addHistogramSeries({ priceFormat: { type: "volume" }, priceScaleId: "vol", lastValueVisible: false, priceLineVisible: false });
    chart.priceScale("vol").applyOptions({ scaleMargins: { top: 0.8, bottom: 0 }, visible: false });
    maS = MAS.map(function (x) { return chart.addLineSeries({ color: x[1], lineWidth: 1, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false }); });
    chart.subscribeCrosshairMove(function (p) {
      if (!p || p.time == null || !p.point || p.point.x < 0) { hovering = false; legend(); return; }
      hovering = true; var i = S.cIdx ? S.cIdx[p.time] : null; legend(i == null ? null : i);
    });
    /* indicadores y dibujo (dex-ta.js): protegido, si falla el grafico sigue igual */
    try { if (window.SXTA) window.SXTA.attach("perps", { LW: LW, chart: chart, series: cS, hasVol: true, box: $("hpChartBox"), tool: $("hpTfs").parentNode, legend: $("hpLegend"),
      candles: function () { return S.candles; }, toT: tLocal, key: function () { return S.coin; }, tfMs: function () { return TFMS[S.tf]; }, fmt: fmtPx }); } catch (e) {}
  }
  function bar(k) { return { time: tLocal(k.t), open: k.o, high: k.h, low: k.l, close: k.c }; }
  function vbar(k) { return { time: tLocal(k.t), value: k.v, color: k.c >= k.o ? "rgba(14,203,129,0.42)" : "rgba(246,70,93,0.42)" }; }
  function maAt(n, i) { if (i < n - 1) return NaN; var s = 0; for (var j = i - n + 1; j <= i; j++) s += S.candles[j].c; return s / n; }
  function maData(n) { var out = [], s = 0, C = S.candles; for (var i = 0; i < C.length; i++) { s += C[i].c; if (i >= n) s -= C[i - n].c; if (i >= n - 1) out.push({ time: tLocal(C[i].t), value: s / n }); } return out; }
  function indexCandles() { S.cIdx = {}; S.candles.forEach(function (k, i) { S.cIdx[tLocal(k.t)] = i; }); }
  function setChartData(fit) {
    initChart(); if (!chart) return;
    var m = cur(), d = mDec(m);
    cS.applyOptions({ priceFormat: { type: "price", precision: d, minMove: Math.pow(10, -d) } });
    indexCandles(); cS.setData(S.candles.map(bar)); vS.setData(S.candles.map(vbar));
    MAS.forEach(function (x, j) { maS[j].setData(maData(x[0])); });
    if (fit && S.candles.length) { var n = S.candles.length; chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, n - (isNarrow() ? 70 : 130)), to: n + 6 }); }
    legend();
    try { if (window.SXTA) window.SXTA.data("perps"); } catch (e) {}
  }
  function liveCandle(d) {
    if (!chart || !S.candles.length) return;
    var k = { t: d.t, o: +d.o, h: +d.h, l: +d.l, c: +d.c, v: +d.v }, C = S.candles, last = C[C.length - 1];
    if (k.t === last.t) C[C.length - 1] = k; else if (k.t > last.t) { C.push(k); S.cIdx[tLocal(k.t)] = C.length - 1; } else return;
    cS.update(bar(k)); vS.update(vbar(k));
    var i = C.length - 1; MAS.forEach(function (x, j) { var v = maAt(x[0], i); if (isFinite(v)) maS[j].update({ time: tLocal(k.t), value: v }); });
    if (!hovering) legend();
    try { if (window.SXTA) window.SXTA.live("perps"); } catch (e) {}
  }
  function legend(i) {
    var C = S.candles; if (!C.length) { $("hpLegend").innerHTML = ""; return; }
    if (i == null) i = C.length - 1; var k = C[i], cls = k.c >= k.o ? "up" : "dn", ch = (k.c / k.o - 1) * 100;
    $("hpLegend").innerHTML = '<div class="hx-lg1"><span>' + esc(S.coin) + "-USDC · " + TFS[S.tf] + "</span>" +
      ["O", "H", "L", "C"].map(function (x, j) { return "<span>" + x + ' <b class="' + cls + '">' + fmtPx([k.o, k.h, k.l, k.c][j]) + "</b></span>"; }).join("") +
      '<b class="' + cls + '">' + fmtPct(ch) + "</b></div>" +
      '<div class="hx-lg2">' + MAS.map(function (x) { return '<span style="color:' + x[1] + '">MA(' + x[0] + ") " + fmtPx(maAt(x[0], i)) + "</span>"; }).join("") + "</div>";
  }
  $("hpTfs").innerHTML = Object.keys(TFS).map(function (k) { return '<button type="button" data-tf="' + k + '">' + TFS[k] + "</button>"; }).join("");
  $("hpTfs").addEventListener("click", function (e) { var b = e.target.closest("[data-tf]"); if (!b) return; S.tf = b.dataset.tf; saveUi(); markTf(); S.candles = []; loadCandles(true); wsSub("candle", { type: "candle", coin: S.coin, interval: S.tf }); });
  function markTf() { [].forEach.call($("hpTfs").children, function (b) { b.classList.toggle("is-on", b.dataset.tf === S.tf); }); }
  markTf();
  async function loadCandles(fit) {
    var coin = S.coin, tf = S.tf, end = Date.now(), start = end - TFMS[tf] * 600;
    try { var c = await HL.info({ type: "candleSnapshot", req: { coin: coin, interval: tf, startTime: start, endTime: end } });
      if (coin !== S.coin || tf !== S.tf) return;
      S.candles = c.map(function (k) { return { t: k.t, o: +k.o, h: +k.h, l: +k.l, c: +k.c, v: +k.v }; }); setChartData(fit); } catch (e) {}
  }
  $("hpChartTgl").addEventListener("click", function () { S.chartOpen = !S.chartOpen; saveUi(); R.classList.toggle("hx-chart-open", S.chartOpen); });

  /* ---------- libro de ordenes y operaciones ---------- */
  function groupOpts() {
    var m = cur(); if (!m) return [{ ns: null, mant: null, tick: 1 }];
    var px = m.mid || m.mark, e = Math.floor(Math.log10(px)), full = Math.pow(10, -mDec(m)), o = [{ ns: null, mant: null, tick: full }];
    [[5, 2], [5, 5], [4, null], [3, null], [2, null]].forEach(function (a) {
      var tick = Math.pow(10, e + 1 - a[0]) * (a[1] || 1);
      if (tick > full * 1.0001 && !o.some(function (x) { return Math.abs(x.tick - tick) < tick * 1e-6; })) o.push({ ns: a[0], mant: a[1], tick: tick });
    });
    return o;
  }
  function groupOpt() { var o = groupOpts(); return o[Math.min(S.group, o.length - 1)]; }
  function tickLbl(x) { var d = Math.max(0, -Math.floor(Math.log10(x) + 1e-9)); return x.toFixed(d); }
  var VIEW_I = {
    both: '<svg viewBox="0 0 16 16" width="16" height="16"><rect x="1" y="2" width="5" height="5" fill="#f6465d"/><rect x="1" y="9" width="5" height="5" fill="#0ecb81"/><rect x="8" y="2" width="7" height="2" fill="#848e9c"/><rect x="8" y="6" width="7" height="2" fill="#848e9c"/><rect x="8" y="10" width="7" height="2" fill="#848e9c"/></svg>',
    bids: '<svg viewBox="0 0 16 16" width="16" height="16"><rect x="1" y="2" width="5" height="12" fill="#0ecb81"/><rect x="8" y="2" width="7" height="2" fill="#848e9c"/><rect x="8" y="6" width="7" height="2" fill="#848e9c"/><rect x="8" y="10" width="7" height="2" fill="#848e9c"/></svg>',
    asks: '<svg viewBox="0 0 16 16" width="16" height="16"><rect x="1" y="2" width="5" height="12" fill="#f6465d"/><rect x="8" y="2" width="7" height="2" fill="#848e9c"/><rect x="8" y="6" width="7" height="2" fill="#848e9c"/><rect x="8" y="10" width="7" height="2" fill="#848e9c"/></svg>'
  };
  try { S.bookUsd = localStorage.getItem("sx:hl:bu") === "1"; } catch (e) {}
  function renderBookFrame() {
    var m = cur(); if (!m) return; var narrow = isNarrow(); if (narrow) S.bookTab = "book";
    $("hpBookTabs").innerHTML = [["book", t("orderBook")], ["trades", t("trades")]].map(function (x) {
      return '<button type="button" data-bt="' + x[0] + '" class="' + (S.bookTab === x[0] ? "is-on" : "") + '">' + x[1] + "</button>"; }).join("");
    var o = groupOpts(); if (S.group >= o.length) S.group = 0;
    $("hpBookTools").innerHTML = '<div class="hx-views">' + ["both", "bids", "asks"].map(function (v) { return '<button type="button" data-view="' + v + '" class="' + (S.bookView === v ? "is-on" : "") + '" aria-label="' + v + '">' + VIEW_I[v] + "</button>"; }).join("") +
      '</div><label class="hx-grp"><select id="hpGroup">' + o.map(function (x, i) { return '<option value="' + i + '"' + (i === S.group ? " selected" : "") + ">" + tickLbl(x.tick) + "</option>"; }).join("") + "</select>" + CARET + "</label>";
    $("hpBookTools").hidden = S.bookTab === "trades";
    var c = esc(m.coin), u = S.bookUsd ? "USDC" : c, ub = '<button type="button" class="hx-bu" data-bu="1">' + u + " ⇅</button>";
    $("hpBookCols").innerHTML = S.bookTab === "trades"
      ? "<span>" + t("price") + " (USDC)</span><span>" + t("size") + " (" + c + ")</span><span>" + t("time") + "</span>"
      : narrow ? "<span>" + t("price") + "<br><small>(USDC)</small></span><span>" + t("amountCoin") + "<br><small>" + ub + "</small></span>"
      : "<span>" + t("price") + " (USDC)</span><span>" + t("size") + " " + ub + "</span><span>" + t("total") + " (" + u + ")</span>";
    R.classList.toggle("hx-bk-trades", S.bookTab === "trades");
  }
  $("hpBookSec").addEventListener("click", function (e) {
    var bt = e.target.closest("[data-bt]"); if (bt) { S.bookTab = bt.dataset.bt; renderBookFrame(); renderBook(); return; }
    var v = e.target.closest("[data-view]"); if (v) { S.bookView = v.dataset.view; renderBookFrame(); renderBook(); return; }
    if (e.target.closest("[data-bu]")) { S.bookUsd = !S.bookUsd; try { localStorage.setItem("sx:hl:bu", S.bookUsd ? "1" : "0"); } catch (e2) {} renderBookFrame(); renderBook(); return; }
    var r = e.target.closest("[data-px]"); if (!r) return;
    if (S.type !== "limit") { S.type = "limit"; renderForm(); }
    var i = $("hpPx"); if (i) { i.value = r.dataset.px; calc(); }
  });
  $("hpBookSec").addEventListener("change", function (e) { if (e.target.id === "hpGroup") { S.group = +e.target.value; S.book = null; renderBook(); wsSub("book", bookSub()); loadBook(); } });
  async function loadBook() {
    if (S.bookBusy) return; S.bookBusy = true; S.bookAskAt = Date.now();
    var coin = S.coin, s = bookSub();
    try { var b = await HL.info(s); if (coin === S.coin && JSON.stringify(s) === JSON.stringify(bookSub())) setBook(b); } catch (e) {}
    S.bookBusy = false;
  }
  var I_UP = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  var I_DN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>';
  function renderBook() {
    var m = cur(), body = $("hpBook"); if (!m || !body) return;
    var narrow = isNarrow(), dec = Math.max(mDec(m), Math.max(0, -Math.floor(Math.log10(groupOpt().tick) + 1e-9)));
    if (S.bookTab === "trades" && !narrow) {
      body.innerHTML = '<div class="hx-trd">' + S.trades.slice(0, 60).map(function (x) {
        return '<div class="hx-lv ' + (x.side === "B" ? "b" : "a") + '" data-px="' + x.px + '"><span>' + fmtN(x.px, dec) + "</span><span>" + fmtSz(x.sz, m) + "</span><span>" + hms(x.time) + "</span></div>"; }).join("") + "</div>";
      $("hpRatio").innerHTML = ""; return;
    }
    if (!S.book) { body.innerHTML = '<div class="hx-bk-load"></div>'; $("hpRatio").innerHTML = ""; return; }
    var H = body.clientHeight || (narrow ? 380 : 560), rowH = narrow ? 23 : 20, midH = narrow ? 50 : 44;
    var nBoth = Math.max(5, Math.floor((H - midH) / 2 / rowH)), nOne = Math.max(8, Math.floor((H - midH) / rowH));
    if (narrow) nBoth = Math.min(nBoth, 9);
    var nA = S.bookView === "bids" ? 0 : S.bookView === "asks" ? nOne : nBoth, nB = S.bookView === "asks" ? 0 : S.bookView === "bids" ? nOne : nBoth;
    var lv = S.book.levels, max = 0;
    // tamano en moneda o en USDC (se cambia tocando la columna, como en la referencia)
    var bu = !!S.bookUsd, fz = function (v) { return bu ? fmtN(v, v >= 100 ? 0 : 2) : fmtSz(v, m); };
    function rows(a, n) { var c = 0; return a.slice(0, n).map(function (x) { var z = bu ? +x.sz * +x.px : +x.sz; c += z; if (c > max) max = c; return { px: x.px, sz: z, cum: c }; }); }
    var A = rows(lv[1], nA), B = rows(lv[0], nB);
    function row(x, cls) {
      return '<div class="hx-lv ' + cls + '" data-px="' + x.px + '"><i style="width:' + (max ? x.cum / max * 100 : 0).toFixed(1) + '%"></i><span>' + fmtN(x.px, dec) + "</span><span>" + fz(x.sz) + "</span>" +
        (narrow ? "" : "<span>" + fz(x.cum) + "</span>") + "</div>"; }
    var lp = lastPx(), up = S.lastDir >= 0;
    body.innerHTML = '<div class="hx-asks">' + A.slice().reverse().map(function (x) { return row(x, "a"); }).join("") + "</div>" +
      '<div class="hx-mid" data-px="' + (isFinite(lp) ? lp : "") + '"><b class="' + (up ? "up" : "dn") + '">' + fmtPx(lp) + (up ? I_UP : I_DN) + "</b><span>" + fmtPx(m.mark) + "</span></div>" +
      '<div class="hx-bids">' + B.map(function (x) { return row(x, "b"); }).join("") + "</div>";
    var sb = 0, sa = 0; lv[0].slice(0, 20).forEach(function (x) { sb += +x.sz; }); lv[1].slice(0, 20).forEach(function (x) { sa += +x.sz; });
    var pb = sb + sa > 0 ? sb / (sb + sa) * 100 : 50;
    $("hpRatio").innerHTML = '<span class="up">' + t("ratioB") + " " + pb.toFixed(2) + '%</span><div><i style="width:' + pb.toFixed(1) + '%"></i></div><span class="dn">' + (100 - pb).toFixed(2) + "% " + t("ratioS") + "</span>";
  }

  /* ---------- formulario ---------- */
  function avail() { return S.acct ? Math.max(0, num(S.acct.withdrawable)) : 0; }
  function renderForm() {
    var m = cur(); if (!m) return;
    var amt = $("hpAmt") ? $("hpAmt").value : "", px = $("hpPx") ? $("hpPx").value : "", red = $("hpReduce") ? $("hpReduce").checked : false;
    var tpv = $("hpTp") ? $("hpTp").value : "", slv = $("hpSl") ? $("hpSl").value : "", tps = S.tpsl && !red && (S.type === "limit" || S.type === "market");
    if (m.onlyIsolated) S.cross = false;
    S.lev = Math.min(Math.max(1, S.lev), m.maxLev);
    var lim = S.type === "limit", pro = /^(stopMkt|stopLim|scale|twap)$/.test(S.type), unit = S.unit === "usd" ? "USDC" : esc(m.coin);
    var trv = $("hpTrig") ? $("hpTrig").value : "", scs = $("hpScS") ? $("hpScS").value : "", sce = $("hpScE") ? $("hpScE").value : "", scn = $("hpScN") ? $("hpScN").value : "5";
    function inp(id, lbl, v, u) { return '<div class="hx-in" data-focus="' + id + '"><span class="hx-in-l">' + lbl + '</span><input id="' + id + '" inputmode="decimal" autocomplete="off" value="' + esc(v) + '"><span class="hx-in-u">' + (u == null ? "USDC" : u) + "</span></div>"; }
    var pxBlock = S.type === "stopMkt" ? inp("hpTrig", t("trigPx"), trv)
      : S.type === "stopLim" ? inp("hpTrig", t("trigPx"), trv) + inp("hpPx", t("limPx"), px)
      : S.type === "scale" ? inp("hpScS", t("startPx"), scs) + inp("hpScE", t("endPx"), sce) + inp("hpScN", t("nOrders"), scn, "")
      : S.type === "twap" ? inp("hpTwM", t("runTime"), $("hpTwM") ? $("hpTwM").value : "30", t("minutes")) +
        '<div class="hx-opts hx-twr"><label class="hx-check"><input type="checkbox" id="hpTwR"' + ($("hpTwR") && $("hpTwR").checked ? " checked" : "") + "><span>" + t("randomize") + "</span></label></div>"
      : null;
    if (lim && !px && isFinite(lastPx())) px = String(HL.roundPx(lastPx(), m.szDecimals));
    $("hpForm").innerHTML =
      '<div class="hx-chips"><button type="button" data-chip="mg">' + (S.cross ? t("cross") : t("isolated")) + CARET + '</button><button type="button" data-chip="lev">' + S.lev + "x" + CARET + "</button></div>" +
      '<div class="hx-otabs"><button type="button" data-type="limit" class="' + (S.type === "limit" ? "is-on" : "") + '">' + t("limit") + '</button><button type="button" data-type="market" class="' + (S.type === "market" ? "is-on" : "") + '">' + t("market") + "</button>" +
        '<label class="hx-pro' + (pro ? " is-on" : "") + '"><select id="hpPro" aria-label="' + t("pro") + '"><option value="">' + t("pro") + "</option>" +
        [["stopMkt", t("stopMkt")], ["stopLim", t("stopLim")], ["scale", t("scale")], ["twap", t("twap")]].map(function (o) { return '<option value="' + o[0] + '"' + (S.type === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" + CARET + "</label></div>" +
      '<div class="hx-avbl"><span>' + t("avbl") + '</span><b id="hpAvbl">— USDC</b><button type="button" class="hx-plus" data-dep="1" aria-label="' + t("depositBtn") + '"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>' +
      (pxBlock ? pxBlock : lim
        ? '<div class="hx-in" data-focus="hpPx"><span class="hx-in-l">' + t("priceLbl") + '</span><input id="hpPx" inputmode="decimal" autocomplete="off" value="' + esc(px) + '"><button type="button" class="hx-in-b" data-bbo="1">' + t("bbo") + '</button><span class="hx-in-u">USDC</span></div>'
        : '<div class="hx-in is-dis"><span class="hx-in-l">' + t("priceLbl") + '</span><span class="hx-in-v">' + t("mktPrice") + '</span><button type="button" class="hx-in-b" data-slip="1" title="' + t("slipTitle") + '">' + S.slip + '%</button><span class="hx-in-u">USDC</span></div>') +
      '<div class="hx-in" data-focus="hpAmt"><span class="hx-in-l">' + t("sizeLbl") + '</span><input id="hpAmt" inputmode="decimal" autocomplete="off" value="' + esc(amt) + '"><button type="button" class="hx-in-unit" data-unit="1">' + unit + CARET + "</button></div>" +
      '<div class="hx-slider"><div class="hx-track"><i id="hpFill" style="width:' + S.pct + '%"></i></div><input type="range" id="hpPct" min="0" max="100" step="1" value="' + S.pct + '" aria-label="%"><div class="hx-dots">' +
        [0, 25, 50, 75, 100].map(function (v) { return '<button type="button" data-pct="' + v + '" class="' + (S.pct >= v ? "on" : "") + '" style="left:' + v + '%" aria-label="' + v + '%"></button>'; }).join("") +
      '</div></div><div class="hx-pcts">' + [0, 25, 50, 75, 100].map(function (v) { return '<span style="left:' + v + '%">' + v + "%</span>"; }).join("") + "</div>" +
      '<div class="hx-opts"><label class="hx-check"><input type="checkbox" id="hpReduce"' + (red ? " checked" : "") + "><span>" + t("reduce") + "</span></label>" +
        (lim ? '<label class="hx-tif"><select id="hpTif"><option value="Gtc"' + (S.tif === "Gtc" ? " selected" : "") + '>GTC</option><option value="Ioc"' + (S.tif === "Ioc" ? " selected" : "") + '>IOC</option><option value="Alo"' + (S.tif === "Alo" ? " selected" : "") + ">" + t("postOnly") + "</option></select>" + CARET + "</label>" : "") +
      "</div>" +
      (S.type === "limit" || S.type === "market" ? '<div class="hx-opts hx-opts2"><label class="hx-check"><input type="checkbox" id="hpTpslC"' + (tps ? " checked" : "") + (red ? " disabled" : "") + "><span>" + t("tpsl") + "</span></label></div>" : "") +
      (tps ? '<div class="hx-tpsl"><div class="hx-in hx-in-s" data-focus="hpTp"><span class="hx-in-l">TP</span><input id="hpTp" inputmode="decimal" autocomplete="off" value="' + esc(tpv) + '"><span class="hx-in-u" id="hpTpP"></span></div>' +
        '<div class="hx-in hx-in-s" data-focus="hpSl"><span class="hx-in-l">SL</span><input id="hpSl" inputmode="decimal" autocomplete="off" value="' + esc(slv) + '"><span class="hx-in-u" id="hpSlP"></span></div></div>' : "") +
      '<div class="hx-acts" id="hpActs"></div>' +
      '<div class="hx-feeln" id="hpFee"></div>';
    updateSubmit(); tpslHint();
  }
  // TP/SL del formulario: muestra la distancia en % desde el precio de la orden
  function tpslHint() {
    var a = $("hpTpP"), b = $("hpSlP"); if (!a || !b) return; var ref = S.type === "market" ? lastPx() : orderPx();
    [[a, num($("hpTp").value)], [b, num($("hpSl").value)]].forEach(function (x) { x[0].textContent = x[1] > 0 && ref > 0 ? fmtPct((x[1] / ref - 1) * 100) : "%"; });
  }
  function setPct(v) {
    S.pct = Math.max(0, Math.min(100, Math.round(v)));
    var maxN = avail() * S.lev * 0.98, p = orderPx(), m = cur(), am = $("hpAmt");
    if (am) am.value = S.pct > 0 && maxN > 0 ? (S.unit === "usd" ? (maxN * S.pct / 100).toFixed(2) : String(HL.roundSz(maxN * S.pct / 100 / p, m.szDecimals))) : "";
    paintPct(); calc();
  }
  function paintPct() {
    if ($("hpPct")) $("hpPct").value = S.pct; if ($("hpFill")) $("hpFill").style.width = S.pct + "%";
    [].forEach.call(document.querySelectorAll(".hx-dots button"), function (b) { b.classList.toggle("on", S.pct >= +b.dataset.pct); });
  }
  $("hpForm").addEventListener("click", function (e) {
    var f = e.target.closest("[data-focus]"); if (f && e.target.tagName !== "BUTTON" && !e.target.closest("button")) { var inp = $(f.dataset.focus); if (inp && e.target !== inp) inp.focus(); }
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.type) { if (S.type !== b.dataset.type) { S.type = b.dataset.type; renderForm(); } }
    else if (b.dataset.pct != null && b.dataset.pct !== "") setPct(+b.dataset.pct);
    else if (b.dataset.bbo) { var bk = S.book && S.book.levels; var best = bk && bk[0][0] && bk[1][0] ? (+bk[0][0].px + +bk[1][0].px) / 2 : lastPx(); if ($("hpPx") && isFinite(best)) { $("hpPx").value = String(HL.roundPx(best, cur().szDecimals)); calc(); } }
    else if (b.dataset.unit) { var m = cur(), am = $("hpAmt"), v = num(am.value), p = orderPx();
      if (v > 0 && p > 0) am.value = S.unit === "usd" ? String(HL.roundSz(v / p, m.szDecimals)) : (v * p).toFixed(2);
      S.unit = S.unit === "usd" ? "coin" : "usd"; b.innerHTML = (S.unit === "usd" ? "USDC" : esc(m.coin)) + CARET; calc(); }
    else if (b.dataset.slip) slipModal();
    else if (b.dataset.chip === "lev") levModal();
    else if (b.dataset.chip === "mg") mgModal();
    else if (b.dataset.dep) openDeposit();
    else if (b.dataset.act) act(b.dataset.act);
  });
  $("hpForm").addEventListener("input", function (e) {
    if (e.target.id === "hpPct") return setPct(+e.target.value);
    if (e.target.id === "hpAmt") { S.pct = 0; paintPct(); }
    calc(); tpslHint();
  });
  $("hpForm").addEventListener("change", function (e) { if (e.target.id === "hpPro") { if (e.target.value) { S.type = e.target.value; renderForm(); } return; } if (e.target.id === "hpTif") S.tif = e.target.value; else if (e.target.id === "hpReduce") { if (S.tpsl) renderForm(); else calc(); } else if (e.target.id === "hpTpslC") { S.tpsl = e.target.checked; renderForm(); } });
  function slipModal() {
    modal("<h3>" + t("slipTitle") + '</h3><p class="hx-mnote">' + t("slipNote") + "</p>" +
      '<div class="hx-levq hx-mpct">' + [0.5, 1, 2, 3, 5, 8].map(function (v) { return '<button type="button" data-sv="' + v + '" class="' + (v === S.slip ? "on" : "") + '">' + v + "%</button>"; }).join("") + "</div>" +
      '<div class="hx-in"><span class="hx-in-l">' + t("slip") + '</span><input id="hpSlipI" inputmode="decimal" autocomplete="off" value="' + S.slip + '"><span class="hx-in-u">%</span></div>' +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpSlipGo">' + t("confirm") + "</button>");
    $("hpModalBody").onclick = function (e) {
      var c = e.target.closest("button"); if (!c) return;
      if (c.dataset.sv) { $("hpSlipI").value = c.dataset.sv; [].forEach.call($("hpModalBody").querySelectorAll("[data-sv]"), function (x) { x.classList.toggle("on", x === c); }); return; }
      if (c.id !== "hpSlipGo") return; var v = num($("hpSlipI").value); if (!(v >= 0.1 && v <= 20)) return toast(t("slip") + ": 0.1-20 %", true);
      S.slip = Math.round(v * 10) / 10; HL.CFG.slippage = S.slip / 100; try { localStorage.setItem("sx:hl:slip", String(S.slip)); } catch (e2) {}
      modal(""); renderForm();
    };
  }
  var LEVQ = [1, 2, 3, 5, 10, 15, 20, 25, 40, 50]; // botones rapidos de apalancamiento (solo los que permite cada mercado)
  function levModal() {
    var m = cur(); if (!m) return;
    modal("<h3>" + t("setLev") + '</h3><div class="hx-levbig"><button type="button" id="hpLevMinus">−</button><b id="hpLevV">' + S.lev + 'x</b><button type="button" id="hpLevPlus">+</button></div>' +
      '<input type="range" id="hpLev" min="1" max="' + m.maxLev + '" value="' + S.lev + '" class="hx-levrange"><div class="hx-ticks"><span>1x</span><span>' + Math.round(m.maxLev / 4) + "x</span><span>" + Math.round(m.maxLev / 2) + "x</span><span>" + Math.round(m.maxLev * 3 / 4) + "x</span><span>" + m.maxLev + "x</span></div>" +
      '<div class="hx-levq">' + LEVQ.filter(function (x) { return x <= m.maxLev; }).concat(LEVQ.indexOf(m.maxLev) < 0 ? [m.maxLev] : []).map(function (x) { return '<button type="button" data-lq="' + x + '" class="' + (x === S.lev ? "on" : "") + '">' + x + "x</button>"; }).join("") + "</div>" +
      '<button type="button" class="hp-submit" id="hpLevOk">' + t("confirm") + "</button>");
    var v = S.lev, paint = function () { $("hpLevV").textContent = v + "x"; $("hpLev").value = v; [].forEach.call(document.querySelectorAll("#hpModalBody [data-lq]"), function (b) { b.classList.toggle("on", +b.dataset.lq === v); }); };
    $("hpModalBody").onclick = function (e) { var q = e.target.closest("[data-lq]"); if (q) { v = Math.min(m.maxLev, +q.dataset.lq); paint(); } };
    $("hpLev").oninput = function (e) { v = +e.target.value; paint(); };
    $("hpLevMinus").onclick = function () { v = Math.max(1, v - 1); paint(); };
    $("hpLevPlus").onclick = function () { v = Math.min(m.maxLev, v + 1); paint(); };
    $("hpLevOk").onclick = function () { S.lev = v; modal(""); renderForm(); };
  }
  function mgModal() {
    var m = cur(); if (!m) return;
    modal("<h3>" + t("chooseMargin") + '</h3><div class="hx-mg">' +
      '<button type="button" data-m="cross" class="' + (S.cross ? "is-on" : "") + '"' + (m.onlyIsolated ? " disabled" : "") + "><b>" + t("cross") + "</b><span>" + t("crossInfo") + "</span></button>" +
      '<button type="button" data-m="iso" class="' + (!S.cross ? "is-on" : "") + '"><b>' + t("isolated") + "</b><span>" + t("isoInfo") + "</span></button></div>");
    $("hpModalBody").onclick = function (e) { var b = e.target.closest("[data-m]"); if (!b || b.disabled) return; S.cross = b.dataset.m === "cross"; modal(""); renderForm(); };
  }
  function orderPx() {
    var m = cur(), v = function (id) { var p = num(($(id) || {}).value); return isFinite(p) && p > 0 ? p : NaN; };
    if (S.type === "limit") return v("hpPx");
    if (S.type === "stopMkt") return v("hpTrig");
    if (S.type === "stopLim") return isFinite(v("hpPx")) ? v("hpPx") : v("hpTrig");
    if (S.type === "scale") { var a = v("hpScS"), z = v("hpScE"); return isFinite(a) && isFinite(z) ? (a + z) / 2 : NaN; }
    return m ? (m.mid || m.mark) : NaN;
  }
  function orderSz(px) { var m = cur(), v = num(($("hpAmt") || {}).value); if (!(v > 0) || !(px > 0)) return 0; return HL.roundSz(S.unit === "usd" ? v / px : v, m.szDecimals); }
  function estLiq(side, sz, px, lev, mmr) {
    var m = cur(), a = S.acct, p = posOf(S.coin), iso = !S.cross || (p && p.leverage && p.leverage.type === "isolated");
    if (iso || !a || !a.crossMarginSummary) return px * (1 - side * (1 / lev - mmr));
    var mk = m.mark || px, old = p ? num(p.szi) : 0, nw = old + side * sz, av = num(a.crossMarginSummary.accountValue);
    var other = Math.max(0, num(a.crossMaintenanceMarginUsed) - Math.abs(old) * mk * mmr);
    if (!nw) return NaN;
    return (old * mk + side * sz * px + other - av) / (nw - Math.abs(nw) * mmr);
  }
  function calc() {
    var m = cur(); if (!m || !$("hpAvbl")) return;
    var px = orderPx(), lev = S.lev, sz = orderSz(px), av = avail(), mmr = 1 / (2 * m.maxLev), red = ($("hpReduce") || {}).checked;
    $("hpAvbl").textContent = (S.user && S.acct ? fmtUsd(av) : "—") + " USDC";
    var maxTxt = S.user && S.acct ? (S.unit === "usd" ? fmtUsd(av * lev) + " USDC" : (px > 0 ? fmtSz(av * lev / px, m) : "—") + " " + m.coin) : "—";
    var cost = sz > 0 ? fmtUsd(sz * px / lev) + " USDC" : "—";
    [["L", 1], ["S", -1]].forEach(function (s) {
      var liq = sz > 0 && !red ? estLiq(s[1], sz, px, lev, mmr) : NaN, a = $("hpLiq" + s[0]), c = $("hpCost" + s[0]), x = $("hpMax" + s[0]);
      if (a) a.textContent = isFinite(liq) && liq > 0 ? fmtPx(liq) : "—"; if (c) c.textContent = cost; if (x) x.textContent = maxTxt;
    });
    $("hpFee").innerHTML = "<span>" + t("tradeFee") + "</span><b>" + (S.builderActive ? "0.095%" : "0.045%") + "</b>";
  }

  /* ---------- wallet ---------- */
  var WALLETS = [];
  window.addEventListener("eip6963:announceProvider", function (e) { var d = e.detail; if (d && d.info && !WALLETS.some(function (w) { return w.info.uuid === d.info.uuid; })) WALLETS.push(d); });
  window.dispatchEvent(new Event("eip6963:requestProvider"));
  /* ---------- eleccion de wallet: lo mismo que staking ----------
     Telefono dentro del navegador de una wallet: conecta directa. Telefono en Chrome o Safari: abre esta pagina
     dentro de la app de la wallet (sin alertas), o WalletConnect para Tangem, Ledger Live, Safe... Ordenador:
     extensiones detectadas, WalletConnect con QR, enlaces oficiales para instalar y copiar el enlace para el telefono.
     La sesion de WalletConnect del DEX va en su propio almacenamiento (prefijo sx-dex-wc:), separada de la de
     staking aunque compartan dominio. */
  var UA = navigator.userAgent || "", MOVIL = /Android|iPhone|iPad|iPod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), ANDROID = /Android/i.test(UA);
  var enc = encodeURIComponent, RABBY = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2028%2028%22%3E%3Cg%20clip-path%3D%22url(%23a)%22%3E%3Cpath%20fill%3D%22%238697FF%22%20d%3D%22M28%200H0v28h28V0Z%22%2F%3E%3Cpath%20fill%3D%22url(%23b)%22%20d%3D%22M22.54%2015.078c.677-1.514-2.673-5.744-5.874-7.506-2.017-1.365-4.12-1.178-4.545-.579-.935%201.316%203.094%202.43%205.788%203.731-.58.252-1.125.703-1.446%201.28-1.004-1.096-3.209-2.04-5.796-1.28-1.743.513-3.191%201.721-3.751%203.546a1.097%201.097%200%201%200-.445%202.1c.112%200%20.463-.075.463-.075l5.612.041c-2.244%203.56-4.018%204.081-4.018%204.698s1.697.45%202.335.22c3.05-1.1%206.327-4.531%206.89-5.519%202.36.295%204.345.33%204.786-.657Z%22%2F%3E%3Cpath%20fill%3D%22url(%23c)%22%20fill-rule%3D%22evenodd%22%20d%3D%22m17.885%2010.713.025.01c.125-.049.105-.233.07-.378-.078-.333-1.438-1.676-2.715-2.277-1.743-.82-3.025-.777-3.212-.398.356.726%201.998%201.408%203.714%202.12.723.3%201.46.606%202.118.923Z%22%20clip-rule%3D%22evenodd%22%2F%3E%3Cpath%20fill%3D%22url(%23d)%22%20fill-rule%3D%22evenodd%22%20d%3D%22M15.701%2018.036a10.296%2010.296%200%200%200-1.2-.37c.482-.862.583-2.138.128-2.945-.639-1.133-1.44-1.736-3.304-1.736-1.024%200-3.783.346-3.832%202.648-.005.242%200%20.464.017.667l5.036.037a17.264%2017.264%200%200%201-1.871%202.483c.669.172%201.221.316%201.728.448.48.125.92.24%201.38.357a21.003%2021.003%200%200%200%201.918-1.59Z%22%20clip-rule%3D%22evenodd%22%2F%3E%3Cpath%20fill%3D%22url(%23e)%22%20d%3D%22M6.848%2016.063c.206%201.75%201.2%202.435%203.232%202.638%202.032.203%203.197.067%204.749.208%201.296.118%202.453.778%202.882.55.386-.205.17-.947-.347-1.423-.67-.617-1.597-1.046-3.229-1.199.325-.89.234-2.138-.27-2.817-.731-.982-2.079-1.426-3.785-1.232-1.782.202-3.49%201.08-3.232%203.275Z%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22b%22%20x1%3D%2210.464%22%20x2%3D%2222.394%22%20y1%3D%2213.737%22%20y2%3D%2217.12%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%23fff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22c%22%20x1%3D%2220.386%22%20x2%3D%2211.779%22%20y1%3D%2213.509%22%20y2%3D%224.879%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%237258DC%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23797DEA%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22d%22%20x1%3D%2215.94%22%20x2%3D%227.673%22%20y1%3D%2218.337%22%20y2%3D%2213.584%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%237461EA%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23BFC2FF%22%20stop-opacity%3D%220%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22e%22%20x1%3D%2211.177%22%20x2%3D%2216.765%22%20y1%3D%2213.648%22%20y2%3D%2220.749%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%23fff%22%2F%3E%3Cstop%20offset%3D%22.984%22%20stop-color%3D%22%23D5CEFF%22%2F%3E%3C%2FlinearGradient%3E%3CclipPath%20id%3D%22a%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M0%200h28v28H0z%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E", LINK_ICO = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2028%22%3E%3Crect%20width%3D%2228%22%20height%3D%2228%22%20fill%3D%22%2313213d%22%2F%3E%3Cpath%20d%3D%22M12.2%2015.8l3.6-3.6M11%2013.4l-1.6%201.6a2.6%202.6%200%200%200%203.6%203.6l1.6-1.6M17%2014.6l1.6-1.6a2.6%202.6%200%200%200-3.6-3.6L13.4%2011%22%20fill%3D%22none%22%20stroke%3D%22%234d8dff%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E";
  function aqui(conTab) { var tb = document.querySelector("#dexTabs .dx-tab.is-active"); return location.origin + location.pathname + (conTab === false ? "" : tb && tb.dataset.tab === "trade" ? "#trade" : "#perps"); }
  // enlace oficial de Binance Wallet (iPhone) para abrir esta web en su navegador; en Android se copia el enlace
  function binanceLink() { var bnc = "bnc://app.binance.com/mp/app?appId=yFK5FCqYprrXDiVFbhyRx7&startPagePath=" + btoa("/pages/browser/index") + "&startPageQuery=" + btoa("url=" + aqui(false) + "&defaultChainId=1"); return "https://app.binance.com/en/download?_dp=" + btoa(bnc); }
  var PHANTOM = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2028%2028%22%3E%3Crect%20width%3D%2228%22%20height%3D%2228%22%20fill%3D%22%23ab9ff2%22%2F%3E%3Cpath%20d%3D%22M7%2021.5V13a7%207%200%200%201%2014%200v8.5l-2.33-1.75-2.34%201.75L14%2019.75l-2.33%201.75-2.34-1.75z%22%20fill%3D%22%23fff%22%2F%3E%3Cellipse%20cx%3D%2211.6%22%20cy%3D%2213.2%22%20rx%3D%221.15%22%20ry%3D%221.7%22%20fill%3D%22%23ab9ff2%22%2F%3E%3Cellipse%20cx%3D%2216.4%22%20cy%3D%2213.2%22%20rx%3D%221.15%22%20ry%3D%221.7%22%20fill%3D%22%23ab9ff2%22%2F%3E%3C%2Fsvg%3E", UNI_ICO = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2228%22%20height%3D%2228%22%20fill%3D%22none%22%3E%3Cpath%20fill%3D%22%23FFD8EA%22%20d%3D%22M0%200h28v28H0z%22%2F%3E%3Cg%20fill%3D%22%23FF007A%22%20clip-path%3D%22url(%23a)%22%3E%3Cpath%20d%3D%22M9.635%206.068c-.255-.039-.266-.043-.145-.06.23-.035.773.012%201.148.099.874.202%201.67.722%202.519%201.646l.225.246.323-.051c1.36-.213%202.741-.044%203.899.477.319.144.821.43.882.503.022.024.058.173.082.335.086.557.044.982-.13%201.301-.096.173-.101.228-.037.377a.367.367%200%200%200%20.334.206c.287%200%20.597-.454.74-1.086l.056-.252.113.126c.62.685%201.106%201.618%201.189%202.282l.021.174-.103-.158a1.966%201.966%200%200%200-.59-.604c-.415-.268-.855-.36-2.017-.42-1.05-.053-1.645-.141-2.234-.329-1.003-.32-1.508-.744-2.699-2.27-.53-.678-.855-1.053-1.18-1.354-.74-.687-1.466-1.047-2.396-1.187v-.001Z%22%2F%3E%3Cpath%20d%3D%22M18.725%207.581c.026-.453.088-.753.216-1.026.028-.07.063-.136.104-.198a.69.69%200%200%201-.049.178c-.092.266-.108.629-.043%201.052.081.536.126.613.706%201.192.273.272.589.613.704.761l.21.267-.21-.191c-.255-.233-.841-.69-.972-.755-.086-.042-.1-.042-.153.01-.05.048-.06.12-.068.461-.01.532-.084.873-.263%201.213-.096.187-.111.147-.025-.062.066-.155.072-.224.072-.739%200-1.033-.127-1.283-.864-1.707a8.169%208.169%200%200%200-.684-.346%202.614%202.614%200%200%201-.334-.16c.02-.02.74.185%201.029.293.431.163.502.183.555.164.034-.013.051-.113.068-.407h.001Zm-8.595%201.77c-.517-.696-.838-1.764-.768-2.563l.02-.247.119.02c.222.04.603.179.783.286.49.29.703.673.918%201.657.064.288.147.613.185.725.061.178.294.592.483.862.136.194.046.286-.255.26-.46-.04-1.083-.46-1.485-1Zm7.965%205.182c-2.42-.95-3.273-1.777-3.273-3.17%200-.206.007-.374.016-.374.008%200%20.102.067.208.151.491.384%201.04.548%202.563.765.896.128%201.398.231%201.864.382%201.48.478%202.392%201.449%202.61%202.773.063.384.028%201.104-.076%201.484-.082.3-.329.84-.394.861-.019.007-.037-.061-.04-.154-.025-.496-.283-.98-.715-1.343-.49-.412-1.15-.741-2.763-1.375Zm-1.699.396a4.13%204.13%200%200%200-.117-.5l-.062-.18.115.127c.16.173.285.396.391.693.082.227.09.294.09.662%200%20.361-.011.437-.087.64-.104.3-.28.572-.51.794-.443.44-1.011.683-1.833.784-.142.018-.557.047-.922.066-.922.046-1.529.144-2.073.33a.446.446%200%200%201-.156.036c-.021-.021.35-.237.656-.381.431-.204.861-.315%201.825-.47.475-.078.968-.173%201.093-.21%201.178-.352%201.784-1.263%201.59-2.39Z%22%2F%3E%3Cpath%20d%3D%22M17.506%2016.855c-.321-.675-.396-1.327-.22-1.935.02-.067.05-.119.068-.119a.64.64%200%200%201%20.169.09c.149.097.445.261%201.237.682.988.527%201.553.934%201.936%201.4.335.407.542.872.643%201.438.057.32.023%201.093-.061%201.416-.266%201.018-.882%201.818-1.764%202.285a2.129%202.129%200%200%201-.258.124c-.013%200%20.035-.116.104-.259.297-.605.331-1.193.107-1.848-.138-.401-.418-.89-.982-1.718-.657-.96-.817-1.218-.979-1.556Zm-9.095%203.644c.9-.742%202.016-1.267%203.036-1.43a4.85%204.85%200%200%201%201.575.06c.652.163%201.235.528%201.538.962.296.425.423.794.556%201.618.052.324.109.651.125.724.1.427.293.768.532.939.38.272%201.037.29%201.682.044a.853.853%200%200%201%20.21-.064c.023.023-.301.235-.53.347-.27.141-.572.213-.879.208-.59%200-1.08-.294-1.49-.891a7.027%207.027%200%200%201-.402-.784c-.431-.961-.644-1.253-1.145-1.575-.437-.28-1-.329-1.424-.126-.556.266-.71.96-.312%201.4.187.189.43.313.695.354a.75.75%200%200%200%20.589-.174.728.728%200%200%200%20.251-.551c0-.29-.114-.453-.4-.581-.392-.172-.812.029-.81.388%200%20.153.069.249.226.32.1.044.103.046.02.03-.358-.073-.442-.496-.154-.776.347-.336%201.064-.188%201.31.272.103.194.115.578.025.81-.203.52-.79.793-1.387.644-.407-.102-.571-.211-1.06-.703-.852-.856-1.182-1.023-2.408-1.21l-.237-.035.268-.22Z%22%2F%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M4.418%205.179c2.842%203.368%204.8%204.757%205.017%205.05.18.243.112.462-.195.632a1.899%201.899%200%200%201-.699.191c-.2%200-.269-.075-.269-.075-.115-.106-.18-.088-.773-1.116A176.911%20176.911%200%200%200%205.968%207.56c-.044-.04-.042-.04%201.448%202.564.24.543.047.741.047.819%200%20.157-.044.24-.242.457-.332.36-.48.765-.587%201.604-.12.94-.456%201.604-1.39%202.741-.545.666-.635.787-.773%201.056-.174.338-.221.527-.24.952a2.9%202.9%200%200%200%20.16%201.174c.122.378.252.626.582%201.125.285.43.448.75.448.876%200%20.099.019.099.461.001%201.054-.232%201.91-.64%202.392-1.142.298-.311.367-.482.37-.907.002-.277-.008-.336-.085-.496-.125-.26-.353-.477-.855-.813-.66-.44-.942-.794-1.018-1.28-.065-.4.01-.682.373-1.427.377-.773.47-1.103.535-1.88.04-.503.096-.701.244-.861.155-.166.293-.222.676-.272.623-.084%201.018-.24%201.343-.534a1.14%201.14%200%200%200%20.421-.869l.014-.28-.16-.179C9.563%209.34%204.036%204.667%204%204.667c-.007%200%20.18.23.418.512Zm1.325%2013.086a.486.486%200%200%200-.157-.652c-.203-.133-.522-.069-.522.103%200%20.053.03.092.098.125.114.058.122.122.032.254s-.082.248.02.328c.168.126.404.057.529-.158ZM10.683%2012c-.29.086-.575.389-.664.706-.053.194-.022.534.058.638.13.169.255.213.596.212.665-.004%201.243-.283%201.311-.632.054-.286-.2-.68-.55-.855a1.33%201.33%200%200%200-.75-.07Zm.78.593c.102-.143.057-.296-.118-.4-.331-.199-.835-.035-.835.272%200%20.153.262.32.502.32.16%200%20.38-.093.45-.192Z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3CclipPath%20id%3D%22a%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M4%204h19v20H4z%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E", MAGIC = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20800%22%3E%3Cpath%20fill%3D%22%23070B34%22%20d%3D%22M0%200h800v800H0V0Z%22%2F%3E%3Cpath%20fill%3D%22%23F20074%22%20d%3D%22M231.256%20270.826c6.298%205.742%2012.37%2011.679%2018.372%2017.727%201.706%201.719%203.415%203.435%205.126%205.15%203.626%203.637%207.249%207.28%2010.871%2010.922%204.21%204.234%208.423%208.467%2012.64%2012.696a3711.51%203711.51%200%200%201%205.004%205.036c4.85%204.872%209.737%209.63%2014.966%2014.098%202.918%202.554%205.608%205.322%208.312%208.1l3.558%203.61c1.836%201.866%203.669%203.735%205.497%205.608%201.787%201.83%203.584%203.65%205.382%205.47l1.651%201.707c2.724%202.741%204.57%204.333%208.365%205.05l.734-1.621c1.595-2.998%203.529-5.698%205.516-8.442l1.317-1.83c6.075-8.42%2012.26-16.76%2018.433-25.107%206.876-9.303%2013.737-18.614%2020.5-28l3.203-4.426c2.323-3.212%204.619-6.442%206.906-9.68l3.641-5.082%201.643-2.357C398.88%20271.161%20405.78%20265.175%20416%20263c6.03-.458%2012.045-.442%2018.09-.436l5.501-.03c4.963-.027%209.926-.034%2014.889-.036%203.106-.002%206.211-.008%209.317-.016%2010.848-.028%2021.697-.04%2032.545-.038%2010.09.002%2020.18-.03%2030.27-.077%208.682-.04%2017.364-.055%2026.047-.054%205.177.001%2010.354-.007%2015.53-.04%204.872-.028%209.743-.028%2014.615-.007%201.78.004%203.56-.003%205.34-.022%2013.189-.126%2022.483%201.918%2032.856%2010.756%206.503%208.896%209.049%2017.009%208%2028-1.775%208.755-6.222%2015.257-13%2021-9.275%205.858-17.307%207.139-28.044%207.205l-3.018.03c-3.279.032-6.558.057-9.836.081l-6.835.063c-5.988.055-11.975.105-17.962.153-6.114.05-12.227.106-18.34.161-11.988.108-23.977.21-35.965.307%201.582%204.258%203.412%206.822%206.562%2010.125%203.477%203.721%206.803%207.469%2010%2011.437%202.84%203.522%205.75%206.921%208.813%2010.25%2011.073%2012.241%2021.22%2023.89%2020.96%2041.313C541.12%20413.541%20535.777%20421.368%20529%20429a2133.148%202133.148%200%200%200-3.877%204.614c-3.867%204.609-7.792%209.169-11.717%2013.73-1.998%202.324-3.99%204.655-5.98%206.988a734.91%20734.91%200%200%201-2.83%203.29%20629.636%20629.636%200%200%200-3.846%204.503l-2.203%202.57c-1.919%202.396-1.919%202.396-1.547%206.305l3.919.011c12.211.037%2024.423.095%2036.634.173%206.277.04%2012.554.072%2018.832.087%206.062.015%2012.125.05%2018.187.097%202.308.015%204.617.023%206.925.024%203.244.002%206.486.03%209.73.062l2.865-.015c9.907.153%2018.67%203.665%2025.943%2010.463%206.05%206.248%208.278%2011.894%209.402%2020.41-1.286%2010.845-4.897%2019.44-12.812%2026.938-7.221%204.814-13.075%206.868-21.783%206.897l-2.187.011c-2.42.011-4.839.015-7.259.019l-5.204.02c-5.7.02-11.399.031-17.098.041l-5.895.013c-9.235.019-18.47.033-27.705.041-10.643.01-21.287.036-31.93.077-8.237.03-16.473.045-24.71.048-4.914.002-9.828.011-14.743.036-4.629.024-9.258.028-13.887.018-1.692%200-3.383.005-5.075.02-12.98.1-25.384-.966-35.149-10.491-6.527-7.416-8.571-13.407-8.355-23.332%201.817-18.754%2019.567-36.96%2030.355-51.668l3.371-4.617a1435.342%201435.342%200%200%201%2021.036-28.003%20650.426%20650.426%200%200%200%203.733-4.912c1.3-1.726%202.622-3.437%203.958-5.135l2-2.642%201.832-2.365c1.365-2.323%201.365-2.323.394-4.949-1.717-3.083-3.949-5.488-6.387-8.002-4.373-4.637-8.474-9.404-12.472-14.371-3.562-4.34-7.253-8.564-10.949-12.79-2.92-3.346-5.773-6.72-8.516-10.214-2.647.368-3.807.803-5.7%202.74l-1.698%202.283-1.93%202.565-2.047%202.787-2.148%202.873c-2.171%202.909-4.326%205.829-6.477%208.752l-1.856%202.517a3757.548%203757.548%200%200%200-6.852%209.315c-5.018%206.836-10.158%2013.575-15.313%2020.308-4.561%205.967-9.04%2011.99-13.479%2018.047-1.682%202.28-3.365%204.557-5.049%206.835a431.272%20431.272%200%200%200-3.748%205.208c-5.08%206.879-11.178%2011.166-19.703%2012.77-13.241%201.017-21.832-1.495-32-10-4.004-3.73-7.818-7.657-11.65-11.56a1716%201716%200%200%200-5.802-5.875%206465.8%206465.8%200%200%201-16.478-16.687c-3.366-3.42-6.742-6.83-10.123-10.233a924.386%20924.386%200%200%201-3.842-3.902%20915.74%20915.74%200%200%200-5.362-5.422l-1.59-1.643c-3.357-3.341-3.357-3.341-8.153-3.678l-.007%201.909c-.06%2015.358-.135%2030.717-.229%2046.076-.045%207.427-.084%2014.855-.11%2022.282-.023%206.477-.057%2012.955-.103%2019.432-.024%203.427-.042%206.853-.049%2010.28-.01%203.834-.037%207.668-.07%2011.503l.005%203.405c-.153%2012.885-3.972%2022.247-12.562%2031.8-8.35%207.736-16.863%2010.148-27.998%209.958-6.545-.337-11.53-1.729-16.877-5.645l-1.938-1.246c-6.44-4.678-9.604-12.38-12.062-19.754-.1-2.88-.143-5.735-.14-8.614l-.01-2.699c-.008-2.996-.01-5.992-.011-8.988l-.015-6.43c-.013-5.833-.02-11.666-.024-17.5l-.012-10.931c-.013-11.4-.023-22.8-.027-34.2-.004-13.161-.022-26.322-.05-39.483-.023-10.17-.033-20.341-.034-30.512-.001-6.075-.007-12.15-.025-18.225-.016-5.718-.018-11.435-.01-17.153.001-2.096-.003-4.192-.013-6.287-.013-2.868-.007-5.734.004-8.602l-.025-2.496c.089-10.505%204.101-19.22%2011.244-26.86%2014.024-13.103%2034.533-13.23%2049.404-1.194Z%22%2F%3E%3C%2Fsvg%3E", RONIN = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20fill%3D%22none%22%3E%3Cpath%20fill%3D%22url(%23a)%22%20d%3D%22M0%200h100v100H0z%22%2F%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M75.984%2037.962V21.32A8.32%208.32%200%200%200%2067.667%2013h-35.35A8.316%208.316%200%200%200%2024%2021.32v48.286a8.32%208.32%200%200%200%203.12%206.49l12.87%2010.338a1.04%201.04%200%200%200%201.695-.811v-34.14a1.04%201.04%200%200%201%201.04-1.04h9.357a6.237%206.237%200%200%201%206.238%206.24v28.94a1.04%201.04%200%200%200%201.69.811l12.87-10.338a8.32%208.32%200%200%200%203.12-6.49V54.603a8.32%208.32%200%200%200-8.317-8.32%208.316%208.316%200%200%200%208.301-8.321m-23.912%204.16h-9.358a1.04%201.04%200%200%201-1.04-1.04V22.36a1.04%201.04%200%200%201%201.04-1.04H57.27a1.04%201.04%200%200%201%201.04%201.04v13.52a6.24%206.24%200%200%201-6.238%206.241%22%2F%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%22-3%22%20x2%3D%22104%22%20y1%3D%22103%22%20y2%3D%220%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%230606B7%22%2F%3E%3Cstop%20offset%3D%22.625%22%20stop-color%3D%22%23137CCA%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2318A5D1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2320A8D0%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3C%2Fsvg%3E";
  // telefono: las mismas apps y en el mismo orden que staking. uni: Uniswap Wallet conecta por WalletConnect (uniswap://wc?uri=)
  var WAPPS = [
    { n: "MetaMask", logo: "metaMask", url: function (u) { return "https://metamask.app.link/dapp/" + u.replace(/^https?:\/\//, ""); } },
    { n: "Uniswap Wallet", icon: UNI_ICO, uni: true },
    { n: "Phantom", icon: PHANTOM, url: function (u) { return "https://phantom.app/ul/browse/" + enc(u) + "?ref=" + enc(location.origin); } },
    { n: "Trust Wallet", logo: "trust", url: function (u) { return "https://link.trustwallet.com/open_url?coin_id=60&url=" + enc(u); } },
    { n: "Binance Wallet", logo: "binance", url: ANDROID ? null : binanceLink, bn: ANDROID },
    { n: "Coinbase Wallet", logo: "coinbase", url: function (u) { return "https://go.cb-w.com/dapp?cb_url=" + enc(u); } },
    { n: "OKX Wallet", logo: "okx", url: function (u) { return "https://www.okx.com/download?deeplink=" + enc("okx://wallet/dapp/url?dappUrl=" + enc(u)); } },
    { n: "Bitget Wallet", logo: "bitget", url: function (u) { return "https://bkcode.vip?action=dapp&url=" + enc(u); } },
    { n: "TokenPocket", logo: "tokenPocket", url: function (u) { return "tpdapp://open?params=" + enc(JSON.stringify({ url: u, chain: "ETH", source: "Sectora" })); } },
    { n: "imToken", logo: "imToken", url: function (u) { return "imtokenv2://navigate/DappView?url=" + enc(u); } },
    { n: "Rainbow", logo: "rainbow", url: function (u) { return "https://rnbwapp.com/dapp?url=" + enc(u); } },
    { n: "Rabby", icon: RABBY, url: function (u) { return "https://go.rabby.io/mobile/index.html?_cmd=open-dapp&dapp=" + enc(u); } },
    { n: "Magic Eden", icon: MAGIC, url: function (u) { return "magiceden://browser/" + enc(u); } },
    { n: "Ronin Wallet", icon: RONIN, url: function (u) { return "roninwallet://in_app_browser?url=" + enc(u); } }
  ];
  // ordenador: las mismas que staking (sin web: app del telefono, se copia el enlace)
  var WINST = [
    { n: "MetaMask", logo: "metaMask", m: /metamask/i, web: "https://metamask.io/download/" },
    { n: "Uniswap Wallet", icon: UNI_ICO, m: /uniswap/i, web: "https://wallet.uniswap.org/" },
    { n: "Phantom", icon: PHANTOM, m: /phantom/i, web: "https://phantom.com/download" },
    { n: "Trust Wallet", logo: "trust", m: /trust/i, web: "https://trustwallet.com/download" },
    { n: "Binance Wallet", logo: "binance", m: /binance/i, web: "https://www.binance.com/en/web3wallet" },
    { n: "Coinbase Wallet", logo: "coinbase", m: /coinbase/i, web: "https://www.coinbase.com/wallet/downloads" },
    { n: "OKX Wallet", logo: "okx", m: /okx/i, web: "https://www.okx.com/web3" },
    { n: "Bitget Wallet", logo: "bitget", m: /bitget/i, web: "https://web3.bitget.com/" },
    { n: "TokenPocket", logo: "tokenPocket", m: /tokenpocket/i },
    { n: "imToken", logo: "imToken", m: /imtoken/i },
    { n: "Rainbow", logo: "rainbow", m: /rainbow/i, web: "https://rainbow.me/download" },
    { n: "Rabby", icon: RABBY, m: /rabby/i, web: "https://rabby.io/" }
  ];
  var JS = {};
  function loadJs(src, ready) {
    if (ready()) return Promise.resolve();
    if (!JS[src]) JS[src] = new Promise(function (ok, bad) { var sc = document.createElement("script"); sc.src = src; sc.onload = function () { ready() ? ok() : bad(new Error(src)); }; sc.onerror = function () { delete JS[src]; bad(new Error(src)); }; document.head.appendChild(sc); });
    return JS[src];
  }
  // logos: los mismos de staking (data URI con comillas: siempre por propiedad del DOM, nunca en innerHTML)
  var wIcons = [];
  function wRow(tag, attrs, src, logo, name, sub, extra) {
    var ii = wIcons.push({ src: src || "", logo: logo || "" }) - 1;
    return "<" + tag + ' class="hx-wr"' + attrs + '><span class="hx-wi" data-ii="' + ii + '">' + esc(String(name).charAt(0)) + '</span><span class="hx-wt"><b>' + esc(name) + "</b><small>" + esc(sub) + "</small>" + (extra || "") + "</span>" + (extra ? "" : '<i class="hx-wgo" aria-hidden="true">→</i>') + "</" + tag + ">";
  }
  function wPaint() {
    var LG = window.SECTORA_WALLET_LOGOS || {};
    [].forEach.call($("hpModalBody").querySelectorAll("span.hx-wi[data-ii]"), function (sp) {
      var d = wIcons[+sp.dataset.ii], u = d && (d.src || LG[d.logo]); if (!u || !/^data:image\/|^https:\/\//.test(u)) return;
      var im = document.createElement("img"); im.className = "hx-wi"; im.alt = ""; im.width = 28; im.height = 28; im.src = u; sp.replaceWith(im);
    });
  }
  function wLogos() { loadJs("dashboard-wallet-logos.js", function () { return !!window.SECTORA_WALLET_LOGOS; }).then(function () { if (!$("hpModal").hidden) wPaint(); }, function () {}); }
  function pickWallet() {
    window.dispatchEvent(new Event("eip6963:requestProvider"));
    setTimeout(function () {
      var list = WALLETS.slice();
      if (!list.length && window.ethereum) list.push({ info: { name: "Browser wallet", uuid: "injected", icon: "" }, provider: window.ethereum });
      // dentro del navegador de una wallet en el telefono: directa (Brave y Opera traen su wallet: ahi se elige)
      if (MOVIL && list.length && !list[0].provider.isBraveWallet && !/OPR\//.test(UA)) return connect(list[0].provider);
      wView(list);
    }, 120);
  }
  function wView(list) {
    wIcons = [];
    var cp = '<em class="hx-wcp">' + t("wCopy") + "</em>", h;
    var rows = list.map(function (w, i) { return wRow("button", ' type="button" data-w="' + i + '"', w.info.icon, "", w.info.name || "Browser wallet", MOVIL ? t("wDetected") : t("wExt")); }).join("");
    var wc = wRow("button", ' type="button" data-wc="1"', "", "walletConnect", "WalletConnect", MOVIL ? t("wWcSubM") : t("wWcSubD")) + '<div class="hx-wqr" id="hpWcBox" hidden></div>';
    if (MOVIL) {
      h = "<h3>" + t("wTitleM") + '</h3><p class="hx-wst" id="hpWlSt">' + t("wNoteM") + '</p><div class="hx-wl">' + rows + wc +
        WAPPS.map(function (a) {
          if (a.uni) return wRow("a", ' data-uni="1" aria-disabled="true"' + (WC.uri ? ' href="uniswap://wc?uri=' + enc(WC.uri) + '"' : ""), a.icon, a.logo, a.n, t("wApprove"));
          if (a.bn) return wRow("button", ' type="button" data-bn="1"', a.icon, a.logo, a.n, t("wBnSub"));
          return wRow("a", ' href="' + esc(a.url(aqui())) + '" rel="noopener"', a.icon, a.logo, a.n, t("wOpens"));
        }).join("") + wRow("button", ' type="button" data-copy="1"', LINK_ICO, "", t("wAnother"), t("wCopySub"), cp) +
        '</div><p class="hx-wfoot">' + t("wFoot") + "</p>";
    } else {
      var det = list.map(function (w) { return w.info.name || ""; }).join(" ");
      h = "<h3>" + t("chooseWallet") + '</h3><p class="hx-wst" id="hpWlSt"' + (list.length ? " hidden" : "") + ">" + t("wNoExt") + '</p><div class="hx-wl">' + rows +
        (list.length ? '<div class="hx-wsec">' + t("wOthers") + "</div>" : "") + wc +
        WINST.filter(function (w) { return !w.m.test(det); }).map(function (w) {
          return w.web ? wRow("a", ' href="' + esc(w.web) + '" target="_blank" rel="noopener"', w.icon, w.logo, w.n, t("wInstall")) : wRow("button", ' type="button" data-copy="1"', w.icon, w.logo, w.n, t("wPhoneApp"));
        }).join("") + wRow("button", ' type="button" data-copy="1"', LINK_ICO, "", t("wPhone"), t("wCopySub"), cp) + "</div>";
    }
    modal(h); $("hpModal").classList.add("is-wl"); wPaint(); wLogos();
    // telefono: el enlace de Uniswap Wallet se prepara ya (en Safari la app solo se abre si el enlace sale directo del toque)
    if (MOVIL) { wcRun(); if (ANDROID) bnLoad().catch(function () {}); }
    $("hpModalBody").onclick = function (e) {
      var ua = e.target.closest("a[data-uni]");
      if (ua) {
        var st0 = $("hpWlSt");
        if (!WC.uri) { e.preventDefault(); if (st0) { st0.hidden = false; st0.textContent = t("wUniPrep"); } return; }
        try { localStorage.setItem("WALLETCONNECT_DEEPLINK_CHOICE", JSON.stringify({ href: "uniswap://", name: "Uniswap Wallet" })); localStorage.setItem("sx:dex:wc-app", "uniswap"); } catch (e2) {}
        if (st0) { st0.hidden = false; st0.textContent = t("wUniGo"); }
        return;
      }
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.bn) return usarBinance();
      if (b.dataset.w != null) { var pv = list[+b.dataset.w].provider; modal(""); return connect(pv); }
      if (b.dataset.copy) return wCopy(b);
      if (b.dataset.wc) { b.hidden = true; return wcPanel(); }
      if (b.dataset.wcx) { var bx = $("hpWcBox"), r = $("hpModalBody").querySelector("[data-wc]"); if (bx) { bx.hidden = true; bx.innerHTML = ""; } if (r) r.hidden = false; return; }
      if (b.dataset.wccopy) { if (WC.uri && navigator.clipboard) navigator.clipboard.writeText(WC.uri).then(function () { b.textContent = t("wCopiedBtn"); setTimeout(function () { b.textContent = t("wWcCopy"); }, 1600); }, function () {}); return; }
      if (b.dataset.wcretry) return wcPanel();
    };
  }
  function wCopy(b) {
    var u = aqui(), st = $("hpWlSt"), em = b.querySelector(".hx-wcp");
    function ok() { if (st) { st.hidden = false; st.textContent = t("wCopied"); } if (em) { em.textContent = t("wCopiedBtn"); setTimeout(function () { em.textContent = t("wCopy"); }, 2000); } }
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(u) : Promise.reject()).then(ok, function () { if (st) { st.hidden = false; st.textContent = u; } });
  }

  /* ---------- WalletConnect (el mismo paquete local y el mismo proyecto que staking) ---------- */
  var WC = { p: null, prom: null, uri: "", busy: false }, WC_MARK = "sx:dex:wc";
  // almacenamiento propio del DEX: todas las claves de la sesion llevan el prefijo sx-dex-wc: (no pisa la de staking)
  function wcStore() {
    var P = "sx-dex-wc:";
    function rd(k) { var v = localStorage.getItem(P + k); if (v == null) return undefined; try { return JSON.parse(v); } catch (e) { return v; } }
    return {
      getKeys: async function () { var o = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(P) === 0) o.push(k.slice(P.length)); } return o; },
      getEntries: async function () { var ks = await this.getKeys(); return ks.map(function (k) { return [k, rd(k)]; }); },
      getItem: async function (k) { return rd(k); },
      setItem: async function (k, v) { localStorage.setItem(P + k, JSON.stringify(v)); },
      removeItem: async function (k) { localStorage.removeItem(P + k); }
    };
  }
  function wcProv() {
    if (WC.prom) return WC.prom;
    WC.prom = loadJs("walletconnect-provider.min.js?v=20260809a", function () { return !!window.WalletConnectEthereumProvider; })
      .then(function () {
        return window.WalletConnectEthereumProvider.EthereumProvider.init({
          projectId: "a491fc0784a2751d886adfc7a687c8cb",   // el mismo proyecto que staking y el panel
          // Arbitrum (depositos de perpetuos) y Ethereum ($SECT spot); al ir en optionalChains ninguna se exige
          chains: [42161], optionalChains: [42161, 1],
          rpcMap: { 42161: "https://arb1.arbitrum.io/rpc", 1: "https://ethereum-rpc.publicnode.com" },
          showQrModal: false, customStoragePrefix: "sectora-dex", storage: wcStore(),
          metadata: { name: "Sectora DEX", description: "Perpetuals and $SECT spot on Sectora DEX.", url: location.origin, icons: [location.origin + "/icons/v2/icon-192.png"] }
        });
      })
      .then(function (pv) { WC.p = pv; pv.on("disconnect", wcGone); pv.on("session_delete", wcGone); return pv; })
      .catch(function (e) { WC.prom = null; throw e; });
    return WC.prom;
  }
  function wcForgetApp() { try { if (localStorage.getItem("sx:dex:wc-app")) { var d = JSON.parse(localStorage.getItem("WALLETCONNECT_DEEPLINK_CHOICE") || "null"); if (d && d.href === "uniswap://") localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE"); localStorage.removeItem("sx:dex:wc-app"); } } catch (e) {} }
  function wcGone() { wcForgetApp(); try { localStorage.removeItem(WC_MARK); } catch (e) {} if (WC.p && S.provider === WC.p) disconnect(); }
  function wcCopyBtn() { return '<button type="button" class="hx-btn hx-btn-g hx-wcc" data-wccopy="1"' + (WC.uri ? "" : " disabled") + ">" + t("wWcCopy") + "</button>"; }
  function wcSt(txt, bad, retry) {
    var e = $("hpWcSt"); if (!e) return; e.textContent = txt; e.classList.toggle("is-bad", !!bad);
    if (retry) { var r = document.createElement("button"); r.type = "button"; r.className = "hx-tbtn hx-wcr"; r.dataset.wcretry = "1"; r.textContent = t("wWcRetry"); e.appendChild(r); }
  }
  function wcPanel() {
    var bx = $("hpWcBox"); if (!bx) return; bx.hidden = false;
    bx.innerHTML = '<button type="button" class="hx-wcx" data-wcx="1">' + t("wWcClose") + '</button><p class="hx-wcs" id="hpWcSt">' + t("wWcPrep") + "</p>" +
      (MOVIL ? wcCopyBtn() : "") + '<div class="hx-wqrb" id="hpWcQr"></div><p class="hx-wqt">' + t("wWcScan") + "</p>" + (MOVIL ? "" : wcCopyBtn());
    try { bx.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    if (WC.uri) wcPaint(); wcRun();
  }
  function uniLink() {
    var a = $("hpModalBody").querySelector("a[data-uni]"); if (!a) return;
    if (WC.uri) { a.href = "uniswap://wc?uri=" + enc(WC.uri); a.removeAttribute("aria-disabled"); } else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
  }
  function wcPaint() {
    uniLink();
    if (!WC.uri || !$("hpWcBox") || !$("hpWcQr")) return;
    [].forEach.call($("hpModalBody").querySelectorAll("[data-wccopy]"), function (b) { b.disabled = false; });
    wcSt(MOVIL ? t("wWcReadyM") : t("wWcReadyD"));
    loadJs("qrcode-generator.min.js?v=20260809a", function () { return !!window.SectoraQR; }).then(function () {
      var q = $("hpWcQr"); if (!q || !WC.uri) return; var g = window.SectoraQR(0, "M"); g.addData(WC.uri); g.make(); q.innerHTML = g.createSvgTag({ cellSize: 4, margin: 2 });   // SVG generado aqui
    }, function () { wcSt(t("wWcFail"), true); });
  }
  async function wcRun() {
    if (WC.busy) return;
    WC.busy = true; var pv;
    try { pv = await wcProv(); } catch (e) { WC.busy = false; wcSt(t("wWcFail"), true, true); return; }
    if (pv.session && pv.accounts && pv.accounts.length) { WC.busy = false; return wcDone(pv); }
    function onUri(u) { if (typeof u === "string" && /^wc:/.test(u)) { WC.uri = u; wcPaint(); } }
    pv.on("display_uri", onUri);
    try { await pv.connect(); wcDone(pv); }
    catch (e) {
      WC.uri = ""; uniLink(); var rej = /reject|denied|cancel/i.test((e && e.message) || "");
      if (!$("hpWcSt") && MOVIL && !rej && !$("hpModal").hidden && $("hpModalBody").querySelector("a[data-uni]")) setTimeout(function () { if (!$("hpModal").hidden) wcRun(); }, 400);
      if ($("hpWcSt")) { wcSt(rej ? t("wWcRej") : t("wWcExp"), true, true); var q = $("hpWcQr"); if (q) q.textContent = ""; [].forEach.call($("hpModalBody").querySelectorAll("[data-wccopy]"), function (b) { b.disabled = true; }); }
    } finally { try { pv.removeListener("display_uri", onUri); } catch (e) {} WC.busy = false; }
  }
  function wcDone(pv) { try { localStorage.setItem(WC_MARK, "1"); } catch (e) {} WC.uri = ""; if ($("hpWcBox")) modal(""); connect(pv); }
  var BN = null;
  function bnLoad() { return loadJs("binance-w3w.min.js?v=20261031a", function () { return !!window.BinanceW3W; }); }
  async function usarBinance() {
    var st = $("hpWlSt"); if (st) { st.hidden = false; st.textContent = t("wBnGo"); }
    try {
      await bnLoad();
      if (!BN) BN = window.BinanceW3W.getProvider({ chainId: 1, showQrCodeModal: true, lng: "en", rpc: { 1: "https://ethereum-rpc.publicnode.com", 42161: "https://arb1.arbitrum.io/rpc" } });
      var acc = await BN.request({ method: "eth_requestAccounts" });
      if (!acc || !acc.length) { if (st) st.textContent = t("wBnFail"); return; }
      modal(""); connect(BN);
    } catch (e) { if ($("hpWlSt")) $("hpWlSt").textContent = t("wBnFail"); }
  }
  // al volver a la pagina: si la ultima conexion fue por WalletConnect, se restaura sola (sin pedir nada)
  function wcRestore() {
    if (MOVIL && (WALLETS.length || window.ethereum)) return;
    var m = null; try { m = localStorage.getItem(WC_MARK); } catch (e) {} if (m !== "1") return;
    wcProv().then(function (pv) { if (pv.session && pv.accounts && pv.accounts.length) connect(pv); else try { localStorage.removeItem(WC_MARK); } catch (e) {} }).catch(function () {});
  }
  async function connect(provider) {
    try {
      var acc = await provider.request({ method: "eth_requestAccounts" });
      if (!acc || !acc[0]) return;
      S.provider = provider; S.user = E.getAddress(acc[0]); S.chainId = await provider.request({ method: "eth_chainId" });
      try { localStorage.setItem("sx:hl:last", WC.p && provider === WC.p ? "wc" : "1"); } catch (e) {}
      if (provider.on) {
        provider.on("accountsChanged", function (a) { if (!a || !a[0]) disconnect(); else { S.user = E.getAddress(a[0]); S.acct = null; S.orders = []; S.fills = []; loadAgent(); paintConnect(); subUser(); refreshAcct(); } });
        provider.on("chainChanged", function (c) { S.chainId = c; });
      }
      loadAgent(); paintConnect(); renderAcct(); updateSubmit(); subUser(); await refreshAcct();
    } catch (e) { toast(t("err") + ": " + (e.shortMessage || e.message || e), true); }
  }
  function disconnect() { var wp = S.provider; if (wp && WC.p && wp === WC.p) { wcForgetApp(); try { localStorage.removeItem(WC_MARK); localStorage.removeItem("sx:hl:last"); } catch (e) {} setTimeout(function () { try { wp.disconnect(); } catch (e) {} }, 0); } S.user = S.provider = S.agent = S.acct = null; S.orders = []; S.fills = []; S.agentOk = S.builderOk = false; subUser(); paintConnect(); renderTable(); renderAcct(); updateSubmit(); }
  // la pestana Trade usa la misma wallet conectada en la cabecera
  window.SectoraWallet = { connect: function () { pickWallet(); }, get user() { return S.user; }, get provider() { return S.provider; } };
  var walletSent = null;
  function paintConnect() {
    if (walletSent !== S.user) { walletSent = S.user; try { window.dispatchEvent(new CustomEvent("sx:wallet", { detail: { user: S.user } })); } catch (e) {} }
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
      var q = [HL.info({ type: "clearinghouseState", user: u }), HL.info({ type: "frontendOpenOrders", user: u })];
      if (S.agent) q.push(HL.info({ type: "extraAgents", user: u })); else q.push(Promise.resolve([]));
      if (HL.CFG.builder && S.builderActive) q.push(HL.info({ type: "maxBuilderFee", user: u, builder: HL.CFG.builder.toLowerCase() })); else q.push(Promise.resolve(HL.CFG.builderFee));
      var r = await Promise.all(q); if (u !== S.user) return; S.acctAt = Date.now();
      S.acct = r[0]; setOrders(r[1] || [], true);
      if (S.agent) S.agentOk = (r[2] || []).some(function (a) { return a.address && a.address.toLowerCase() === S.agent.address.toLowerCase(); });
      S.builderOk = !(HL.CFG.builder && S.builderActive) || num(r[3]) >= HL.CFG.builderFee;
    } catch (e) {}
    renderTable(); renderAcct(); updateSubmit();
  }
  // las ordenes llegan por el WebSocket; el detalle (tipo, precio de activacion) se completa con frontendOpenOrders
  S.ordInfo = {};
  function setOrders(list, full) {
    if (full) { S.ordInfo = {}; list.forEach(function (o) { S.ordInfo[o.oid] = o; }); S.orders = list; return; }
    var miss = false;
    S.orders = list.map(function (o) { if (o.orderType) { S.ordInfo[o.oid] = o; return o; } var f = S.ordInfo[o.oid]; if (f) return Object.assign({}, f, o); miss = true; return o; });
    if (miss) { clearTimeout(setOrders.t); setOrders.t = setTimeout(loadOrders, 600); }
  }
  async function loadOrders() {
    if (!S.user) return; var u = S.user;
    try { var r = await HL.info({ type: "frontendOpenOrders", user: u }); if (u === S.user) { setOrders(r || [], true); renderTable(); updateSubmit(); } } catch (e) {}
  }
  function isTrig(o) { return !!(o.isTrigger || (o.orderType && !/^limit$/i.test(o.orderType))); }
  function isTp(o) { return /take profit/i.test(o.orderType || ""); }
  // TP/SL de una posicion (reduce-only) se ven como take profit / stop loss; las de entrada como stop market / stop limite
  function typeLbl(o) {
    var ty = o.orderType || "Limit";
    if (o.reduceOnly && /take profit/i.test(ty)) return t("tpMkt");
    if (o.reduceOnly && /stop/i.test(ty)) return t("slMkt");
    if (/stop|take profit/i.test(ty)) return /limit/i.test(ty) ? t("stopLim") : t("stopMkt");
    return /market/i.test(ty) ? t("market") : t("limit");
  }
  function trigTxt(o, m) { var sell = o.side === "A", up = isTp(o) ? sell : !sell; return (up ? "≥ " : "≤ ") + fmtPx(o.triggerPx, m); }
  function posTpsl(coin) {
    var r = { tp: null, sl: null };
    S.orders.forEach(function (o) { if (o.coin !== coin || !isTrig(o) || !o.reduceOnly) return; if (isTp(o)) r.tp = r.tp || o; else if (/stop/i.test(o.orderType || "")) r.sl = r.sl || o; });
    return r;
  }
  // funding de la posicion desde que se abrio (negativo = pagado)
  function live(p) {
    var m = S.byCoin[p.coin], szi = num(p.szi), ent = num(p.entryPx), mk = m ? m.mark : NaN, lv = (p.leverage && p.leverage.value) || 1;
    if (!(mk > 0) || !(ent > 0) || !szi) return { up: num(p.unrealizedPnl), roe: num(p.returnOnEquity) * 100, val: num(p.positionValue) };
    var up = szi * (mk - ent); return { up: up, roe: up / (Math.abs(szi) * ent / lv) * 100, val: Math.abs(szi) * mk };
  }
  // refresco en vivo de posiciones y cuenta al moverse la marca (sin comerse clics)
  var liveT = 0, ptrDown = false;
  function livePos() {
    if (!S.user || !S.acct || !(S.acct.assetPositions || []).length || ptrDown) return;
    if (Date.now() - liveT < 1500) return; liveT = Date.now(); if (tableTab === "pos") renderTable(); renderAcct();
  }
  function fundTxt(p) { var f = -num(p.cumFunding && p.cumFunding.sinceOpen); return isFinite(f) ? '<span class="' + (f >= 0 ? "up" : "dn") + '">' + (f >= 0 ? "+" : "") + fmtUsd(f, 4) + "</span>" : "—"; }
  function mgBtn(p) { return p.leverage && p.leverage.type === "isolated" ? ' <button type="button" class="hx-mgb" data-margin="' + esc(p.coin) + '" aria-label="' + t("margin") + '">±</button>' : ""; }
  function tpslTxt(coin, m) { var x = posTpsl(coin); return (x.tp ? fmtPx(x.tp.triggerPx, m) : "—") + " / " + (x.sl ? fmtPx(x.sl.triggerPx, m) : "—"); }
  function posOf(coin) { return S.acct ? (S.acct.assetPositions || []).map(function (x) { return x.position; }).filter(function (x) { return x.coin === coin; })[0] : null; }
  async function loadFills() {
    if (!S.user) return; var u = S.user;
    try { var f = await HL.info({ type: "userFills", user: u }); if (u === S.user) { S.fills = (f || []).slice(0, 60); if (tableTab === "hist") renderTable(); } } catch (e) {}
  }
  function equity() { return S.acct ? num(S.acct.marginSummary.accountValue) : 0; }
  function stage() {
    if (!S.user) return "connect";
    if (S.acct && equity() <= 0 && !(S.acct.assetPositions || []).length) return "deposit";
    if (!S.agent || !S.agentOk || !S.builderOk) return "enable";
    return "trade";
  }
  function updateSubmit() {
    var el = $("hpActs"); if (!el) return;
    var st = stage(), rows = function (k) {
      return '<div class="hx-act-r"><div><span>' + t("liqShort") + '</span><b id="hpLiq' + k + '">—</b></div><div><span>' + t("costShort") + '</span><b id="hpCost' + k + '">—</b></div><div><span>' + t("maxShort") + '</span><b id="hpMax' + k + '">—</b></div></div>'; };
    var busy = function (s) { return S.busy && S.busySide === s ? esc(S.busy) : null; };
    if (st === "trade") {
      el.className = "hx-acts";
      el.innerHTML = '<div class="hx-act"><button type="button" class="hx-buy" data-act="long"' + (S.busy ? " disabled" : "") + ">" + (busy("long") || t("buyLong")) + "</button>" + rows("L") + "</div>" +
        '<div class="hx-act"><button type="button" class="hx-sell" data-act="short"' + (S.busy ? " disabled" : "") + ">" + (busy("short") || t("sellShort")) + "</button>" + rows("S") + "</div>";
    } else {
      var lab = st === "connect" ? t("connect") : st === "deposit" ? t("deposit") : t("enable");
      el.className = "hx-acts is-one";
      el.innerHTML = '<button type="button" class="hx-main" data-act="' + st + '"' + (S.busy ? " disabled" : "") + ">" + (S.busy ? esc(S.busy) : lab) + "</button>" +
        '<div class="hx-act">' + rows("L") + "</div>";
    }
    calc();
  }
  function act(a) {
    if (S.busy) return;
    if (a === "connect") return pickWallet();
    if (a === "deposit") return openDeposit(t("depositInfo"));
    if (a === "enable") return enableTrading();
    if (a === "long" || a === "short") return submit(a);
  }

  /* ---------- activar trading (una vez por navegador) ---------- */
  async function enableTrading() {
    modal("<h3>" + t("enable") + "</h3><p>" + t("enableInfo") + '</p><button type="button" class="hp-submit" id="hpGo">' + t("enable") + "</button>");
    $("hpGo").onclick = async function () {
      modal(""); S.busy = t("signing"); S.busySide = null; updateSubmit();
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
  var CANC = { en: "cancelled in the wallet", es: "cancelado en la wallet", pt: "cancelado na carteira", zh: "已在钱包中取消", hi: "वॉलेट में रद्द किया गया", ar: "أُلغي في المحفظة",
    fr: "annulé dans le portefeuille", ru: "отменено в кошельке", de: "in der Wallet abgebrochen", ja: "ウォレットでキャンセルされました", ko: "지갑에서 취소됨", it: "annullato nel wallet",
    tr: "cüzdanda iptal edildi", vi: "đã hủy trong ví" };
  function niceErr(e) { var m = (e && (e.shortMessage || e.message)) || String(e); if (/user rejected|denied|4001/i.test(m)) return CANC[L()] || CANC.en; return m.slice(0, 220); }

  /* ---------- enviar orden ---------- */
  async function submit(side) {
    if (S.busy) return;
    var st = stage(); if (st !== "trade") return act(st);
    var m = cur(), isBuy = side === "long", reduce = $("hpReduce").checked;
    if (/^(stopMkt|stopLim|scale|twap)$/.test(S.type)) return submitPro(m, isBuy, reduce, side);
    var px = S.type === "market" ? HL.marketPx(m.mid || m.mark, isBuy, m.szDecimals) : orderPx();
    if (!(px > 0)) return toast(t("priceUsd") + "?", true);
    var refPx = S.type === "market" ? (m.mid || m.mark) : px, sz = orderSz(refPx);
    if (!(sz > 0) || sz * refPx < 10) return toast(t("min10"), true);
    var tpo = [];
    if (S.tpsl && !reduce && $("hpTp")) {
      var tp = num($("hpTp").value), sl = num($("hpSl").value);
      if ((tp > 0 && (isBuy ? tp <= refPx : tp >= refPx)) || (sl > 0 && (isBuy ? sl >= refPx : sl <= refPx))) return toast(t("badTpsl"), true);
      if (tp > 0) tpo.push({ asset: m.asset, isBuy: !isBuy, px: HL.triggerLimitPx(tp, !isBuy, m.szDecimals), sz: sz, reduceOnly: true, szDecimals: m.szDecimals, trigger: { px: tp, tpsl: "tp" } });
      if (sl > 0) tpo.push({ asset: m.asset, isBuy: !isBuy, px: HL.triggerLimitPx(sl, !isBuy, m.szDecimals), sz: sz, reduceOnly: true, szDecimals: m.szDecimals, trigger: { px: sl, tpsl: "sl" } });
    }
    S.busy = t("working"); S.busySide = side; updateSubmit();
    try {
      if (!reduce) await HL.updateLeverage(S.agent, m.asset, S.cross, S.lev);
      var r = await HL.placeOrders(S.agent, [{ asset: m.asset, isBuy: isBuy, px: px, sz: sz, reduceOnly: reduce, tif: S.type === "market" ? "Ioc" : S.tif, szDecimals: m.szDecimals }].concat(tpo), S.builderActive, tpo.length ? "normalTpsl" : "na");
      var sts = (r.response && r.response.data && r.response.data.statuses) || [], res = sts[0];
      if (res && res.error) throw new Error(res.error);
      var tbad = sts.slice(1).filter(function (x) { return x && x.error; })[0], tmsg = tpo.length ? (tbad ? " · TP/SL: " + tbad.error : " · " + t("tpslOk")) : "";
      if (res && res.filled) toast(t("filled") + ": " + res.filled.totalSz + " " + m.coin + " @ " + fmtPx(res.filled.avgPx) + tmsg, !!tbad);
      else if (res && res.resting) toast(t("resting") + " #" + res.resting.oid + tmsg, !!tbad);
      else toast(t("sent") + tmsg, !!tbad);
      $("hpAmt").value = ""; if ($("hpTp")) { $("hpTp").value = ""; $("hpSl").value = ""; } setPct(0);
    } catch (e) {
      var msg = niceErr(e);
      if (/does not exist|not approved|Builder fee has not been approved/i.test(msg)) { S.agentOk = /does not exist/i.test(msg) ? false : S.agentOk; if (/Builder/i.test(msg)) S.builderOk = false; }
      toast(t("err") + ": " + msg, true);
    }
    S.busy = false; S.busySide = null; updateSubmit(); refreshAcct(); if (tableTab === "hist") loadFills();
  }
  // ordenes avanzadas: stop a mercado, stop limite (se activan al tocar el precio) y escalonadas (varias limite repartidas)
  async function submitPro(m, isBuy, reduce, side) {
    var orders = [], ty = S.type, mk = m.mark || m.mid;
    if (ty === "twap") {
      var mins = Math.round(num($("hpTwM").value)); if (!(mins >= 5 && mins <= 1440)) return toast(t("runTime") + ": 5-1440 " + t("minutes"), true);
      var tsz = orderSz(m.mid || m.mark); if (!(tsz > 0) || tsz * (m.mid || m.mark) < 10) return toast(t("min10"), true);
      S.busy = t("working"); S.busySide = side; updateSubmit();
      try {
        if (!reduce) await HL.updateLeverage(S.agent, m.asset, S.cross, S.lev);
        var tr = await HL.twapOrder(S.agent, { asset: m.asset, isBuy: isBuy, sz: tsz, reduceOnly: reduce, minutes: mins, randomize: $("hpTwR").checked, szDecimals: m.szDecimals });
        var run = tr.response && tr.response.data && tr.response.data.status && tr.response.data.status.running;
        toast(t("twapOk") + (run ? " #" + run.twapId : "")); $("hpAmt").value = ""; setPct(0); loadTwaps();
      } catch (e) { toast(t("err") + ": " + niceErr(e), true); }
      S.busy = false; S.busySide = null; updateSubmit(); refreshAcct(); return;
    }
    if (ty === "scale") {
      var a = num($("hpScS").value), z = num($("hpScE").value), n = Math.round(num($("hpScN").value));
      if (!(a > 0) || !(z > 0)) return toast(t("startPx") + " / " + t("endPx") + "?", true);
      if (!(n >= 2 && n <= 30)) return toast(t("nOrders") + ": 2-30", true);
      var total = orderSz((a + z) / 2), per = HL.roundSz(total / n, m.szDecimals);
      if (!(per > 0) || per * Math.min(a, z) < 10) return toast(t("minEach"), true);
      for (var i = 0; i < n; i++) orders.push({ asset: m.asset, isBuy: isBuy, px: a + (z - a) * i / (n - 1), sz: per, reduceOnly: reduce, tif: "Gtc", szDecimals: m.szDecimals });
    } else {
      var trig = num($("hpTrig").value); if (!(trig > 0)) return toast(t("trigPx") + "?", true);
      var lpx = ty === "stopLim" ? num($("hpPx").value) : HL.triggerLimitPx(trig, isBuy, m.szDecimals); if (!(lpx > 0)) return toast(t("limPx") + "?", true);
      var sz = orderSz(ty === "stopLim" ? lpx : trig); if (!(sz > 0) || sz * trig < 10) return toast(t("min10"), true);
      // se activa al subir hasta el precio si la compra esta por encima (o la venta por debajo); si no, al bajar
      var tpsl = (isBuy ? trig > mk : trig < mk) ? "sl" : "tp";
      orders.push({ asset: m.asset, isBuy: isBuy, px: lpx, sz: sz, reduceOnly: reduce, szDecimals: m.szDecimals, trigger: { px: trig, tpsl: tpsl, isMarket: ty === "stopMkt" } });
    }
    S.busy = t("working"); S.busySide = side; updateSubmit();
    try {
      if (!reduce) await HL.updateLeverage(S.agent, m.asset, S.cross, S.lev);
      var r = await HL.placeOrders(S.agent, orders, S.builderActive);
      var sts = (r.response && r.response.data && r.response.data.statuses) || [], bad = sts.filter(function (x) { return x && x.error; }), okN = sts.length - bad.length;
      if (!okN && bad[0]) throw new Error(bad[0].error);
      toast((ty === "scale" ? t("placedN").replace("{n}", okN) : t("stopOk")) + (bad.length ? " · " + bad[0].error : ""), !!bad.length);
      $("hpAmt").value = ""; setPct(0);
    } catch (e) { toast(t("err") + ": " + niceErr(e), true); }
    S.busy = false; S.busySide = null; updateSubmit(); refreshAcct();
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

  /* ---------- cuenta (columna derecha en pantalla grande) ---------- */
  function renderAcct() {
    var el = $("hpAcct"); if (!el) return;
    if (!S.user) {
      el.innerHTML = "<h4>" + t("acctTitle") + '</h4><p class="hx-acct-p">' + t("startTrading") + '</p><button type="button" class="hx-btn hx-btn-w" data-acct="connect">' + t("connect") + "</button>";
      return;
    }
    var a = S.acct, ms = a ? a.marginSummary : null, up = 0;
    (a ? a.assetPositions || [] : []).forEach(function (p) { up += live(p.position).up || 0; });
    el.innerHTML = "<h4>" + t("acctTitle") + "</h4>" +
      '<div class="hx-acct-r"><span>' + t("equity") + "</span><b>" + (ms ? fmtUsd(ms.accountValue) : "—") + " USDC</b></div>" +
      '<div class="hx-acct-r"><span>' + t("unrealized") + '</span><b class="' + (up >= 0 ? "up" : "dn") + '">' + (a ? (up >= 0 ? "+" : "") + fmtUsd(up) : "—") + " USDC</b></div>" +
      '<div class="hx-acct-r"><span>' + t("used") + "</span><b>" + (ms ? fmtUsd(ms.totalMarginUsed) : "—") + " USDC</b></div>" +
      '<div class="hx-acct-r"><span>' + t("avail") + "</span><b>" + (a ? fmtUsd(a.withdrawable) : "—") + " USDC</b></div>" +
      (function () { var cm = a && a.crossMarginSummary, mm = a ? num(a.crossMaintenanceMarginUsed) : NaN, av2 = cm ? num(cm.accountValue) : NaN, r2 = av2 > 0 ? mm / av2 * 100 : NaN;
        return '<div class="hx-acct-r"><span>' + t("mRatio") + '</span><b class="' + (r2 >= 80 ? "dn" : "") + '">' + (isFinite(r2) ? r2.toFixed(2) + "%" : "—") + "</b></div>" +
          '<div class="hx-acct-r"><span>' + t("maint") + "</span><b>" + (isFinite(mm) ? fmtUsd(mm) : "—") + " USDC</b></div>" +
          '<div class="hx-acct-r"><span>' + t("acctLev") + "</span><b>" + (av2 > 0 ? (num(cm.totalNtlPos) / av2).toFixed(2) + "x" : "—") + "</b></div>"; })() +
      '<div class="hx-acct-b"><button type="button" class="hx-btn hx-btn-w" data-acct="dep">' + t("depositBtn") + '</button><button type="button" class="hx-btn hx-btn-g" data-acct="wd">' + t("withdrawBtn") + "</button></div>" +
      '<button type="button" class="hx-lnk" data-acct="tr">⇄ ' + t("transfer") + " · " + t("toSpot").split(" → ").join(" ⇄ ") + "</button>";
  }
  $("hpAcct").addEventListener("click", function (e) {
    var b = e.target.closest("[data-acct]"); if (!b) return;
    if (b.dataset.acct === "connect") pickWallet(); else if (b.dataset.acct === "dep") openDeposit(); else if (b.dataset.acct === "tr") openTransfer(); else openWithdraw();
  });

  /* ---------- posiciones, ordenes, historial y activos ---------- */
  var tableTab = "pos";
  $("hpTabs").addEventListener("click", function (e) { var b = e.target.closest("[data-tt]"); if (!b) return; tableTab = b.dataset.tt; renderTable(); if (tableTab === "hist") loadFills(); if (tableTab === "fund") loadFunding(); if (tableTab === "twap") loadTwaps(); if (tableTab === "ohist") loadOrdHist(); if (tableTab === "assets") loadSpot(); });
  async function loadSpot() {
    if (!S.user) return; var u = S.user;
    try { var r = await HL.info({ type: "spotClearinghouseState", user: u }); if (u !== S.user) return;
      var b0 = ((r && r.balances) || []).filter(function (x) { return x.coin === "USDC"; })[0]; S.spotUsdc = b0 ? Math.max(0, num(b0.total) - num(b0.hold)) : 0;
      if (tableTab === "assets") renderTable(); } catch (e) {}
  }
  // transferir USDC entre la cuenta spot y la de perpetuos (firma la wallet; no sale del exchange)
  async function openTransfer() {
    if (!S.user) return pickWallet();
    await loadSpot(); var toPerp = false;
    function draw() {
      var av = toPerp ? (S.spotUsdc || 0) : (S.acct ? num(S.acct.withdrawable) : 0);
      modal("<h3>" + t("transfer") + '</h3><div class="hx-otabs hx-mtabs"><button type="button" data-td="spot" class="' + (!toPerp ? "is-on" : "") + '">' + t("toSpot") + '</button><button type="button" data-td="perp" class="' + (toPerp ? "is-on" : "") + '">' + t("toPerp") + "</button></div>" +
        '<div class="hx-mrow"><span>' + t("perpBal") + "</span><b>" + (S.acct ? fmtUsd(S.acct.withdrawable) : "—") + " USDC</b></div>" +
        '<div class="hx-mrow"><span>' + t("spotBal") + "</span><b>" + fmtUsd(S.spotUsdc || 0) + " USDC</b></div>" +
        '<div class="hx-in"><span class="hx-in-l">' + t("amount") + '</span><input id="hpTrA" inputmode="decimal" autocomplete="off" placeholder="0.00"><button type="button" class="hx-in-b" data-trmax="1">' + t("max") + '</button><span class="hx-in-u">USDC</span></div>' +
        '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpTrGo">' + t("confirm") + "</button>");
      $("hpModalBody").onclick = async function (e) {
        var c = e.target.closest("button"); if (!c) return;
        if (c.dataset.td) { toPerp = c.dataset.td === "perp"; return draw(); }
        if (c.dataset.trmax) { $("hpTrA").value = (Math.floor(av * 100) / 100).toFixed(2); return; }
        if (c.id !== "hpTrGo") return;
        var v = Math.floor(num($("hpTrA").value) * 100) / 100; if (!(v > 0) || v > av + 1e-9) return toast(t("amount") + "?", true);
        c.disabled = true; c.textContent = t("signing");
        try { S.chainId = await S.provider.request({ method: "eth_chainId" }); await HL.usdClassTransfer(S.provider, S.user, S.chainId, v, toPerp); modal(""); toast(t("trOk") + " ✓"); refreshAcct(); loadSpot(); }
        catch (err) { toast(t("err") + ": " + niceErr(err), true); c.disabled = false; c.textContent = t("confirm"); }
      };
    }
    draw();
  }
  async function loadTwaps() {
    if (!S.user) return; var u = S.user;
    try { var f = await HL.info({ type: "twapHistory", user: u }); if (u === S.user) { S.twaps = (f || []).slice().sort(function (a, b) { return (b.time || 0) - (a.time || 0); }).slice(0, 50); if (tableTab === "twap") renderTable(); } } catch (e) {}
  }
  async function loadOrdHist() {
    if (!S.user) return; var u = S.user;
    try { var f = await HL.info({ type: "historicalOrders", user: u }); if (u === S.user) { S.ohist = (f || []).slice(0, 100); if (tableTab === "ohist") renderTable(); } } catch (e) {}
  }
  // con la pestana TWAP abierta, su avance se actualiza cada 10 s
  setInterval(function () { if (S.user && tableTab === "twap" && visible()) loadTwaps(); }, 10000);
  async function loadFunding() {
    if (!S.user) return; var u = S.user;
    try { var f = await HL.info({ type: "userFunding", user: u, startTime: Date.now() - 7 * 864e5 }); if (u === S.user) { S.funding = (f || []).slice().reverse().slice(0, 100); if (tableTab === "fund") renderTable(); } } catch (e) {}
  }
  function empty(msg, btn) { return '<div class="hx-empty"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg><p>' + msg + "</p>" + (btn || "") + "</div>"; }
  function sideTag(isLong, txt) { return '<span class="hx-side-t ' + (isLong ? "up" : "dn") + '">' + (txt || (isLong ? t("long") : t("short"))) + "</span>"; }
  var LINES = [];
  var LKEY = "";
  function syncLines() {
    if (!cS) return;
    var want = [], m = cur();
    function add(px, color, title, style) { px = num(px); if (px > 0) want.push({ price: px, color: color, lineWidth: 1, lineStyle: style, axisLabelVisible: true, title: title }); }
    if (m && S.user) lineList(add);
    var key = JSON.stringify(want); if (key === LKEY && LINES.length === want.length) return; LKEY = key;
    LINES.forEach(function (l) { try { cS.removePriceLine(l); } catch (e) {} }); LINES = [];
    want.forEach(function (o) { try { LINES.push(cS.createPriceLine(o)); } catch (e) {} });
  }
  function lineList(add) {
    var m = cur();
    var p = posOf(S.coin); if (p) { add(p.entryPx, "#b7bdc6", t("entryLn"), 2); add(p.liquidationPx, "#f0b90b", t("liqLn"), 1); }
    S.orders.forEach(function (o) {
      if (o.coin !== S.coin) return;
      if (isTrig(o)) add(o.triggerPx, isTp(o) ? "#0ecb81" : "#f6465d", isTp(o) ? "TP" : (o.reduceOnly ? "SL" : "Stop"), 1);
      else add(o.limitPx, o.side === "B" ? "#0ecb81" : "#f6465d", (o.side === "B" ? "▲ " : "▼ ") + fmtSz(o.sz, m), 2);
    });
  }
  function renderTable() { renderTable0(); try { csvBar(); } catch (e) {} }
  ["hpTable", "hpAcct"].forEach(function (id) { var e = $(id); if (e) e.addEventListener("pointerdown", function () { ptrDown = true; }); });
  window.addEventListener("pointerup", function () { setTimeout(function () { ptrDown = false; }, 60); });
  window.addEventListener("pointercancel", function () { ptrDown = false; });
  function renderTable0() {
    try { syncLines(); } catch (e) {}
    var pos = S.acct ? (S.acct.assetPositions || []).map(function (p) { return p.position; }) : [], narrow = isNarrow();
    $("hpTabs").innerHTML = [["pos", t("positions") + " (" + pos.length + ")"], ["ord", t("orders") + " (" + S.orders.length + ")"], ["twap", t("twapTab")], ["hist", t("history")], ["ohist", t("ordHist")], ["fund", t("fundHist")], ["assets", t("assets")]].map(function (x) {
      return '<button type="button" data-tt="' + x[0] + '" class="' + (tableTab === x[0] ? "is-on" : "") + '">' + x[1] + "</button>"; }).join("");
    var el = $("hpTable"), cbtn = '<button type="button" class="hx-btn hx-btn-w hx-btn-s" data-connect="1">' + t("connect") + "</button>";
    if (!S.user && tableTab !== "assets") { el.innerHTML = empty(t("connectToTrade"), cbtn); return; }
    if (tableTab === "pos") {
      if (!pos.length) { el.innerHTML = empty(t("noPos")); return; }
      var cAllP = '<div class="hx-ordbar"><button type="button" class="hx-tbtn" data-closeall="1">' + t("closeAll") + "</button></div>";
      if (narrow) {
        el.innerHTML = cAllP + pos.map(function (p) {
          var szi = num(p.szi), m = S.byCoin[p.coin], L = live(p), up = L.up, roe = L.roe, Lg = szi > 0;
          return '<div class="hx-pos"><div class="hx-pos-h">' + sideTag(Lg) + '<button type="button" class="hx-goc" data-goc="' + esc(p.coin) + '">' + esc(p.coin) + '-USDC</button><em>' + (p.leverage && p.leverage.type === "isolated" ? t("isolated") : t("cross")) + " " + (p.leverage ? p.leverage.value + "x" : "") + "</em>" +
            '<span class="hx-pos-b"><button type="button" data-tpsl="' + esc(p.coin) + '">' + t("tpsl") + '</button><button type="button" data-close="' + esc(p.coin) + '">' + t("close") + "</button></span></div>" +
            '<div class="hx-pos-pnl"><div><span>' + t("pnl").replace(/\s*[(（]ROE[)）]/, "") + '</span><b class="' + (up >= 0 ? "up" : "dn") + '">' + (up >= 0 ? "+" : "") + fmtUsd(up) + '</b></div><div><span>ROE</span><b class="' + (up >= 0 ? "up" : "dn") + '">' + fmtPct(roe) + "</b></div></div>" +
            '<div class="hx-pos-g"><div><span>' + t("size") + " (" + esc(p.coin) + ")</span><b>" + fmtSz(Math.abs(szi), m) + "</b></div><div><span>" + t("used") + "</span><b>" + fmtUsd(p.marginUsed) + mgBtn(p) + "</b></div><div><span>" + t("value") + "</span><b>" + fmtUsd(L.val) + "</b></div>" +
            "<div><span>" + t("entry") + "</span><b>" + fmtPx(p.entryPx, m) + "</b></div><div><span>" + t("markPx") + "</span><b>" + fmtPx(m && m.mark, m) + "</b></div><div><span>" + t("liq") + "</span><b>" + fmtPx(p.liquidationPx, m) + "</b></div><div><span>" + t("fundCol") + "</span><b>" + fundTxt(p) + "</b></div><div class=\"hx-pos-w\"><span>" + t("tpsl") + "</span><b>" + tpslTxt(p.coin, m) + "</b></div></div></div>";
        }).join("");
      } else {
        el.innerHTML = cAllP + '<table class="hx-tbl"><thead><tr><th>' + t("symbol") + "</th><th>" + t("size") + "</th><th>" + t("entry") + "</th><th>" + t("markPx") + "</th><th>" + t("liq") + "</th><th>" + t("used") + "</th><th>" + t("pnl") + "</th><th>" + t("value") + "</th><th>" + t("fundCol") + "</th><th>" + t("tpsl") + "</th><th></th></tr></thead><tbody>" +
          pos.map(function (p) {
            var szi = num(p.szi), m = S.byCoin[p.coin], L = live(p), up = L.up, roe = L.roe, Lg = szi > 0;
            return '<tr><td><span class="hx-sym ' + (Lg ? "l" : "s") + '"><button type="button" class="hx-goc" data-goc="' + esc(p.coin) + '">' + esc(p.coin) + "-USDC</button><small>" + (Lg ? t("long") : t("short")) + " · " + (p.leverage && p.leverage.type === "isolated" ? t("isolated") : t("cross")) + " " + (p.leverage ? p.leverage.value + "x" : "") + "</small></span></td>" +
              '<td class="' + (Lg ? "up" : "dn") + '">' + fmtSz(szi, m) + " " + esc(p.coin) + "</td><td>" + fmtPx(p.entryPx, m) + "</td><td>" + fmtPx(m && m.mark, m) + "</td><td>" + fmtPx(p.liquidationPx, m) + "</td><td>" + fmtUsd(p.marginUsed) + " USDC" + mgBtn(p) + "</td>" +
              '<td class="' + (up >= 0 ? "up" : "dn") + '">' + (up >= 0 ? "+" : "") + fmtUsd(up) + " USDC (" + fmtPct(roe) + ")</td><td>" + fmtUsd(L.val) + " USDC</td><td>" + fundTxt(p) + "</td><td>" + tpslTxt(p.coin, m) + '</td><td class="hx-tr"><button type="button" class="hx-tbtn" data-tpsl="' + esc(p.coin) + '">' + t("tpsl") + '</button> <button type="button" class="hx-tbtn" data-close="' + esc(p.coin) + '">' + t("close") + "</button></td></tr>";
          }).join("") + "</tbody></table>";
      }
    } else if (tableTab === "ord") {
      if (!S.orders.length) { el.innerHTML = empty(t("noOrd")); return; }
      var cAll = S.orders.length > 1 ? '<div class="hx-ordbar"><button type="button" class="hx-tbtn" data-cancelall="1">' + t("cancelAll") + "</button></div>" : "";
      function oPx(o, m) { return isTrig(o) ? trigTxt(o, m) : fmtPx(o.limitPx, m); }
      function oSz(o, m) { return num(o.sz) > 0 ? fmtSz(o.sz, m) : t("whole"); }
      function oVal(o) { return num(o.sz) > 0 && !isTrig(o) ? fmtUsd(num(o.sz) * num(o.limitPx)) : "—"; }
      if (narrow) {
        el.innerHTML = cAll + S.orders.map(function (o) {
          var B = o.side === "B", m = S.byCoin[o.coin];
          return '<div class="hx-ord"><div class="hx-ord-h">' + sideTag(B, B ? t("long") : t("short")) + "<b>" + esc(o.coin) + "-USDC</b><em>" + typeLbl(o) + " · " + dtm(o.timestamp) + "</em>" +
            '<span class="hx-pos-b">' + (isTrig(o) ? "" : '<button type="button" data-edit="' + o.oid + '">' + t("modify") + "</button>") + '<button type="button" data-cancel="' + o.oid + '" data-ccoin="' + esc(o.coin) + '">' + t("cancel") + "</button></span></div>" +
            '<div class="hx-pos-g"><div><span>' + (isTrig(o) ? t("trigger") : t("price")) + "</span><b>" + oPx(o, m) + "</b></div><div><span>" + t("size") + " (" + esc(o.coin) + ")</span><b>" + oSz(o, m) + "</b></div><div><span>" + t("value") + "</span><b>" + oVal(o) + "</b></div></div></div>";
        }).join("");
      } else {
        el.innerHTML = cAll + '<table class="hx-tbl"><thead><tr><th>' + t("time") + "</th><th>" + t("symbol") + "</th><th>" + t("typeCol") + "</th><th>" + t("side") + "</th><th>" + t("price") + "</th><th>" + t("size") + "</th><th>" + t("value") + "</th><th>" + t("reduceCol") + "</th><th></th></tr></thead><tbody>" +
          S.orders.map(function (o) {
            var B = o.side === "B", m = S.byCoin[o.coin];
            return "<tr><td>" + dtm(o.timestamp) + "</td><td><b>" + esc(o.coin) + "-USDC</b></td><td>" + typeLbl(o) + '</td><td class="' + (B ? "up" : "dn") + '">' + (B ? t("long") : t("short")) + "</td><td>" + oPx(o, m) + "</td><td>" + oSz(o, m) + (num(o.sz) > 0 ? " " + esc(o.coin) : "") + "</td><td>" + oVal(o) + (oVal(o) !== "—" ? " USDC" : "") + "</td><td>" + (o.reduceOnly ? t("yes") : t("no")) +
              '</td><td class="hx-tr">' + (isTrig(o) ? "" : '<button type="button" class="hx-tbtn" data-edit="' + o.oid + '">' + t("modify") + "</button> ") + '<button type="button" class="hx-tbtn" data-cancel="' + o.oid + '" data-ccoin="' + esc(o.coin) + '">' + t("cancel") + "</button></td></tr>";
          }).join("") + "</tbody></table>";
      }
    } else if (tableTab === "twap") {
      if (!S.twaps || !S.twaps.length) { el.innerHTML = empty(t("noTwap")); return; }
      var stl = { activated: t("stActive"), finished: t("stFinished"), terminated: t("stTerminated") };
      el.innerHTML = '<table class="hx-tbl' + (narrow ? " hx-tbl-n" : "") + '"><thead><tr><th>' + t("time") + "</th><th>" + t("symbol") + "</th><th>" + t("side") + "</th><th>" + t("size") + "</th><th>" + t("executed") + "</th>" + (narrow ? "" : "<th>" + t("avgPx") + "</th><th>" + t("runTime") + "</th>") + "<th>" + t("status") + "</th><th></th></tr></thead><tbody>" +
        S.twaps.map(function (x) { var s2 = x.state || {}, m = S.byCoin[s2.coin], B = s2.side === "B", st = (x.status && (x.status.status || x.status)) || "", ex = num(s2.executedSz), act = st === "activated";
          return "<tr><td>" + (narrow ? hms(s2.timestamp || x.time) : dtm(s2.timestamp || x.time)) + "</td><td><b>" + esc(s2.coin) + '</b></td><td class="' + (B ? "up" : "dn") + '">' + (B ? t("long") : t("short")) + "</td><td>" + fmtSz(s2.sz, m) + "</td><td>" + fmtSz(ex, m) + "</td>" +
            (narrow ? "" : "<td>" + (ex > 0 ? fmtPx(num(s2.executedNtl) / ex, m) : "—") + "</td><td>" + esc(s2.minutes) + " " + t("minutes") + "</td>") + "<td>" + esc(stl[st] || st) + '</td><td class="hx-tr">' +
            (act ? '<button type="button" class="hx-tbtn" data-twapc="' + esc(x.twapId) + '" data-tcoin="' + esc(s2.coin) + '">' + t("cancel") + "</button>" : "") + "</td></tr>"; }).join("") + "</tbody></table>";
    } else if (tableTab === "ohist") {
      if (!S.ohist || !S.ohist.length) { el.innerHTML = empty(t("noHistOrd")); return; }
      var sth = { filled: t("stFilled"), canceled: t("stCanceled"), open: t("stOpen"), triggered: t("stTriggered"), rejected: t("stRejected"), marginCanceled: t("stCanceled"), reduceOnlyCanceled: t("stCanceled") };
      el.innerHTML = '<table class="hx-tbl' + (narrow ? " hx-tbl-n" : "") + '"><thead><tr><th>' + t("time") + "</th><th>" + t("symbol") + "</th>" + (narrow ? "" : "<th>" + t("typeCol") + "</th>") + "<th>" + t("side") + "</th><th>" + t("price") + "</th>" + (narrow ? "" : "<th>" + t("size") + "</th>") + "<th>" + t("status") + "</th></tr></thead><tbody>" +
        S.ohist.map(function (h) { var o = h.order || {}, m = S.byCoin[o.coin], B = o.side === "B";
          return "<tr><td>" + (narrow ? hms(h.statusTimestamp || o.timestamp) : dtm(h.statusTimestamp || o.timestamp)) + "</td><td><b>" + esc(o.coin) + "</b></td>" + (narrow ? "" : "<td>" + typeLbl(o) + "</td>") + '<td class="' + (B ? "up" : "dn") + '">' + (B ? t("long") : t("short")) + "</td><td>" + (isTrig(o) ? trigTxt(o, m) : fmtPx(o.limitPx, m)) + "</td>" +
            (narrow ? "" : "<td>" + (num(o.origSz) > 0 ? fmtSz(o.origSz, m) : t("whole")) + "</td>") + "<td>" + esc(sth[h.status] || h.status) + "</td></tr>"; }).join("") + "</tbody></table>";
    } else if (tableTab === "fund") {
      if (!S.funding || !S.funding.length) { el.innerHTML = empty(t("noFund")); return; }
      el.innerHTML = '<table class="hx-tbl' + (narrow ? " hx-tbl-n" : "") + '"><thead><tr><th>' + t("time") + "</th><th>" + t("symbol") + "</th>" + (narrow ? "" : "<th>" + t("size") + "</th>") + "<th>" + t("payment") + "</th><th>" + t("rate") + "</th></tr></thead><tbody>" +
        S.funding.map(function (f) { var d = f.delta || {}, m = S.byCoin[d.coin], u = num(d.usdc);
          return "<tr><td>" + (narrow ? hms(f.time) : dtm(f.time)) + "</td><td><b>" + esc(d.coin) + "</b></td>" + (narrow ? "" : "<td>" + fmtSz(d.szi, m) + "</td>") + '<td class="' + (u >= 0 ? "up" : "dn") + '">' + (u >= 0 ? "+" : "") + fmtUsd(u, 4) + "</td><td>" + fmtPct(num(d.fundingRate) * 100, 4) + "</td></tr>"; }).join("") + "</tbody></table>";
    } else if (tableTab === "hist") {
      if (!S.fills.length) { el.innerHTML = empty(t("noHist")); return; }
      el.innerHTML = '<table class="hx-tbl' + (narrow ? " hx-tbl-n" : "") + '"><thead><tr><th>' + t("time") + "</th><th>" + t("symbol") + "</th><th>" + t("side") + "</th><th>" + t("price") + "</th><th>" + t("size") + "</th>" + (narrow ? "" : "<th>" + t("fee") + "</th><th>" + t("closedPnl") + "</th>") + "</tr></thead><tbody>" +
        S.fills.map(function (f) {
          var B = f.side === "B", m = S.byCoin[f.coin], cp = num(f.closedPnl);
          return "<tr><td>" + (narrow ? hms(f.time) : dtm(f.time)) + "</td><td><b>" + esc(f.coin) + '</b></td><td class="' + (B ? "up" : "dn") + '">' + esc(f.dir || (B ? t("long") : t("short"))) + "</td><td>" + fmtPx(f.px, m) + "</td><td>" + fmtSz(f.sz, m) + "</td>" +
            (narrow ? "" : "<td>" + fmtUsd(f.fee, 4) + " " + esc(f.feeToken || "USDC") + '</td><td class="' + (cp > 0 ? "up" : cp < 0 ? "dn" : "") + '">' + (cp ? (cp > 0 ? "+" : "") + fmtUsd(cp) : "0.00") + "</td>") + "</tr>";
        }).join("") + "</tbody></table>";
    } else {
      if (!S.user) { el.innerHTML = empty(t("connectToTrade"), cbtn); return; }
      var a = S.acct, ms = a ? a.marginSummary : null;
      el.innerHTML = '<div class="hx-assets"><div><span>' + t("equity") + "</span><b>" + (ms ? fmtUsd(ms.accountValue) : "—") + " <small>USDC</small></b></div>" +
        "<div><span>" + t("avail") + "</span><b>" + (a ? fmtUsd(a.withdrawable) : "—") + " <small>USDC</small></b></div>" +
        "<div><span>" + t("used") + "</span><b>" + (ms ? fmtUsd(ms.totalMarginUsed) : "—") + " <small>USDC</small></b></div>" +
        "<div><span>" + t("spotBal") + "</span><b>" + (S.spotUsdc != null ? fmtUsd(S.spotUsdc) : "—") + " <small>USDC</small></b></div></div>" +
        '<div class="hx-assets-btns"><button type="button" class="hx-btn hx-btn-w" data-acct="dep">' + t("depositBtn") + '</button><button type="button" class="hx-btn hx-btn-g" data-acct="wd">' + t("withdrawBtn") + '</button><button type="button" class="hx-btn hx-btn-g" data-acct="tr">' + t("transfer") + "</button></div>";
    }
  }
  function csvBar() {
    var k = tableTab, has = k === "hist" ? S.fills && S.fills.length : k === "fund" ? S.funding && S.funding.length : k === "ohist" ? S.ohist && S.ohist.length : 0;
    if (!has || !S.user) return; var el = $("hpTable");
    el.insertAdjacentHTML("afterbegin", '<div class="hx-ordbar"><button type="button" class="hx-tbtn" data-csv="' + k + '">⤓ ' + t("csv") + "</button></div>");
  }
  function exportCsv(k) {
    var iso = function (x) { try { return new Date(num(x)).toISOString(); } catch (e) { return ""; } }, rows;
    if (k === "hist") rows = [["time", "coin", "direction", "side", "price", "size", "fee", "closed_pnl"]].concat(S.fills.map(function (f) { return [iso(f.time), f.coin, f.dir, f.side === "B" ? "buy" : "sell", f.px, f.sz, f.fee, f.closedPnl]; }));
    else if (k === "fund") rows = [["time", "coin", "size", "rate", "usdc"]].concat(S.funding.map(function (f) { var d = f.delta || {}; return [iso(f.time), d.coin, d.szi, d.fundingRate, d.usdc]; }));
    else rows = [["time", "coin", "side", "type", "price", "trigger", "size", "original_size", "status"]].concat(S.ohist.map(function (h) { var o = h.order || {}; return [iso(o.timestamp), o.coin, o.side === "B" ? "buy" : "sell", o.orderType, o.limitPx, o.triggerPx || "", o.sz, o.origSz, h.status]; }));
    var csv = rows.map(function (r) { return r.map(function (v) { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(","); }).join("\n");
    var name = "sectora-dex-" + (k === "hist" ? "trades" : k === "fund" ? "funding" : "orders") + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    try { var u = URL.createObjectURL(new Blob([csv], { type: "text/csv" })), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); } catch (e) {}
  }
  function signPnl(x) { return isFinite(x) ? '<b class="' + (x >= 0 ? "up" : "dn") + '">' + (x >= 0 ? "+" : "") + fmtUsd(x) + " USDC</b>" : "<b>—</b>"; }
  function closeModal(coin) {
    var p = posOf(coin), m = S.byCoin[coin]; if (!p || !m) return;
    var szi = num(p.szi), abs = Math.abs(szi), Lg = szi > 0, ent = num(p.entryPx), ty = "market";
    modal("<h3>" + t("closeTitle") + '</h3><div class="hx-mrow"><span>' + esc(coin) + '-USDC</span><b class="' + (Lg ? "up" : "dn") + '">' + (Lg ? t("long") : t("short")) + " · " + fmtSz(abs, m) + " " + esc(coin) + "</b></div>" +
      '<div class="hx-otabs hx-mtabs"><button type="button" data-ct="market" class="is-on">' + t("market") + '</button><button type="button" data-ct="limit">' + t("limit") + "</button></div>" +
      '<div class="hx-in" id="hpClPxW" hidden><span class="hx-in-l">' + t("priceLbl") + '</span><input id="hpClPx" inputmode="decimal" autocomplete="off" value="' + HL.roundPx(m.mid || m.mark, m.szDecimals) + '"><span class="hx-in-u">USDC</span></div>' +
      '<div class="hx-in"><span class="hx-in-l">' + t("sizeLbl") + '</span><input id="hpClSz" inputmode="decimal" autocomplete="off" value="' + HL.roundSz(abs, m.szDecimals) + '"><span class="hx-in-u">' + esc(coin) + "</span></div>" +
      '<div class="hx-levq hx-mpct">' + [25, 50, 75, 100].map(function (v) { return '<button type="button" data-cp="' + v + '" class="' + (v === 100 ? "on" : "") + '">' + v + "%</button>"; }).join("") + "</div>" +
      '<div class="hx-mrow"><span>' + t("estPnl") + '</span><span id="hpClPnl"></span></div>' +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpClGo">' + t("confirm") + "</button>");
    function exitPx() { return ty === "market" ? (m.mid || m.mark) : num($("hpClPx").value); }
    function upd() { var sz = Math.min(abs, num($("hpClSz").value)); $("hpClPnl").innerHTML = signPnl(sz > 0 ? (exitPx() - ent) * sz * (Lg ? 1 : -1) : NaN); }
    upd(); $("hpModalBody").oninput = upd;
    $("hpModalBody").onclick = async function (e) {
      var c = e.target.closest("button"); if (!c) return;
      if (c.dataset.ct) { ty = c.dataset.ct; [].forEach.call($("hpModalBody").querySelectorAll("[data-ct]"), function (x) { x.classList.toggle("is-on", x === c); }); $("hpClPxW").hidden = ty !== "limit"; upd(); return; }
      if (c.dataset.cp) { $("hpClSz").value = HL.roundSz(abs * +c.dataset.cp / 100, m.szDecimals); [].forEach.call($("hpModalBody").querySelectorAll("[data-cp]"), function (x) { x.classList.toggle("on", x === c); }); upd(); return; }
      if (c.id !== "hpClGo" || S.busy) return;
      var sz = Math.min(abs, num($("hpClSz").value)), isBuy = !Lg, px = ty === "market" ? HL.marketPx(m.mid || m.mark, isBuy, m.szDecimals) : num($("hpClPx").value);
      if (!(sz > 0)) return toast(t("sizeLbl") + "?", true); if (!(px > 0)) return toast(t("priceLbl") + "?", true);
      modal(""); S.busy = t("closing"); updateSubmit();
      try {
        var r = await HL.placeOrders(S.agent, [{ asset: m.asset, isBuy: isBuy, px: px, sz: sz, reduceOnly: true, tif: ty === "market" ? "Ioc" : "Gtc", szDecimals: m.szDecimals }], S.builderActive);
        var res = r.response && r.response.data && r.response.data.statuses && r.response.data.statuses[0];
        if (res && res.resting) toast(t("resting") + " #" + res.resting.oid); else toast(t("close") + " " + coin + " ✓");
      } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  // cerrar todas las posiciones a mercado en un solo envio (reduce-only)
  function closeAllModal() {
    var pos = S.acct ? (S.acct.assetPositions || []).map(function (x) { return x.position; }).filter(function (p) { return num(p.szi) !== 0 && S.byCoin[p.coin]; }) : [];
    if (!pos.length) return;
    modal("<h3>" + t("closeAll") + '</h3><p class="hx-mnote">' + t("closeAllQ") + "</p>" + pos.map(function (p) {
      var szi = num(p.szi), m = S.byCoin[p.coin], up = live(p).up;
      return '<div class="hx-mrow"><span>' + esc(p.coin) + "-USDC · " + (szi > 0 ? t("long") : t("short")) + " " + fmtSz(Math.abs(szi), m) + "</span>" + signPnl(up) + "</div>"; }).join("") +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpCaGo">' + t("confirm") + "</button>");
    $("hpModalBody").onclick = async function (e) {
      var c = e.target.closest("button"); if (!c || c.id !== "hpCaGo" || S.busy) return;
      var orders = pos.map(function (p) { var m = S.byCoin[p.coin], szi = num(p.szi), isBuy = szi < 0;
        return { asset: m.asset, isBuy: isBuy, px: HL.marketPx(m.mid || m.mark, isBuy, m.szDecimals), sz: Math.abs(szi), reduceOnly: true, tif: "Ioc", szDecimals: m.szDecimals }; });
      modal(""); S.busy = t("closing"); updateSubmit();
      try {
        var r = await HL.placeOrders(S.agent, orders, S.builderActive);
        var bad = ((r.response && r.response.data && r.response.data.statuses) || []).filter(function (x) { return x && x.error; })[0];
        if (bad) throw new Error(bad.error);
        toast(t("closeAll") + " ✓");
      } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  function marginModal(coin) {
    var p = posOf(coin), m = S.byCoin[coin]; if (!p || !m) return; var add = true;
    modal("<h3>" + t("margin") + '</h3><div class="hx-mrow"><span>' + esc(coin) + "-USDC · " + t("isolated") + " " + (p.leverage ? p.leverage.value + "x" : "") + "</span><b>" + fmtUsd(p.marginUsed) + " USDC</b></div>" +
      '<div class="hx-mrow"><span>' + t("liq") + "</span><b>" + fmtPx(p.liquidationPx, m) + "</b></div>" +
      '<div class="hx-otabs hx-mtabs"><button type="button" data-mg="add" class="is-on">' + t("addM") + '</button><button type="button" data-mg="rem">' + t("remM") + "</button></div>" +
      '<div class="hx-in"><span class="hx-in-l">' + t("amount") + '</span><input id="hpMgA" inputmode="decimal" autocomplete="off"><span class="hx-in-u">USDC</span></div>' +
      '<div class="hx-mrow hx-mrow-s"><span>' + t("avail") + "</span><span>" + fmtUsd(avail()) + " USDC</span></div>" +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpMgGo">' + t("confirm") + "</button>");
    $("hpModalBody").onclick = async function (e) {
      var c = e.target.closest("button"); if (!c) return;
      if (c.dataset.mg) { add = c.dataset.mg === "add"; [].forEach.call($("hpModalBody").querySelectorAll("[data-mg]"), function (x) { x.classList.toggle("is-on", x === c); }); return; }
      if (c.id !== "hpMgGo" || S.busy) return;
      var v = num($("hpMgA").value); if (!(v > 0)) return toast(t("amount") + "?", true);
      modal(""); S.busy = t("working"); updateSubmit();
      try { await HL.updateIsolatedMargin(S.agent, m.asset, add ? v : -v); toast(t("margin") + " ✓"); } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  function editModal(oid) {
    var o = S.orders.filter(function (x) { return x.oid === oid; })[0], m = o && S.byCoin[o.coin]; if (!o || !m || isTrig(o)) return;
    var B = o.side === "B";
    modal("<h3>" + t("modifyTitle") + '</h3><div class="hx-mrow"><span>' + esc(o.coin) + "-USDC · " + t("limit") + '</span><b class="' + (B ? "up" : "dn") + '">' + (B ? t("long") : t("short")) + "</b></div>" +
      '<div class="hx-in"><span class="hx-in-l">' + t("priceLbl") + '</span><input id="hpEdPx" inputmode="decimal" autocomplete="off" value="' + esc(o.limitPx) + '"><span class="hx-in-u">USDC</span></div>' +
      '<div class="hx-in"><span class="hx-in-l">' + t("sizeLbl") + '</span><input id="hpEdSz" inputmode="decimal" autocomplete="off" value="' + esc(o.sz) + '"><span class="hx-in-u">' + esc(o.coin) + "</span></div>" +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpEdGo">' + t("confirm") + "</button>");
    $("hpModalBody").onclick = async function (e) {
      var c = e.target.closest("button"); if (!c || c.id !== "hpEdGo" || S.busy) return;
      var px = num($("hpEdPx").value), sz = num($("hpEdSz").value); if (!(px > 0) || !(sz > 0)) return toast(t("priceLbl") + " / " + t("sizeLbl") + "?", true);
      modal(""); S.busy = t("working"); updateSubmit();
      try { await HL.modifyOrder(S.agent, oid, { asset: m.asset, isBuy: B, px: px, sz: sz, reduceOnly: !!o.reduceOnly, tif: o.tif || "Gtc", szDecimals: m.szDecimals }); toast(t("modify") + " ✓"); }
      catch (err) { toast(t("err") + ": " + niceErr(err), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  function tpslModal(coin) {
    var p = posOf(coin), m = S.byCoin[coin]; if (!p || !m) return;
    var szi = num(p.szi), abs = Math.abs(szi), Lg = szi > 0, ent = num(p.entryPx), old = posTpsl(coin);
    modal("<h3>" + t("tpslTitle") + '</h3><div class="hx-mrow"><span>' + esc(coin) + '-USDC</span><b class="' + (Lg ? "up" : "dn") + '">' + (Lg ? t("long") : t("short")) + " · " + fmtSz(abs, m) + " " + esc(coin) + "</b></div>" +
      '<div class="hx-mrow"><span>' + t("entry") + " / " + t("markPx") + "</span><b>" + fmtPx(ent, m) + " / " + fmtPx(m.mark, m) + "</b></div>" +
      '<div class="hx-in"><span class="hx-in-l">' + t("tpPx") + '</span><input id="hpTpI" inputmode="decimal" autocomplete="off" value="' + (old.tp ? esc(old.tp.triggerPx) : "") + '"><span class="hx-in-u">USDC</span></div>' +
      '<div class="hx-in"><span class="hx-in-l">' + t("gainPct") + '</span><input id="hpTpG" inputmode="decimal" autocomplete="off"><span class="hx-in-u">%</span></div>' +
      '<div class="hx-mrow hx-mrow-s"><span>' + t("estPnl") + '</span><span id="hpTpE"></span></div>' +
      '<div class="hx-in"><span class="hx-in-l">' + t("slPx") + '</span><input id="hpSlI" inputmode="decimal" autocomplete="off" value="' + (old.sl ? esc(old.sl.triggerPx) : "") + '"><span class="hx-in-u">USDC</span></div>' +
      '<div class="hx-in"><span class="hx-in-l">' + t("lossPct") + '</span><input id="hpSlG" inputmode="decimal" autocomplete="off"><span class="hx-in-u">%</span></div>' +
      '<div class="hx-mrow hx-mrow-s"><span>' + t("estPnl") + '</span><span id="hpSlE"></span></div>' +
      '<p class="hx-mnote">' + t("tpslNote") + "</p>" +
      '<button type="button" class="hx-btn hx-btn-w hx-mbtn" id="hpTpGo">' + t("confirm") + "</button>" +
      (old.tp || old.sl ? '<button type="button" class="hx-btn hx-btn-g hx-mbtn" id="hpTpDel">' + t("remove") + "</button>" : ""));
    function pnl(x) { return x > 0 ? (x - ent) * abs * (Lg ? 1 : -1) : NaN; }
    function upd() { $("hpTpE").innerHTML = signPnl(pnl(num($("hpTpI").value))); $("hpSlE").innerHTML = signPnl(pnl(num($("hpSlI").value))); }
    // % sobre el margen de la posicion (como el ROE): precio <-> porcentaje en los dos sentidos
    var marg = num(p.marginUsed) || (abs * ent / ((p.leverage && p.leverage.value) || S.lev));
    function pctOf(x) { var v = pnl(x); return isFinite(v) && marg > 0 ? Math.abs(v / marg * 100).toFixed(2) : ""; }
    function pxOf(pc, gain) { var d = pc / 100 * marg / abs; return HL.roundPx(ent + (gain === Lg ? d : -d), m.szDecimals); }
    $("hpTpG").value = pctOf(num($("hpTpI").value)); $("hpSlG").value = pctOf(num($("hpSlI").value));
    upd(); $("hpModalBody").oninput = function (e) {
      var id = e.target.id;
      if (id === "hpTpI") $("hpTpG").value = pctOf(num(e.target.value));
      if (id === "hpSlI") $("hpSlG").value = pctOf(num(e.target.value));
      if (id === "hpTpG") $("hpTpI").value = num(e.target.value) > 0 ? pxOf(num(e.target.value), true) : "";
      if (id === "hpSlG") $("hpSlI").value = num(e.target.value) > 0 ? pxOf(num(e.target.value), false) : "";
      upd();
    };
    $("hpModalBody").onclick = async function (e) {
      var c = e.target.closest("button"); if (!c || S.busy || (c.id !== "hpTpGo" && c.id !== "hpTpDel")) return;
      var del = c.id === "hpTpDel", tp = del ? 0 : num($("hpTpI").value), sl = del ? 0 : num($("hpSlI").value), ref = m.mark || m.mid;
      if (!del && ((tp > 0 && (Lg ? tp <= ref : tp >= ref)) || (sl > 0 && (Lg ? sl >= ref : sl <= ref)))) return toast(t("badTpsl"), true);
      var same = function (o, v) { return o && v > 0 && Math.abs(num(o.triggerPx) - HL.roundPx(v, m.szDecimals)) < 1e-12; };
      var add = [], drop = [];
      [["tp", tp, old.tp], ["sl", sl, old.sl]].forEach(function (x) {
        if (same(x[2], x[1])) return;
        if (x[1] > 0) add.push({ asset: m.asset, isBuy: !Lg, px: HL.triggerLimitPx(x[1], !Lg, m.szDecimals), sz: abs, reduceOnly: true, szDecimals: m.szDecimals, trigger: { px: x[1], tpsl: x[0] } });
        if (x[2]) drop.push({ asset: m.asset, oid: x[2].oid });
      });
      modal(""); if (!add.length && !drop.length) return;
      S.busy = t("working"); updateSubmit();
      try {
        if (add.length) {
          var r = await HL.placeOrders(S.agent, add, S.builderActive, "positionTpsl");
          var bad = ((r.response && r.response.data && r.response.data.statuses) || []).filter(function (x) { return x && x.error; })[0];
          if (bad) throw new Error(bad.error);
        }
        if (drop.length) await HL.cancelMany(S.agent, drop);
        toast(del ? t("remove") + " ✓" : t("tpslOk") + " ✓");
      } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
      S.busy = false; updateSubmit(); refreshAcct();
    };
  }
  $("hpTable").addEventListener("click", async function (e) {
    var b = e.target.closest("button"); if (!b || S.busy) return;
    if (b.dataset.connect) return pickWallet();
    if (b.dataset.acct) return b.dataset.acct === "dep" ? openDeposit() : b.dataset.acct === "tr" ? openTransfer() : openWithdraw();
    if (b.dataset.csv) return exportCsv(b.dataset.csv);
    if (b.dataset.goc) { setCoin(b.dataset.goc); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e2) {} return; }
    if (!S.agent || !S.agentOk) return enableTrading();
    try {
      if (b.dataset.close) return closeModal(b.dataset.close);
      if (b.dataset.closeall) return closeAllModal();
      if (b.dataset.margin) return marginModal(b.dataset.margin);
      if (b.dataset.edit) return editModal(+b.dataset.edit);
      if (b.dataset.twapc) {
        var tm = S.byCoin[b.dataset.tcoin]; if (!tm) return;
        S.busy = t("working"); updateSubmit(); await HL.twapCancel(S.agent, tm.asset, +b.dataset.twapc); toast(t("cancel") + " TWAP ✓"); setTimeout(loadTwaps, 600);
      } else
      if (b.dataset.tpsl) return tpslModal(b.dataset.tpsl);
      if (b.dataset.cancelall) {
        var list = S.orders.map(function (o) { var mo = S.byCoin[o.coin]; return mo ? { asset: mo.asset, oid: o.oid } : null; }).filter(Boolean); if (!list.length) return;
        S.busy = t("working"); updateSubmit(); await HL.cancelMany(S.agent, list); toast(t("cancelAll") + " ✓");
      } else if (b.dataset.cancel) {
        var mm = S.byCoin[b.dataset.ccoin]; if (!mm) return;
        await HL.cancel(S.agent, mm.asset, +b.dataset.cancel); toast(t("cancel") + " ✓");
      }
    } catch (err) { toast(t("err") + ": " + niceErr(err), true); }
    S.busy = false; updateSubmit(); refreshAcct();
  });

  /* ---------- intro al entrar en Perps: particulas que forman el anillo de Sectora ----------
     Cada punto es un elemento animado con Web Animations (transform y opacity): la tarjeta grafica los mueve aunque la
     pagina este ocupada cargando el grafico y el libro, asi la intro fluye siempre y se ve nitida en cualquier pantalla.
     ~1,8 s. Se corta al salir de Perps y respeta "reducir movimiento". */
  var introCtl = null;
  window.SX_DEX_INTRO = function () { playIntro(); };
  function stopIntro() { if (introCtl) { var f = introCtl; introCtl = null; f(); } }
  function playIntro() {
    stopIntro();
    if (document.getElementById("sxIn")) return; // la intro de carga de la pagina ya esta en pantalla
    try { if (window.self !== window.top) return; } catch (e) { return; } // miniatura de la portada: sin intro
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!document.body.animate) return;
    var W = window.innerWidth, Hh = window.innerHeight, small = W < 600, N = small ? 160 : 200, R = small ? 54 : 70, T = 1800;
    var root = document.createElement("div"); root.className = "sx-intro"; root.setAttribute("aria-hidden", "true");
    var spin = document.createElement("div"); spin.className = "sx-spin"; root.appendChild(spin);
    var pct = document.createElement("div"); pct.className = "sx-pct"; pct.textContent = "0%"; root.appendChild(pct);
    var seed = 91, rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var A = [], IO = "cubic-bezier(.65,0,.35,1)", IN = "cubic-bezier(.55,0,1,.45)";
    function tr(x, y) { return "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"; }
    for (var i = 0; i < N; i++) {
      var x0 = rnd() * W - W / 2, y0 = rnd() * Hh - Hh / 2, a = i / N * Math.PI * 2, d = rnd() * 260, sp = .6 + rnd() * .9, isB = rnd() < .3;
      var ca = Math.cos(a), sa = Math.sin(a), tx = ca * R, ty = sa * R, ox = ca * (R + 260 * sp), oy = sa * (R + 260 * sp);
      var el = document.createElement("i"); if (isB) el.className = "b"; spin.appendChild(el);
      A.push(el.animate([
        { offset: 0, transform: tr(x0, y0), opacity: .35 },
        { offset: d / T, transform: tr(x0, y0), opacity: .35, easing: IO },
        { offset: (d + 820) / T, transform: tr(tx, ty), opacity: 1 },
        { offset: 1250 / T, transform: tr(tx, ty), opacity: 1, easing: IN },
        { offset: 1700 / T, transform: tr(ox, oy), opacity: 0 },
        { offset: 1, transform: tr(ox, oy), opacity: 0 }], { duration: T, fill: "forwards" }));
    }
    A.push(spin.animate([{ offset: 0, transform: "rotate(0rad)" }, { offset: 900 / T, transform: "rotate(0rad)", easing: IO }, { offset: 1250 / T, transform: "rotate(.6rad)" }, { offset: 1, transform: "rotate(.6rad)" }], { duration: T, fill: "forwards" }));
    A.push(pct.animate([{ offset: 0, opacity: 1 }, { offset: 1150 / T, opacity: 1 }, { offset: 1350 / T, opacity: 0 }, { offset: 1, opacity: 0 }], { duration: T, fill: "forwards" }));
    var fade = root.animate([{ offset: 0, opacity: 1 }, { offset: (T - 300) / T, opacity: 1 }, { offset: 1, opacity: 0 }], { duration: T, fill: "forwards" }); A.push(fade);
    document.body.appendChild(root);
    var t0 = performance.now(), raf = 0, shown = -1;
    function eio(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function tick(now) { var k = Math.min(1, (now - t0) / 1150), v = Math.round(eio(k) * 100); if (v !== shown) { shown = v; pct.textContent = v + "%"; } if (k < 1) raf = requestAnimationFrame(tick); }
    raf = requestAnimationFrame(tick);
    fade.onfinish = function () { if (introCtl === stop) stopIntro(); };
    function stop() { cancelAnimationFrame(raf); A.forEach(function (x) { try { x.cancel(); } catch (e) {} }); if (root.parentNode) root.parentNode.removeChild(root); }
    introCtl = stop;
  }

  /* ---------- textos fijos, idioma, tamano y bucles ---------- */
  function paintStatic() {
    $("hpSearch").placeholder = t("search"); $("hpChartTgl").setAttribute("aria-label", t("chart"));
    $("hpRisk").innerHTML = esc(t("risk")) + " <span>" + esc(t("venue")) + "</span>";
    var bn = document.querySelector(".dx-banner [data-i18n='dex.banner'], .dx-banner .hp-banner"); if (bn) { bn.removeAttribute("data-i18n"); bn.className = "hp-banner"; bn.textContent = t("banner"); }
    renderHead(); renderBookFrame(); renderBook(); renderForm(); renderTable(); renderAcct(); paintConnect(); legend();
    if (!$("hpPicker").hidden) renderPicker();
  }
  new MutationObserver(paintStatic).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  new MutationObserver(function () { perpsOn(); if (!panel.hidden) { startPerps(); setTimeout(function () { renderBookFrame(); renderBook(); }, 30); } else stopIntro(); }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  perpsOn();
  var rz = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rz); rz = setTimeout(function () {
      var n = isNarrow(); if (n !== S.narrow) { S.narrow = n; renderBookFrame(); renderTable(); if (chart) chart.priceScale("right").applyOptions({ scaleMargins: { top: n ? 0.2 : 0.1, bottom: 0.24 } }); }
      renderBook();
    }, 120);
  });
  function visible() { return !panel.hidden && document.visibilityState === "visible"; }
  setInterval(function () { if (started && visible() && (!$("hpPicker").hidden || Date.now() - (S.mkAt || 0) > 30000)) { S.mkAt = Date.now(); loadMarkets().catch(function () {}); } }, 10000);
  setInterval(function () { if (visible() && (!S.wsOk || (Date.now() - S.lastBookAt > 4000 && Date.now() - (S.bookAskAt || 0) > 4000))) loadBook(); }, 2000);
  setInterval(function () { if (!visible() || !S.markets.length) return; if (!S.wsOk || S.candles.length < 2) loadCandles(S.candles.length < 2); if (!isFinite(S.hi24)) load24h(); }, 15000);
  setInterval(function () { if (visible()) load24h(); }, 120000);
  // cuenta: cada 5 s solo si el WebSocket de cuenta no esta dando datos; si lo esta, una consulta completa cada 30 s
  // (menos consultas por persona: varias personas detras de la misma red movil no chocan con el limite del exchange)
  setInterval(function () { if (!S.user || !visible()) return; var ws = Date.now() - (S.wsAcctAt || 0) < 15000; if (!ws || Date.now() - (S.acctAt || 0) > 30000) refreshAcct(); }, 5000);
  setInterval(function () { if (S.user && tableTab === "hist" && visible()) loadFills(); }, 15000);
  setInterval(function () { var c = R.querySelector(".hx-cd"); if (c) c.textContent = countdown(); }, 1000);
  // una conexion "abierta" pero muda (cambio de red en el telefono) se reemplaza: el libro de BTC manda datos varias veces por segundo
  setInterval(function () { if (started && visible() && W.ws && W.ws.readyState === 1 && Date.now() - (W.lastMsg || 0) > 14000) { var o = W.ws; W.ws = null; S.wsOk = false; try { o.close(); } catch (e) {} wsOpen(); } }, 3000);
  function catchUp() { if (!started || !visible()) return; wsNow(); loadBook(); loadMarkets().catch(function () {}); if (S.user) refreshAcct(); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") catchUp(); });
  window.addEventListener("online", catchUp);
  if (location.hash === "#perps") { var pb = document.querySelector('#dexTabs [data-tab="perps"]'); if (pb) setTimeout(function () { pb.click(); }, 50); }

  async function checkBuilder() {
    if (!HL.CFG.builder) { S.builderActive = false; return; }
    try { var r = await HL.info({ type: "clearinghouseState", user: HL.CFG.builder.toLowerCase() });
      var was = S.builderActive; S.builderActive = num(r.marginSummary.accountValue) >= 100;
      if (was !== S.builderActive) { calc(); if (S.user) refreshAcct(); } } catch (e) {}
  }
  setInterval(function () { if (started) checkBuilder(); }, 60000);

  /* los datos de Perps (mercados, tiempo real, velas) solo se descargan al entrar en Perps: en Trade no compiten por la conexion
     ni gastan datos del telefono. La intro de entrada cubre esa primera carga. */
  var started = false;
  function startPerps() {
    if (started) return; started = true;
    wsOpen(); subCoin(); checkBuilder();
    boot(0);
  }
  // si la primera carga falla (red movil, demasiadas consultas), se reintenta en segundos en vez de dejar el terminal vacio
  function boot(n) {
    loadMarkets().then(function () { renderBookFrame(); loadCandles(true); loadBook(); load24h(); })
      .catch(function () { if (n < 30) setTimeout(function () { boot(n + 1); }, Math.min(8000, 1200 * (n + 1))); });
  }

  /* ---------- pestana Mercados: la lista de perpetuos en vivo es lo primero al abrir el DEX; luego Perps y $SECT ---------- */
  var MKH = null;
  (function () {
    var MK = document.getElementById("dexMarkets"); if (!MK) return;
    var MKT = {
      en: { title: "Perpetual markets", sub: "{n} markets · live prices · up to 40x", trade: "Trade", sect: "Spot · Uniswap V3", buy: "Buy $SECT" },
      es: { title: "Mercados perpetuos", sub: "{n} mercados · precios en vivo · hasta 40x", trade: "Operar", sect: "Spot · Uniswap V3", buy: "Comprar $SECT" },
      zh: { title: "永续合约市场", sub: "{n} 个市场 · 实时价格 · 最高 40 倍", trade: "交易", sect: "现货 · Uniswap V3", buy: "购买 $SECT" },
      hi: { title: "परपेचुअल मार्केट्स", sub: "{n} मार्केट · लाइव कीमतें · 40x तक", trade: "ट्रेड", sect: "स्पॉट · Uniswap V3", buy: "$SECT खरीदें" },
      ar: { title: "أسواق العقود الدائمة", sub: "{n} سوقًا · أسعار مباشرة · حتى 40x", trade: "تداول", sect: "فوري · Uniswap V3", buy: "اشترِ \u2066$SECT\u2069" },
      pt: { title: "Mercados perpétuos", sub: "{n} mercados · preços ao vivo · até 40x", trade: "Negociar", sect: "Spot · Uniswap V3", buy: "Comprar $SECT" },
      fr: { title: "Marchés perpétuels", sub: "{n} marchés · prix en direct · jusqu'à 40x", trade: "Trader", sect: "Spot · Uniswap V3", buy: "Acheter $SECT" },
      ru: { title: "Бессрочные рынки", sub: "{n} рынков · цены в реальном времени · до 40x", trade: "Торговать", sect: "Спот · Uniswap V3", buy: "Купить $SECT" },
      de: { title: "Perpetual-Märkte", sub: "{n} Märkte · Live-Preise · bis zu 40x", trade: "Handeln", sect: "Spot · Uniswap V3", buy: "$SECT kaufen" },
      ja: { title: "無期限先物マーケット", sub: "{n} マーケット · リアルタイム価格 · 最大40倍", trade: "取引", sect: "現物 · Uniswap V3", buy: "$SECT を購入" },
      ko: { title: "무기한 선물 마켓", sub: "{n}개 마켓 · 실시간 가격 · 최대 40배", trade: "거래", sect: "현물 · Uniswap V3", buy: "$SECT 구매" },
      it: { title: "Mercati perpetui", sub: "{n} mercati · prezzi in tempo reale · fino a 40x", trade: "Negozia", sect: "Spot · Uniswap V3", buy: "Acquista $SECT" },
      tr: { title: "Sürekli vadeli piyasalar", sub: "{n} piyasa · canlı fiyatlar · 40x'e kadar", trade: "İşlem yap", sect: "Spot · Uniswap V3", buy: "$SECT al" },
      vi: { title: "Thị trường vĩnh cửu", sub: "{n} thị trường · giá trực tiếp · tới 40x", trade: "Giao dịch", sect: "Giao ngay · Uniswap V3", buy: "Mua $SECT" }
    };
    function mt(k) { var l = L(); return (MKT[l] || MKT.en)[k] || MKT.en[k]; }
    var box = document.createElement("div"); box.className = "hx hm"; MK.appendChild(box);
    box.innerHTML = '<div class="hm-top"><div class="hm-ttl"><h1 id="hmT"></h1><p id="hmS"></p></div><label class="hx-pk-search hm-q">' + I_SEARCH +
      '<input id="hmQ" type="text" autocomplete="off" spellcheck="false"></label></div>' +
      '<div class="hm-head" id="hmHead"></div><div class="hm-list" id="hmList"><div class="hx-bk-load"></div></div>';
    var q = "", sk = "vol", sd = -1, rt = 0, midsAt = 0, on = false;
    function px(m) { return isFinite(m.mid) ? m.mid : m.mark; }
    function chg(m) { return m.prev ? (px(m) / m.prev - 1) * 100 : 0; }
    function list() {
      var u = q.trim().toUpperCase();
      return S.markets.filter(function (m) { return m.coin !== "HYPE" && (!u || m.coin.toUpperCase().indexOf(u) >= 0); });
    }
    function texts() {
      $("hmT").textContent = mt("title"); $("hmQ").placeholder = t("search");
      var cols = [["coin", t("symbol")], ["px", t("lastPx")], ["chg", t("chg")], ["vol", t("vol")], ["oi", t("oi")]];
      $("hmHead").innerHTML = cols.map(function (c) { return '<button type="button" data-ms="' + c[0] + '" class="' + (sk === c[0] ? "is-on" : "") + '">' + esc(c[1]) + (sk === c[0] ? (sd < 0 ? " ↓" : " ↑") : "") + "</button>"; }).join("") + "<span></span>";
    }
    function render() {
      rt = 0; if (!on || !S.markets.length) return;
      var all = list(), key = { coin: function (m) { return m.coin; }, px: px, chg: chg, vol: function (m) { return m.vol; }, oi: function (m) { return m.oi; } }[sk];
      all.sort(function (a, b) { var x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : 0) * sd; });
      $("hmS").textContent = mt("sub").replace("{n}", S.markets.filter(function (m) { return m.coin !== "HYPE"; }).length);
      if (!all.length) { $("hmList").innerHTML = '<p class="hm-empty">' + esc(t("noMarkets")) + "</p>"; return; }
      var tr = esc(mt("trade"));
      $("hmList").innerHTML = all.map(function (m) {
        var c = chg(m);
        return '<div class="hm-row" data-mk="' + esc(m.coin) + '"><span class="hm-sym">' + icon(m.coin) + "<b>" + esc(m.coin) + "<small>-USDC</small></b><em>" + m.maxLev + "x</em></span>" +
          "<span>" + fmtPx(px(m), m) + '</span><span class="' + (c >= 0 ? "up" : "dn") + '">' + fmtPct(c) + "</span><span>" + fmtBig(m.vol) + "</span><span>" + fmtBig(m.oi) + "</span>" +
          '<span class="hm-b"><button type="button" tabindex="-1">' + tr + "</button></span></div>";
      }).join("");
    }
    function soon() { if (!rt) rt = setTimeout(render, 900); }
    MKH = function () { midsAt = Date.now(); if (on) soon(); };
    function load(n) { loadMarkets().then(function () { S.mkAt = Date.now(); render(); }).catch(function () { if (on && n < 30) setTimeout(function () { load(n + 1); }, Math.min(8000, 1200 * (n + 1))); }); }
    // solo con la pestana a la vista (no mientras la portada la tapa ni con la pagina en segundo plano)
    function show() {
      var v = !MK.hidden && document.visibilityState === "visible" && !document.documentElement.classList.contains("sxh-on");
      if (v === on) return; on = v;
      if (!on) { wsUnsub("mids"); return; }
      texts(); if (!S.markets.length) load(0); else render();
      wsOpen(); wsSub("mids", { type: "allMids" });
    }
    new MutationObserver(show).observe(MK, { attributes: true, attributeFilter: ["hidden"] });
    new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function () { if (on) { texts(); render(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.addEventListener("visibilitychange", show);
    // volumen e interes abierto cada 30 s; si los precios en vivo no llegan, la lista se pide cada 10 s
    setInterval(function () { if (!on) return; var stale = Date.now() - midsAt > 8000; if (Date.now() - (S.mkAt || 0) > (stale ? 10000 : 30000)) { S.mkAt = Date.now(); loadMarkets().then(render).catch(function () {}); } }, 2000);
    $("hmQ").addEventListener("input", function (e) { q = e.target.value; render(); });
    $("hmHead").addEventListener("click", function (e) { var b = e.target.closest("[data-ms]"); if (!b) return; var k = b.dataset.ms; if (sk === k) sd = -sd; else { sk = k; sd = k === "coin" ? 1 : -1; } texts(); render(); });
    function tab(n) { var b = document.querySelector('#dexTabs [data-tab="' + n + '"]'); if (b) b.click(); try { window.scrollTo(0, 0); } catch (e) {} }
    $("hmList").addEventListener("click", function (e) {
      var r = e.target.closest("[data-mk]"); if (!r) return; var c = r.dataset.mk;
      if (started) setCoin(c); else if (S.byCoin[c]) { S.coin = c; saveUi(); }
      tab("perps");
    });
    if (location.hash === "#trade" || location.hash === "#sect") setTimeout(function () { tab("trade"); }, 50);
    if (!/^#(perps|trade|sect)$/.test(location.hash)) show();
  })();
  initChart(); paintStatic();
  if (!panel.hidden) startPerps();
  try {
    // en la miniatura de la portada (iframe) nunca se reconecta la billetera
    if (window.self === window.top && localStorage.getItem("sx:hl:last") === "wc") wcRestore();
    else if (window.self === window.top && localStorage.getItem("sx:hl:last") && window.ethereum) window.ethereum.request({ method: "eth_accounts" }).then(function (a) { if (a && a[0]) connect(window.ethereum); });
  } catch (e) {}
})();
