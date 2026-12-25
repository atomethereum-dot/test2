/* Sectora DEX · analisis tecnico: indicadores y herramientas de dibujo para los graficos de Perps y $SECT.
   Se engancha a los graficos que ya existen (dex-perps.js y dex-spot.js) sin cambiar su logica: cada llamada
   desde esos archivos va protegida, asi que si este archivo falla o no carga los graficos siguen igual.
   No se activa dentro de la miniatura del cover (iframe). Indicadores y dibujos se guardan en este navegador. */
(function () {
  "use strict";
  if (window.self !== window.top) return;

  var LS = {
    get: function (k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- textos (14 idiomas) ---------- */
  var L = {
    en: { ind: "Indicators", draw: "Drawing tools", ov: "On the chart", osc: "Lower panel", bb: "Bollinger Bands", stoch: "Stochastic", trend: "Trend line", hline: "Horizontal line", vline: "Vertical line", fib: "Fibonacci retracement", rect: "Rectangle", meas: "Measure", undo: "Undo", clear: "Delete all drawings", del: "Delete", h2: "Click two points on the chart", h1: "Click on the chart", t2: "Tap two points on the chart", t1: "Tap on the chart", esc: "Esc to cancel", bars: "bars", close: "Close", reset: "Remove all indicators" },
    es: { ind: "Indicadores", draw: "Herramientas de dibujo", ov: "Sobre el gráfico", osc: "Panel inferior", bb: "Bandas de Bollinger", stoch: "Estocástico", trend: "Línea de tendencia", hline: "Línea horizontal", vline: "Línea vertical", fib: "Retroceso de Fibonacci", rect: "Rectángulo", meas: "Medir", undo: "Deshacer", clear: "Borrar todos los dibujos", del: "Borrar", h2: "Haz clic en dos puntos del gráfico", h1: "Haz clic en el gráfico", t2: "Toca dos puntos del gráfico", t1: "Toca el gráfico", esc: "Esc para cancelar", bars: "velas", close: "Cerrar", reset: "Quitar todos los indicadores" },
    zh: { ind: "指标", draw: "画线工具", ov: "主图", osc: "副图", bb: "布林带", stoch: "随机指标", trend: "趋势线", hline: "水平线", vline: "垂直线", fib: "斐波那契回撤", rect: "矩形", meas: "测量", undo: "撤销", clear: "删除全部画线", del: "删除", h2: "在图表上点击两个点", h1: "在图表上点击", t2: "在图表上轻触两个点", t1: "在图表上轻触", esc: "按 Esc 取消", bars: "根K线", close: "关闭", reset: "移除全部指标" },
    hi: { ind: "इंडिकेटर", draw: "ड्रॉइंग टूल", ov: "चार्ट पर", osc: "नीचे का पैनल", bb: "बोलिंजर बैंड", stoch: "स्टोकेस्टिक", trend: "ट्रेंड लाइन", hline: "क्षैतिज रेखा", vline: "ऊर्ध्वाधर रेखा", fib: "फिबोनाची रिट्रेसमेंट", rect: "आयत", meas: "मापें", undo: "पूर्ववत करें", clear: "सभी ड्रॉइंग हटाएँ", del: "हटाएँ", h2: "चार्ट पर दो बिंदुओं पर क्लिक करें", h1: "चार्ट पर क्लिक करें", t2: "चार्ट पर दो बिंदु टैप करें", t1: "चार्ट पर टैप करें", esc: "रद्द करने के लिए Esc", bars: "कैंडल", close: "बंद करें", reset: "सभी इंडिकेटर हटाएँ" },
    ar: { ind: "المؤشرات", draw: "أدوات الرسم", ov: "على الرسم البياني", osc: "اللوحة السفلية", bb: "نطاقات بولينجر", stoch: "مؤشر ستوكاستيك", trend: "خط الاتجاه", hline: "خط أفقي", vline: "خط عمودي", fib: "تصحيح فيبوناتشي", rect: "مستطيل", meas: "قياس", undo: "تراجع", clear: "حذف كل الرسومات", del: "حذف", h2: "انقر على نقطتين في الرسم البياني", h1: "انقر على الرسم البياني", t2: "المس نقطتين في الرسم البياني", t1: "المس الرسم البياني", esc: "Esc للإلغاء", bars: "شموع", close: "إغلاق", reset: "إزالة كل المؤشرات" },
    pt: { ind: "Indicadores", draw: "Ferramentas de desenho", ov: "No gráfico", osc: "Painel inferior", bb: "Bandas de Bollinger", stoch: "Estocástico", trend: "Linha de tendência", hline: "Linha horizontal", vline: "Linha vertical", fib: "Retração de Fibonacci", rect: "Retângulo", meas: "Medir", undo: "Desfazer", clear: "Apagar todos os desenhos", del: "Apagar", h2: "Clique em dois pontos do gráfico", h1: "Clique no gráfico", t2: "Toque em dois pontos do gráfico", t1: "Toque no gráfico", esc: "Esc para cancelar", bars: "velas", close: "Fechar", reset: "Remover todos os indicadores" },
    fr: { ind: "Indicateurs", draw: "Outils de dessin", ov: "Sur le graphique", osc: "Panneau inférieur", bb: "Bandes de Bollinger", stoch: "Stochastique", trend: "Ligne de tendance", hline: "Ligne horizontale", vline: "Ligne verticale", fib: "Retracement de Fibonacci", rect: "Rectangle", meas: "Mesurer", undo: "Annuler", clear: "Supprimer tous les dessins", del: "Supprimer", h2: "Cliquez sur deux points du graphique", h1: "Cliquez sur le graphique", t2: "Touchez deux points du graphique", t1: "Touchez le graphique", esc: "Échap pour annuler", bars: "bougies", close: "Fermer", reset: "Retirer tous les indicateurs" },
    ru: { ind: "Индикаторы", draw: "Инструменты рисования", ov: "На графике", osc: "Нижняя панель", bb: "Полосы Боллинджера", stoch: "Стохастик", trend: "Линия тренда", hline: "Горизонтальная линия", vline: "Вертикальная линия", fib: "Коррекция Фибоначчи", rect: "Прямоугольник", meas: "Измерить", undo: "Отменить", clear: "Удалить все рисунки", del: "Удалить", h2: "Нажмите на две точки графика", h1: "Нажмите на график", t2: "Коснитесь двух точек графика", t1: "Коснитесь графика", esc: "Esc для отмены", bars: "свечей", close: "Закрыть", reset: "Убрать все индикаторы" },
    de: { ind: "Indikatoren", draw: "Zeichenwerkzeuge", ov: "Im Chart", osc: "Unteres Panel", bb: "Bollinger-Bänder", stoch: "Stochastik", trend: "Trendlinie", hline: "Horizontale Linie", vline: "Vertikale Linie", fib: "Fibonacci-Retracement", rect: "Rechteck", meas: "Messen", undo: "Rückgängig", clear: "Alle Zeichnungen löschen", del: "Löschen", h2: "Klicke auf zwei Punkte im Chart", h1: "Klicke in den Chart", t2: "Tippe auf zwei Punkte im Chart", t1: "Tippe in den Chart", esc: "Esc zum Abbrechen", bars: "Kerzen", close: "Schließen", reset: "Alle Indikatoren entfernen" },
    ja: { ind: "インジケーター", draw: "描画ツール", ov: "チャート上", osc: "下部パネル", bb: "ボリンジャーバンド", stoch: "ストキャスティクス", trend: "トレンドライン", hline: "水平線", vline: "垂直線", fib: "フィボナッチ・リトレースメント", rect: "長方形", meas: "計測", undo: "元に戻す", clear: "すべての描画を削除", del: "削除", h2: "チャート上の2点をクリック", h1: "チャートをクリック", t2: "チャート上の2点をタップ", t1: "チャートをタップ", esc: "Esc でキャンセル", bars: "本", close: "閉じる", reset: "すべてのインジケーターを削除" },
    ko: { ind: "지표", draw: "그리기 도구", ov: "차트 위", osc: "하단 패널", bb: "볼린저 밴드", stoch: "스토캐스틱", trend: "추세선", hline: "수평선", vline: "수직선", fib: "피보나치 되돌림", rect: "사각형", meas: "측정", undo: "실행 취소", clear: "모든 그림 삭제", del: "삭제", h2: "차트에서 두 지점을 클릭하세요", h1: "차트를 클릭하세요", t2: "차트에서 두 지점을 탭하세요", t1: "차트를 탭하세요", esc: "Esc로 취소", bars: "캔들", close: "닫기", reset: "모든 지표 제거" },
    it: { ind: "Indicatori", draw: "Strumenti di disegno", ov: "Sul grafico", osc: "Pannello inferiore", bb: "Bande di Bollinger", stoch: "Stocastico", trend: "Linea di tendenza", hline: "Linea orizzontale", vline: "Linea verticale", fib: "Ritracciamento di Fibonacci", rect: "Rettangolo", meas: "Misura", undo: "Annulla", clear: "Elimina tutti i disegni", del: "Elimina", h2: "Clicca su due punti del grafico", h1: "Clicca sul grafico", t2: "Tocca due punti del grafico", t1: "Tocca il grafico", esc: "Esc per annullare", bars: "candele", close: "Chiudi", reset: "Rimuovi tutti gli indicatori" },
    tr: { ind: "Göstergeler", draw: "Çizim araçları", ov: "Grafik üzerinde", osc: "Alt panel", bb: "Bollinger Bantları", stoch: "Stokastik", trend: "Trend çizgisi", hline: "Yatay çizgi", vline: "Dikey çizgi", fib: "Fibonacci düzeltmesi", rect: "Dikdörtgen", meas: "Ölç", undo: "Geri al", clear: "Tüm çizimleri sil", del: "Sil", h2: "Grafikte iki noktaya tıklayın", h1: "Grafiğe tıklayın", t2: "Grafikte iki noktaya dokunun", t1: "Grafiğe dokunun", esc: "İptal için Esc", bars: "mum", close: "Kapat", reset: "Tüm göstergeleri kaldır" },
    vi: { ind: "Chỉ báo", draw: "Công cụ vẽ", ov: "Trên biểu đồ", osc: "Bảng dưới", bb: "Dải Bollinger", stoch: "Stochastic", trend: "Đường xu hướng", hline: "Đường ngang", vline: "Đường dọc", fib: "Thoái lui Fibonacci", rect: "Hình chữ nhật", meas: "Đo", undo: "Hoàn tác", clear: "Xóa tất cả hình vẽ", del: "Xóa", h2: "Nhấp vào hai điểm trên biểu đồ", h1: "Nhấp vào biểu đồ", t2: "Chạm vào hai điểm trên biểu đồ", t1: "Chạm vào biểu đồ", esc: "Esc để hủy", bars: "nến", close: "Đóng", reset: "Gỡ tất cả chỉ báo" }
  };
  function lang() { var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase(); return L[l] ? l : "en"; }
  function tx(k) { var o = L[lang()]; return (o && o[k]) || L.en[k] || k; }
  var TOUCH = (function () { try { return window.matchMedia("(pointer: coarse)").matches; } catch (e) { return false; } })();

  /* ---------- indicadores ---------- */
  var IND = [
    { id: "ema20", g: "ov", label: "EMA 20", col: "#22c3ee" },
    { id: "ema50", g: "ov", label: "EMA 50", col: "#ff9f43" },
    { id: "bb", g: "ov", key: "bb", tail: " 20 2", col: "#a78bfa" },
    { id: "vwap", g: "ov", label: "VWAP", col: "#2dd4bf", vol: true },
    { id: "rsi", g: "osc", label: "RSI 14", col: "#c084fc" },
    { id: "macd", g: "osc", label: "MACD 12 26 9", col: "#3b82f6" },
    { id: "stoch", g: "osc", key: "stoch", tail: " 14 3 3", col: "#3b82f6" }
  ];
  function indName(d) { return d.label || (tx(d.key) + (d.tail || "")); }
  function byId(id) { for (var i = 0; i < IND.length; i++) if (IND[i].id === id) return IND[i]; return null; }

  function sma(v, n) { var o = new Array(v.length); for (var i = 0; i < v.length; i++) { if (i < n - 1) { o[i] = NaN; continue; } var s = 0, ok = true; for (var j = i - n + 1; j <= i; j++) { if (!isFinite(v[j])) { ok = false; break; } s += v[j]; } o[i] = ok ? s / n : NaN; } return o; }
  function ema(v, n) { var o = new Array(v.length), k = 2 / (n + 1), p = NaN, s = 0, c = 0; for (var i = 0; i < v.length; i++) { var x = v[i]; if (!isFinite(x)) { o[i] = NaN; continue; } if (!isFinite(p)) { s += x; c++; if (c === n) { p = s / n; o[i] = p; } else o[i] = NaN; } else { p = x * k + p * (1 - k); o[i] = p; } } return o; }
  function calc(id, C, tfMs) {
    var cl = C.map(function (k) { return k.c; }), n = C.length, i;
    if (id === "ema20") return { a: ema(cl, 20) };
    if (id === "ema50") return { a: ema(cl, 50) };
    if (id === "bb") { var m = sma(cl, 20), up = new Array(n), lo = new Array(n); for (i = 0; i < n; i++) { if (!isFinite(m[i])) { up[i] = lo[i] = NaN; continue; } var s = 0; for (var j = i - 19; j <= i; j++) s += (cl[j] - m[i]) * (cl[j] - m[i]); var sd = Math.sqrt(s / 20); up[i] = m[i] + 2 * sd; lo[i] = m[i] - 2 * sd; } return { a: m, b: up, c: lo }; }
    if (id === "vwap") { var o = new Array(n), pv = 0, vv = 0, day = null, daily = tfMs < 864e5; for (i = 0; i < n; i++) { var k = C[i], d = Math.floor(k.t / 864e5); if (daily && d !== day) { pv = 0; vv = 0; day = d; } var v = +k.v || 0; pv += (k.h + k.l + k.c) / 3 * v; vv += v; o[i] = vv > 0 ? pv / vv : NaN; } return { a: o }; }
    if (id === "rsi") { var r = new Array(n), ag = 0, al = 0; r[0] = NaN; for (i = 1; i < n; i++) { var ch = cl[i] - cl[i - 1], g = ch > 0 ? ch : 0, l = ch < 0 ? -ch : 0; if (i <= 14) { ag += g; al += l; if (i === 14) { ag /= 14; al /= 14; r[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al); } else r[i] = NaN; } else { ag = (ag * 13 + g) / 14; al = (al * 13 + l) / 14; r[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al); } } return { a: r }; }
    if (id === "macd") { var e12 = ema(cl, 12), e26 = ema(cl, 26), mc = new Array(n); for (i = 0; i < n; i++) mc[i] = isFinite(e12[i]) && isFinite(e26[i]) ? e12[i] - e26[i] : NaN; var sg = ema(mc, 9), h = new Array(n); for (i = 0; i < n; i++) h[i] = isFinite(mc[i]) && isFinite(sg[i]) ? mc[i] - sg[i] : NaN; return { a: mc, b: sg, h: h }; }
    if (id === "stoch") { var raw = new Array(n); for (i = 0; i < n; i++) { if (i < 13) { raw[i] = NaN; continue; } var hh = -Infinity, ll = Infinity; for (var q = i - 13; q <= i; q++) { if (C[q].h > hh) hh = C[q].h; if (C[q].l < ll) ll = C[q].l; } raw[i] = hh > ll ? (cl[i] - ll) / (hh - ll) * 100 : 50; } var kk = sma(raw, 3), dd = sma(kk, 3); return { a: kk, b: dd }; }
    return {};
  }

  /* ---------- iconos ---------- */
  var IC = {
    fx: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 15c3 0 3-10 7-10s4 10 7 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="3" cy="15" r="1.4" fill="currentColor"/><circle cx="17" cy="15" r="1.4" fill="currentColor"/></svg>',
    draw: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16l1-4 8-8 3 3-8 8-4 1z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 6l3 3" stroke="currentColor" stroke-width="1.5"/></svg>',
    trend: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 15L16 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="4" cy="15" r="2" fill="currentColor"/><circle cx="16" cy="5" r="2" fill="currentColor"/></svg>',
    hline: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="10" r="2" fill="currentColor"/></svg>',
    vline: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="10" r="2" fill="currentColor"/></svg>',
    fib: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14M3 8h14M3 11.5h14M3 16h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    rect: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3.5" y="5" width="13" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    meas: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13.5L13.5 3 17 6.5 6.5 17z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 10.5l1.5 1.5M8.5 8l1.5 1.5M11 5.5l1.5 1.5" stroke="currentColor" stroke-width="1.3"/></svg>',
    undo: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 6H12a4.5 4.5 0 010 9H6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9.5 3L6.5 6l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>'
  };
  var TOOLS = ["trend", "hline", "vline", "fib", "rect", "meas"];
  var TWO = { trend: 1, fib: 1, rect: 1, meas: 1 };
  var COL = { trend: "#4da3ff", hline: "#f0b90b", vline: "#9aa4b2", rect: "#4da3ff", fib: "#9aa4b2" };
  var FIB = [[0, "#9aa4b2"], [0.236, "#f6465d"], [0.382, "#ff9f43"], [0.5, "#0ecb81"], [0.618, "#22c3ee"], [0.786, "#4da3ff"], [1, "#9aa4b2"]];

  var INST = {};
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function attach(id, o) {
    if (INST[id] || !o || !o.chart || !o.series || !o.box) return;
    var I = { id: id, o: o, chart: o.chart, ser: o.series, LW: o.LW, act: [], S: {}, dr: [], key: null, tool: null, draft: null, meas: null, sel: null, hov: null, dirty: true, loop: false, sig: "" };
    INST[id] = I;
    var ps = o.chart.priceScale("right").options();
    I.mainM = { top: ps.scaleMargins.top, bottom: ps.scaleMargins.bottom };
    if (o.hasVol) { try { var vs = o.chart.priceScale("vol").options(); I.volM = { top: vs.scaleMargins.top, bottom: vs.scaleMargins.bottom }; } catch (e) { I.volM = null; } }

    /* barra: botones de indicadores y de dibujo */
    var tb = el("div", "sxta-tb");
    tb.innerHTML = '<button type="button" class="sxta-btn" data-a="ind" aria-haspopup="true">' + IC.fx + '<span class="sxta-bl"></span></button>' +
      '<button type="button" class="sxta-btn sxta-bi" data-a="draw" aria-pressed="false">' + IC.draw + "</button>";
    o.tool.appendChild(tb); I.tb = tb;
    /* capa de dibujo, leyenda de indicadores, paleta, menu, aviso y boton de borrar */
    var cv = el("canvas", "sxta-cv"); o.box.appendChild(cv); I.cv = cv; I.ctx = cv.getContext("2d");
    var lg = el("div", "sxta-leg"); o.box.appendChild(lg); I.lg = lg;
    var pal = el("div", "sxta-pal"); pal.hidden = true; o.box.appendChild(pal); I.pal = pal;
    var mn = el("div", "sxta-menu"); mn.hidden = true; o.box.appendChild(mn); I.mn = mn;
    var hint = el("div", "sxta-hint"); hint.hidden = true; o.box.appendChild(hint); I.hint = hint;
    var del = el("button", "sxta-del"); del.type = "button"; del.hidden = true; o.box.appendChild(del); I.delBtn = del;

    tb.addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]"); if (!b) return; e.stopPropagation();
      if (b.dataset.a === "ind") { if (mn.hidden) openMenu(I); else closeMenu(I); }
      else togglePal(I, pal.hidden);
    });
    mn.addEventListener("click", function (e) {
      e.stopPropagation();
      var b = e.target.closest("[data-i]"); if (b) { toggleInd(I, b.dataset.i); renderMenu(I); return; }
      if (e.target.closest("[data-x]")) { I.act.slice().forEach(function (k) { toggleInd(I, k); }); renderMenu(I); return; }
      if (e.target.closest("[data-c]")) closeMenu(I);
    });
    pal.addEventListener("click", function (e) {
      var b = e.target.closest("[data-t]"); if (!b) return; e.stopPropagation(); var t = b.dataset.t;
      if (t === "undo") { if (I.dr.length) { I.dr.pop(); saveDr(I); select(I, null); } return; }
      if (t === "clear") { I.dr = []; saveDr(I); select(I, null); I.meas = null; I.dirty = true; return; }
      setTool(I, I.tool === t ? null : t);
    });
    del.addEventListener("click", function (e) { e.stopPropagation(); if (I.sel) { var k = I.dr.indexOf(I.sel); if (k >= 0) I.dr.splice(k, 1); saveDr(I); select(I, null); } });
    document.addEventListener("click", function (e) { if (!mn.hidden && !mn.contains(e.target) && !tb.contains(e.target)) closeMenu(I); });
    document.addEventListener("keydown", function (e) {
      var tg = e.target && e.target.tagName; if (tg === "INPUT" || tg === "TEXTAREA" || tg === "SELECT") return;
      if (e.key === "Escape") { if (I.tool || I.draft) setTool(I, null); if (!mn.hidden) closeMenu(I); }
      if ((e.key === "Delete" || e.key === "Backspace") && I.sel) { var k = I.dr.indexOf(I.sel); if (k >= 0) { I.dr.splice(k, 1); saveDr(I); select(I, null); e.preventDefault(); } }
    });

    /* dibujo con puntero (solo con una herramienta activa) */
    var down = null;
    cv.addEventListener("pointerdown", function (e) {
      if (!I.tool) return; e.preventDefault(); var p = pos(I, e), pt = toTP(I, p.x, p.y, I.tool);
      if (!pt) return;
      if (!TWO[I.tool]) { commit(I, { k: I.tool, a: pt }); return; }
      if (!I.draft) { I.draft = { k: I.tool, a: pt, b: pt }; down = p; } else { I.draft.b = pt; commit(I, I.draft); down = null; }
      I.dirty = true; kick(I);
    });
    cv.addEventListener("pointermove", function (e) { if (!I.tool || !I.draft) return; var p = pos(I, e), pt = toTP(I, p.x, p.y, I.tool); if (pt) { I.draft.b = pt; I.dirty = true; } });
    cv.addEventListener("pointerup", function (e) {
      if (!I.tool || !I.draft || !down) return; var p = pos(I, e);
      if (Math.abs(p.x - down.x) + Math.abs(p.y - down.y) > 10) { var pt = toTP(I, p.x, p.y, I.tool); if (pt) { I.draft.b = pt; commit(I, I.draft); } }
      down = null;
    });
    /* seleccionar un dibujo con un clic normal sobre el grafico */
    o.chart.subscribeClick(function (p) {
      if (I.tool) return;
      if (I.meas) { I.meas = null; I.dirty = true; }
      if (!p || !p.point) { select(I, null); return; }
      select(I, hit(I, p.point.x, p.point.y));
    });
    o.chart.subscribeCrosshairMove(function (p) {
      var h = null; if (p && p.point && p.time != null) { h = (p.logical != null) ? Math.round(p.logical) : null; }
      if (h !== I.hov) { I.hov = h; legend(I); I.dirty = true; }
    });
    try { new ResizeObserver(function () { I.dirty = true; kick(I); }).observe(o.box); } catch (e) {}
    try { new MutationObserver(function () { labels(I); legend(I); if (!mn.hidden) renderMenu(I); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch (e) {}

    I.act = (LS.get("sx:ta:ind:" + id) || []).filter(function (k) { var d = byId(k); return d && !(d.vol && !o.hasVol); });
    var oscs = I.act.filter(function (k) { return byId(k).g === "osc"; });
    if (oscs.length > 1) I.act = I.act.filter(function (k) { return byId(k).g !== "osc" || k === oscs[0]; });
    labels(I);
    I.act.forEach(function (k) { mkSeries(I, k); });
    layout(I);
    data(id);
  }

  function labels(I) {
    I.tb.querySelector(".sxta-bl").textContent = tx("ind");
    I.tb.querySelector('[data-a="ind"]').setAttribute("aria-label", tx("ind"));
    var db = I.tb.querySelector('[data-a="draw"]'); db.title = tx("draw"); db.setAttribute("aria-label", tx("draw"));
    I.pal.innerHTML = TOOLS.map(function (t) { return '<button type="button" data-t="' + t + '" title="' + tx(t) + '" aria-label="' + tx(t) + '"' + (I.tool === t ? ' class="is-on"' : "") + ">" + IC[t] + "</button>"; }).join("") +
      '<i class="sxta-sep"></i><button type="button" data-t="undo" title="' + tx("undo") + '" aria-label="' + tx("undo") + '">' + IC.undo + "</button>" +
      '<button type="button" data-t="clear" title="' + tx("clear") + '" aria-label="' + tx("clear") + '">' + IC.trash + "</button>";
    I.delBtn.innerHTML = IC.trash + "<span>" + tx("del") + "</span>";
    if (I.tool) showHint(I);
  }
  function togglePal(I, open) {
    I.pal.hidden = !open; I.o.box.classList.toggle("sxta-palon", open);
    I.tb.querySelector('[data-a="draw"]').classList.toggle("is-on", open);
    I.tb.querySelector('[data-a="draw"]').setAttribute("aria-pressed", open ? "true" : "false");
    if (!open) setTool(I, null);
    legend(I);
  }
  function setTool(I, t) {
    I.tool = t; I.draft = null;
    [].forEach.call(I.pal.querySelectorAll("[data-t]"), function (b) { b.classList.toggle("is-on", b.dataset.t === t); });
    I.cv.classList.toggle("is-draw", !!t);
    if (t) { select(I, null); showHint(I); } else I.hint.hidden = true;
    I.dirty = true; kick(I);
  }
  function showHint(I) { var two = !!TWO[I.tool]; I.hint.textContent = tx(TOUCH ? (two ? "t2" : "t1") : (two ? "h2" : "h1")) + (TOUCH ? "" : " · " + tx("esc")); I.hint.hidden = false; }
  function commit(I, d) {
    var k = d.k; d = { k: k, a: d.a, b: d.b };
    if (k === "meas") { I.meas = d; } else { I.dr.push(d); if (I.dr.length > 80) I.dr.shift(); saveDr(I); }
    setTool(I, null);
  }
  function saveDr(I) { if (I.key != null) LS.set("sx:ta:dr:" + I.id + ":" + I.key, I.dr); I.dirty = true; kick(I); }
  function select(I, d) { I.sel = d; I.dirty = true; if (!d) I.delBtn.hidden = true; kick(I); }

  /* ---------- menu de indicadores ---------- */
  function openMenu(I) { renderMenu(I); I.mn.hidden = false; I.tb.querySelector('[data-a="ind"]').classList.add("is-on"); }
  function closeMenu(I) { I.mn.hidden = true; I.tb.querySelector('[data-a="ind"]').classList.remove("is-on"); }
  function renderMenu(I) {
    function row(d) { var on = I.act.indexOf(d.id) >= 0; return '<button type="button" class="sxta-mi' + (on ? " is-on" : "") + '" data-i="' + d.id + '" role="menuitemcheckbox" aria-checked="' + on + '"><i style="background:' + d.col + '"></i><span>' + indName(d) + '</span><b aria-hidden="true"></b></button>'; }
    var list = IND.filter(function (d) { return !(d.vol && !I.o.hasVol); });
    I.mn.innerHTML = '<div class="sxta-mh"><span>' + tx("ind") + '</span><button type="button" data-c="1" aria-label="' + tx("close") + '">×</button></div>' +
      '<p class="sxta-mg">' + tx("ov") + "</p>" + list.filter(function (d) { return d.g === "ov"; }).map(row).join("") +
      '<p class="sxta-mg">' + tx("osc") + "</p>" + list.filter(function (d) { return d.g === "osc"; }).map(row).join("") +
      (I.act.length ? '<button type="button" class="sxta-mx" data-x="1">' + tx("reset") + "</button>" : "");
  }
  function toggleInd(I, k) {
    var d = byId(k); if (!d) return;
    var i = I.act.indexOf(k);
    if (i >= 0) { I.act.splice(i, 1); rmSeries(I, k); }
    else {
      if (d.g === "osc") I.act.filter(function (x) { return byId(x).g === "osc"; }).forEach(function (x) { I.act.splice(I.act.indexOf(x), 1); rmSeries(I, x); });
      I.act.push(k); mkSeries(I, k);
    }
    LS.set("sx:ta:ind:" + I.id, I.act); layout(I); fill(I); legend(I); I.dirty = true; kick(I);
  }
  function line(I, col, extra) {
    var o = { color: col, lineWidth: 1, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false };
    for (var k in extra) o[k] = extra[k];
    return I.chart.addLineSeries(o);
  }
  var NOAUTO = function () { return null; };
  function mkSeries(I, k) {
    var d = byId(k), s = {};
    if (k === "bb") { s.a = line(I, d.col, { lineStyle: 2, autoscaleInfoProvider: NOAUTO }); s.b = line(I, d.col, { autoscaleInfoProvider: NOAUTO }); s.c = line(I, d.col, { autoscaleInfoProvider: NOAUTO }); }
    else if (d.g === "ov") s.a = line(I, d.col, { autoscaleInfoProvider: NOAUTO });
    else {
      var osc = { priceScaleId: "sxosc" };
      if (k === "rsi" || k === "stoch") osc.autoscaleInfoProvider = function () { return { priceRange: { minValue: 0, maxValue: 100 } }; };
      if (k === "macd") { s.h = I.chart.addHistogramSeries({ priceScaleId: "sxosc", priceLineVisible: false, lastValueVisible: false }); }
      s.a = line(I, k === "rsi" ? d.col : "#3b82f6", osc);
      if (k === "macd" || k === "stoch") { var o2 = { priceScaleId: "sxosc" }; if (osc.autoscaleInfoProvider) o2.autoscaleInfoProvider = osc.autoscaleInfoProvider; s.b = line(I, "#f59e0b", o2); }
      var lv = k === "rsi" ? [70, 30] : k === "stoch" ? [80, 20] : [0];
      lv.forEach(function (v) { s.a.createPriceLine({ price: v, color: "rgba(255,255,255,0.2)", lineWidth: 1, lineStyle: 2, axisLabelVisible: false, title: "" }); });
    }
    I.S[k] = s;
  }
  function rmSeries(I, k) { var s = I.S[k]; if (!s) return; ["a", "b", "c", "h"].forEach(function (x) { if (s[x]) try { I.chart.removeSeries(s[x]); } catch (e) {} }); delete I.S[k]; }
  function hasOsc(I) { for (var i = 0; i < I.act.length; i++) if (byId(I.act[i]).g === "osc") return I.act[i]; return null; }
  function layout(I) {
    var on = !!hasOsc(I), c = I.chart;
    try {
      c.priceScale("right").applyOptions({ scaleMargins: { top: I.mainM.top, bottom: on ? (I.o.hasVol ? 0.44 : 0.3) : I.mainM.bottom } });
      if (I.o.hasVol && I.volM) c.priceScale("vol").applyOptions({ scaleMargins: on ? { top: 0.6, bottom: 0.24 } : I.volM });
      if (on) c.priceScale("sxosc").applyOptions({ scaleMargins: { top: I.o.hasVol ? 0.79 : 0.74, bottom: 0.03 }, visible: false });
    } catch (e) {}
  }
  function pts(C, toT, v) { var o = []; for (var i = 0; i < C.length; i++) if (isFinite(v[i])) o.push({ time: toT(C[i].t), value: v[i] }); return o; }
  function fill(I) {
    var C = I.o.candles() || []; if (!C.length) return; var toT = I.o.toT, tf = I.o.tfMs();
    I.vals = {};
    I.act.forEach(function (k) {
      var s = I.S[k]; if (!s) return; var r = calc(k, C, tf); I.vals[k] = r;
      ["a", "b", "c"].forEach(function (x) { if (s[x] && r[x]) s[x].setData(pts(C, toT, r[x])); });
      if (s.h && r.h) { var hd = []; for (var i = 0; i < C.length; i++) if (isFinite(r.h[i])) hd.push({ time: toT(C[i].t), value: r.h[i], color: r.h[i] >= 0 ? "rgba(14,203,129,0.55)" : "rgba(246,70,93,0.55)" }); s.h.setData(hd); }
    });
  }
  function liveFill(I) {
    var C = I.o.candles() || []; if (!C.length) return; var toT = I.o.toT, tf = I.o.tfMs(), i = C.length - 1, t = toT(C[i].t);
    I.vals = I.vals || {};
    I.act.forEach(function (k) {
      var s = I.S[k]; if (!s) return; var r = calc(k, C, tf); I.vals[k] = r;
      ["a", "b", "c"].forEach(function (x) { if (s[x] && r[x] && isFinite(r[x][i])) try { s[x].update({ time: t, value: r[x][i] }); } catch (e) {} });
      if (s.h && r.h && isFinite(r.h[i])) try { s.h.update({ time: t, value: r.h[i], color: r.h[i] >= 0 ? "rgba(14,203,129,0.55)" : "rgba(246,70,93,0.55)" }); } catch (e) {}
    });
  }
  function legend(I) {
    var C = I.o.candles() || [], V = I.vals || {}, i = (I.hov != null && I.hov >= 0 && I.hov < C.length) ? I.hov : C.length - 1, f = I.o.fmt || function (x) { return x.toFixed(2); };
    var ov = I.act.filter(function (k) { return byId(k).g === "ov"; });
    if (!C.length || !ov.length) { I.lg.innerHTML = ""; I.lg.hidden = true; }
    else {
      I.lg.hidden = false;
      I.lg.innerHTML = ov.map(function (k) { var d = byId(k), r = V[k] || {}, v = r.a ? r.a[i] : NaN;
        if (k === "bb") return '<span style="color:' + d.col + '">BB ' + f(r.b ? r.b[i] : NaN) + " · " + f(v) + " · " + f(r.c ? r.c[i] : NaN) + "</span>";
        return '<span style="color:' + d.col + '">' + indName(d) + " " + f(v) + "</span>"; }).join("");
      var lgE = I.o.legend; if (lgE) I.lg.style.top = (lgE.offsetTop + lgE.offsetHeight + 1) + "px";
    }
    I.oscTxt = "";
    var oc = hasOsc(I);
    if (oc && C.length) { var r2 = V[oc] || {}, d2 = byId(oc), n2 = function (x) { return isFinite(x) ? (Math.abs(x) >= 100 || oc !== "macd" ? x.toFixed(2) : x.toPrecision(4)) : "—"; };
      I.oscTxt = indName(d2) + "   " + (oc === "macd" ? n2(r2.a && r2.a[i]) + "  " + n2(r2.b && r2.b[i]) + "  " + n2(r2.h && r2.h[i]) : oc === "stoch" ? "%K " + n2(r2.a && r2.a[i]) + "  %D " + n2(r2.b && r2.b[i]) : n2(r2.a && r2.a[i])); }
  }

  /* ---------- coordenadas ---------- */
  function T(I) { var C = I.o.candles() || [], toT = I.o.toT; if (I._tc !== C || I._tn !== C.length || I._tl !== (C.length ? C[C.length - 1].t : 0)) { I._tc = C; I._tn = C.length; I._tl = C.length ? C[C.length - 1].t : 0; I._t = C.map(function (k) { return toT(k.t); }); } return I._t; }
  function iv(I) { return (I.o.tfMs() || 60e3) / 1000; }
  function lgToTime(I, lg) { var a = T(I), n = a.length; if (!n || lg == null) return null; if (lg <= 0) return a[0] + lg * iv(I); if (lg >= n - 1) return a[n - 1] + (lg - (n - 1)) * iv(I); var i = Math.floor(lg), f = lg - i; return a[i] + f * (a[i + 1] - a[i]); }
  function timeToLg(I, t) { var a = T(I), n = a.length; if (!n) return null; if (t <= a[0]) return (t - a[0]) / iv(I); if (t >= a[n - 1]) return n - 1 + (t - a[n - 1]) / iv(I); var lo = 0, hi = n - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (a[m] <= t) lo = m; else hi = m; } return lo + (t - a[lo]) / ((a[hi] - a[lo]) || 1); }
  function X(I, t) { var lg = timeToLg(I, t); if (lg == null) return null; var x = I.chart.timeScale().logicalToCoordinate(lg); return x == null ? null : x; }
  function Y(I, p) { var y = I.ser.priceToCoordinate(p); return y == null ? null : y; }
  function pos(I, e) { var r = I.cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function toTP(I, x, y, tool) {
    var ts = I.chart.timeScale(), lg = ts.coordinateToLogical(x), p = I.ser.coordinateToPrice(y);
    if (lg == null || p == null) return null;
    if (tool === "trend" || tool === "fib" || tool === "rect" || tool === "meas") {
      var C = I.o.candles() || [], i = Math.round(lg);
      if (i >= 0 && i < C.length) { var k = C[i], best = null, bd = 11;
        [k.h, k.l, k.o, k.c].forEach(function (v) { var yy = Y(I, v); if (yy != null && Math.abs(yy - y) < bd) { bd = Math.abs(yy - y); best = v; } });
        if (best != null) { p = best; lg = i; } }
    }
    return { t: lgToTime(I, lg), p: p };
  }
  function dist(px, py, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0; var x = ax + t * dx, y = ay + t * dy; return Math.sqrt((px - x) * (px - x) + (py - y) * (py - y)); }
  function hit(I, x, y) {
    for (var j = I.dr.length - 1; j >= 0; j--) {
      var d = I.dr[j], ax = X(I, d.a.t), ay = Y(I, d.a.p), bx = d.b ? X(I, d.b.t) : null, by = d.b ? Y(I, d.b.p) : null;
      if (d.k === "hline" && ay != null && Math.abs(y - ay) < 7) return d;
      if (d.k === "vline" && ax != null && Math.abs(x - ax) < 7) return d;
      if (ax == null || ay == null || bx == null || by == null) continue;
      if (d.k === "trend" && dist(x, y, ax, ay, bx, by) < 7) return d;
      var x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), y0 = Math.min(ay, by), y1 = Math.max(ay, by);
      if (d.k === "rect" && x >= x0 - 5 && x <= x1 + 5 && y >= y0 - 5 && y <= y1 + 5) return d;
      if (d.k === "fib" && x >= x0 - 5 && x <= x1 + 5) { for (var q = 0; q < FIB.length; q++) { var yy = Y(I, d.b.p + (d.a.p - d.b.p) * FIB[q][0]); if (yy != null && Math.abs(y - yy) < 7) return d; } }
    }
    return null;
  }

  /* ---------- pintar ---------- */
  function kick(I) { if (I.loop) return; I.loop = true; requestAnimationFrame(function f() { if (!need(I)) { I.loop = false; paint(I, true); return; } frame(I); requestAnimationFrame(f); }); }
  function need(I) { return I.dr.length || I.draft || I.meas || I.tool || hasOsc(I) || I.sel; }
  function frame(I) {
    var ts = I.chart.timeScale(), r = ts.getVisibleLogicalRange(), y0 = I.ser.priceToCoordinate(I._refP || 0);
    var sig = [I.o.box.clientWidth, I.o.box.clientHeight, r ? r.from.toFixed(3) : "", r ? r.to.toFixed(3) : "", y0 == null ? "" : y0.toFixed(2), I.oscTxt].join("|");
    if (sig !== I.sig || I.dirty) { I.sig = sig; I.dirty = false; paint(I); }
  }
  function paint(I, clearOnly) {
    var cv = I.cv, box = I.o.box, w = box.clientWidth, h = box.clientHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + "px"; cv.style.height = h + "px"; }
    var g = I.ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    if (clearOnly && !need(I)) { I.delBtn.hidden = true; return; }
    var C = I.o.candles() || []; if (C.length) I._refP = C[C.length - 1].c;
    var ts = I.chart.timeScale(), pw = ts.width(), ph = h - ts.height();
    g.save(); g.beginPath(); g.rect(0, 0, pw, ph); g.clip();
    g.font = "11px 'IBM Plex Sans', system-ui, sans-serif"; g.textBaseline = "middle";
    var oc = hasOsc(I);
    if (oc) { var top = ph * (I.o.hasVol ? 0.79 : 0.74) - 6; g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, top + 0.5); g.lineTo(pw, top + 0.5); g.stroke();
      if (I.oscTxt) { g.fillStyle = "rgba(183,189,200,0.9)"; g.fillText(I.oscTxt, (box.classList.contains("sxta-palon") ? 50 : 12), top + 11); } }
    I.dr.forEach(function (d) { drawOne(I, g, d, pw, ph, d === I.sel); });
    if (I.draft) drawOne(I, g, I.draft, pw, ph, true);
    if (I.meas) drawMeas(I, g, I.meas, pw, ph);
    g.restore();
    placeDel(I, pw, ph);
  }
  function tag(g, txt, x, y, bg) { var w = g.measureText(txt).width + 10; g.fillStyle = bg; g.fillRect(x, y - 9, w, 18); g.fillStyle = "#fff"; g.fillText(txt, x + 5, y); return w; }
  function drawOne(I, g, d, pw, ph, sel) {
    var f = I.o.fmt || function (x) { return x.toFixed(2); }, col = COL[d.k] || "#4da3ff";
    var ax = X(I, d.a.t), ay = Y(I, d.a.p), bx = d.b ? X(I, d.b.t) : null, by = d.b ? Y(I, d.b.p) : null;
    g.lineWidth = sel ? 2 : 1.4; g.strokeStyle = col; g.setLineDash([]);
    if (d.k === "hline") { if (ay == null) return; g.beginPath(); g.moveTo(0, ay); g.lineTo(pw, ay); g.stroke(); var tw = g.measureText(f(d.a.p)).width + 10; tag(g, f(d.a.p), pw - tw - 4, ay, "rgba(240,185,11,0.9)"); if (sel) dot(g, Math.min(pw - 20, Math.max(20, pw / 2)), ay, col); return; }
    if (d.k === "vline") { if (ax == null) return; g.beginPath(); g.moveTo(ax, 0); g.lineTo(ax, ph); g.stroke(); if (sel) dot(g, ax, ph / 2, col); return; }
    if (ax == null || ay == null || bx == null || by == null) return;
    if (d.k === "trend") { g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); if (sel) { dot(g, ax, ay, col); dot(g, bx, by, col); } return; }
    if (d.k === "rect") { g.fillStyle = "rgba(77,163,255,0.12)"; g.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay)); g.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay)); if (sel) { dot(g, ax, ay, col); dot(g, bx, by, col); } return; }
    if (d.k === "fib") {
      var x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), prev = null;
      FIB.forEach(function (lv, q) { var p = d.b.p + (d.a.p - d.b.p) * lv[0], y = Y(I, p); if (y == null) return;
        if (prev != null) { g.fillStyle = hexA(lv[1], 0.07); g.fillRect(x0, Math.min(prev, y), x1 - x0, Math.abs(y - prev)); }
        g.strokeStyle = lv[1]; g.lineWidth = sel ? 1.6 : 1; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
        g.fillStyle = lv[1]; g.fillText(lv[0] + " (" + f(p) + ")", x0 + 4, y - 7); prev = y; });
      g.setLineDash([4, 4]); g.strokeStyle = "rgba(154,164,178,0.6)"; g.lineWidth = 1; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.setLineDash([]);
      if (sel) { dot(g, ax, ay, "#9aa4b2"); dot(g, bx, by, "#9aa4b2"); }
      return;
    }
    if (d.k === "meas") drawMeas(I, g, d, pw, ph);
  }
  function drawMeas(I, g, d, pw, ph) {
    var f = I.o.fmt || function (x) { return x.toFixed(2); };
    var ax = X(I, d.a.t), ay = Y(I, d.a.p), bx = X(I, d.b.t), by = Y(I, d.b.p); if (ax == null || ay == null || bx == null || by == null) return;
    var up = d.b.p >= d.a.p, c = up ? "14,203,129" : "246,70,93";
    g.fillStyle = "rgba(" + c + ",0.14)"; g.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
    g.strokeStyle = "rgba(" + c + ",0.9)"; g.lineWidth = 1; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
    var dp = d.b.p - d.a.p, pc = d.a.p ? dp / d.a.p * 100 : 0, nb = Math.round((timeToLg(I, d.b.t) || 0) - (timeToLg(I, d.a.t) || 0));
    var t1 = (dp >= 0 ? "+" : "−") + f(Math.abs(dp)) + "  (" + (pc >= 0 ? "+" : "−") + Math.abs(pc).toFixed(2) + "%)", t2 = Math.abs(nb) + " " + tx("bars");
    var w = Math.max(g.measureText(t1).width, g.measureText(t2).width) + 16, x = Math.min(Math.max(4, bx + 8), pw - w - 4), y = Math.min(Math.max(4, by + (up ? -44 : 8)), ph - 40);
    g.fillStyle = "rgba(" + c + ",0.92)"; g.fillRect(x, y, w, 36); g.fillStyle = "#fff"; g.fillText(t1, x + 8, y + 11); g.fillText(t2, x + 8, y + 26);
  }
  function dot(g, x, y, col) { g.fillStyle = "#0b0e11"; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); }
  function hexA(h, a) { var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function placeDel(I, pw, ph) {
    var d = I.sel, b = I.delBtn; if (!d || I.dr.indexOf(d) < 0) { b.hidden = true; return; }
    var x = d.k === "hline" ? pw / 2 : X(I, (d.b && d.b.t) || d.a.t), y = d.k === "vline" ? ph / 2 : Y(I, (d.b && d.b.p != null) ? d.b.p : d.a.p);
    if (x == null || y == null || x < 0 || x > pw || y < 0 || y > ph) { b.hidden = true; return; }
    b.hidden = false; var bw = b.offsetWidth || 80;
    b.style.left = Math.max(4, Math.min(pw - bw - 4, x + 10)) + "px"; b.style.top = Math.max(4, Math.min(ph - 34, y - 38)) + "px";
  }

  /* ---------- enganches desde los graficos ---------- */
  function data(id) {
    var I = INST[id]; if (!I) return;
    var k = I.o.key ? I.o.key() : "x";
    if (k !== I.key) { I.key = k; I.dr = LS.get("sx:ta:dr:" + id + ":" + k) || []; I.sel = null; I.draft = null; I.meas = null; }
    fill(I); legend(I); I.dirty = true; kick(I);
  }
  function live(id) { var I = INST[id]; if (!I) return; if (I.act.length) { liveFill(I); if (I.hov == null) legend(I); } I.dirty = true; if (need(I)) kick(I); }

  window.SXTA = { attach: attach, data: data, live: live, _inst: INST };
})();
