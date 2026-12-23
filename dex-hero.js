/* Portada del DEX (opcion 23 mejorada): foco de luz sobre la terminal de perpetuos de BTC-USDC con datos reales
   (velas de 15 min, libro de ordenes, mark, funding, volumen e interes abierto) por WebSocket, con consulta de respaldo.
   Casi sin animacion: los datos se refrescan una vez por segundo y el grafico se dibuja a la resolucion nativa.
   fit() reduce --k y ajusta la terminal para que toda la portada quepa en la pantalla, sin scroll, en cualquier tamano. */
/* Aviso de cookies del DEX: el mismo de sectoraorg.com (en blanco). La eleccion se guarda en localStorage
   ('sectora:consent'), compartida con todo el sitio: si ya se eligio en la pagina principal no se vuelve a preguntar.
   "Accept all" avisa a analytics.js con el evento 'sectora:consent'. No tapa los botones de la portada: si no cabe
   debajo de ellos, espera a que salgan de la vista. */
(function () {
  var el = document.getElementById("sxCk"); if (!el) return;
  try { if (window.self !== window.top) return; } catch (e) { return; } // dentro de la miniatura de la portada no se pregunta
  var CLAVE = "sectora:consent", si = document.getElementById("sxCkYes"), no = document.getElementById("sxCkNo");
  function leer() { try { return JSON.parse(localStorage.getItem(CLAVE) || "null"); } catch (e) { return null; } }
  function anunciar(estado) { window.SECTORA_CONSENT = estado; try { dispatchEvent(new CustomEvent("sectora:consent", { detail: { analytics: estado === "all" } })); } catch (e) {} }
  function cerrar(estado) {
    try { localStorage.setItem(CLAVE, JSON.stringify({ estado: estado, ts: Date.now(), v: 1 })); } catch (e) {}
    anunciar(estado); el.classList.remove("on"); setTimeout(function () { el.hidden = true; }, 700);
  }
  function abrir() { el.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("on"); }); }); }
  function tapa() {
    var cta = document.querySelector("#sxHero .sxh-cta"); if (!cta || !document.documentElement.classList.contains("sxh-on")) return false;
    var c = cta.getBoundingClientRect(), k = el.getBoundingClientRect(); if (!c.height) return false;
    return k.top < c.bottom + 8 && k.bottom > c.top && k.left < c.right && k.right > c.left;
  }
  function cuandoDespejado(fn) {
    el.hidden = false; el.style.visibility = "hidden";
    var choca = tapa(); el.style.visibility = ""; el.hidden = true;
    var cta = document.querySelector("#sxHero .sxh-cta");
    if (!choca || !cta || !("IntersectionObserver" in window)) { fn(); return; }
    var ob = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) return; ob.disconnect(); fn(); });
    ob.observe(cta);
    // al entrar al DEX la portada se va: el aviso sale entonces
    var mo = new MutationObserver(function () { if (!document.documentElement.classList.contains("sxh-on")) { mo.disconnect(); ob.disconnect(); fn(); } });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  }
  var g = leer();
  if (g && g.estado) { window.SECTORA_CONSENT = g.estado; }
  else {
    var listo = false, una = function () { if (!listo) { listo = true; abrir(); } };
    setTimeout(function () { cuandoDespejado(una); }, 1200);
  }
  si.addEventListener("click", function () { cerrar("all"); });
  no.addEventListener("click", function () { cerrar("essential"); });
  window.SECTORA_openCookiePrefs = abrir;
})();

(function () {
  var root = document.getElementById("sxHero"), html = document.documentElement;
  if (!root) return;
  var KEY = "sx:hero", ws = null, alive = true, timers = [];

  function enter(tab) {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    try { if (window.SX_DEX_INTRO) window.SX_DEX_INTRO(); } catch (e) {} // animacion de entrada al DEX (debajo de la portada que se desvanece)
    alive = false; root.classList.add("is-out"); timers.forEach(clearInterval); try { ws && ws.close(); } catch (e) {}
    setTimeout(liveStop, 480);
    (FILMS || []).forEach(function (f) { try { f.para(false); } catch (e) {} }); root.querySelectorAll("video").forEach(function (v) { try { v.pause(); v.muted = true; } catch (e) {} });
    setTimeout(function () { html.classList.remove("sxh-on"); root.setAttribute("aria-hidden", "true"); }, 460);
    if (tab) { var b = document.querySelector('#dexTabs [data-tab="' + tab + '"]'); if (b) setTimeout(function () { b.click(); }, 80); }
  }
  root.addEventListener("click", function (e) { var t = e.target.closest("[data-sxh]"); if (!t) return; e.preventDefault(); var v = t.getAttribute("data-sxh"); enter(v === "perps" || v === "markets" ? v : v === "sect" ? "trade" : null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && html.classList.contains("sxh-on")) enter(null); });
  if (!html.classList.contains("sxh-on")) return;

  function $(s) { return root.querySelector(s); }
  var main = $(".sxh-main"), nav = $(".sxh-nav"), tx = $(".sxh-tx"), co = $(".sxh-co"), term = $(".sxh-term"), win = $(".sxh-win");
  var cv = $(".sxh-cv"), g = cv.getContext("2d"), bkb = $(".sxh-bkb"), bkh = $(".sxh-bkh"), sp = $('[data-k="spark"]');
  var still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function MOB() { return innerWidth < 700; }
  var UP = "#0ecb81", DN = "#f6465d";

  /* ---- formatos (como en el DEX) ---- */
  function fp(p) { return p >= 1000 ? p.toLocaleString("en-US", { maximumFractionDigits: 0 }) : p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function big(v) { return v >= 1e9 ? (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? (v / 1e6).toFixed(2) + "M" : v.toLocaleString("en-US", { maximumFractionDigits: 0 }); }
  function pc(v) { return (v >= 0 ? "+" : "") + v.toFixed(2) + "%"; }
  function put(k, v, cls) { root.querySelectorAll('[data-k="' + k + '"]').forEach(function (el) { el.textContent = v; if (cls !== undefined) el.className = cls; }); }

  /* ---- neon: una linea de luz azul que recorre el borde de cada boton gris (contorno a la medida del boton) ---- */
  function neon() {
    var SV = "http://www.w3.org/2000/svg";
    root.querySelectorAll(".sxh-neon").forEach(function (b, i) {
      var w = b.offsetWidth, h = b.offsetHeight; if (!w || !h) return;
      var s = b.querySelector(".sxh-nv");
      if (!s) { s = document.createElementNS(SV, "svg"); s.setAttribute("class", "sxh-nv"); s.setAttribute("aria-hidden", "true");
        var p = document.createElementNS(SV, "path"); p.setAttribute("pathLength", "100"); s.appendChild(p);
        s.style.setProperty("--d", (-i * .73).toFixed(2) + "s"); b.appendChild(s); }
      // contorno a la medida del boton: recto o redondeado segun su borde
      var rr = parseFloat(getComputedStyle(b).borderTopLeftRadius) || 0, r = Math.min(rr, (h - 1) / 2), x0 = .5, y0 = .5, x1 = w - .5, y1 = h - .5, d;
      if (r < .5) d = "M" + x0 + "," + y0 + "H" + x1 + "V" + y1 + "H" + x0 + "Z";
      else d = "M" + (x0 + r) + "," + y0 + "H" + (x1 - r) + "A" + r + "," + r + " 0 0 1 " + x1 + "," + (y0 + r) + "V" + (y1 - r) + "A" + r + "," + r + " 0 0 1 " + (x1 - r) + "," + y1 + "H" + (x0 + r) + "A" + r + "," + r + " 0 0 1 " + x0 + "," + (y1 - r) + "V" + (y0 + r) + "A" + r + "," + r + " 0 0 1 " + (x0 + r) + "," + y0 + "Z";
      var cs = getComputedStyle(b); s.style.left = -parseFloat(cs.borderLeftWidth || 0) + "px"; s.style.top = -parseFloat(cs.borderTopWidth || 0) + "px";
      s.setAttribute("viewBox", "0 0 " + w + " " + h); s.style.width = w + "px"; s.style.height = h + "px";
      s.querySelectorAll("path").forEach(function (p) { p.setAttribute("d", d); });
    });
  }

  /* ---- nitidez del menu: altura par y margenes enteros; la etiqueta DEX cae en un pixel exacto de la pantalla ---- */
  var lgEm = $(".sxh-lg em");
  function sharp() {
    nav.style.height = ""; nav.style.height = Math.floor(nav.getBoundingClientRect().height / 2) * 2 + "px";
    if (!lgEm) return; var d = window.devicePixelRatio || 1;
    lgEm.style.marginLeft = ""; lgEm.style.width = ""; lgEm.style.width = Math.ceil(lgEm.getBoundingClientRect().width) + "px";
    var l = lgEm.getBoundingClientRect().left; lgEm.style.marginLeft = (Math.ceil(l * d) / d - l).toFixed(3) + "px";
  }

  /* ---- que todo quepa en la pantalla ---- */
  function setK(k) { root.style.setProperty("--k", k.toFixed(2)); }
  function fit() {
    var mob = MOB(), minT = mob ? 140 : 200, ok = false, H = root.clientHeight;
    root.style.setProperty("--px", Math.round(Math.min(44, Math.max(16, innerWidth * .03))) + "px"); nav.style.height = "";
    root.classList.remove("nt");
    for (var pass = 0; pass < 2 && !ok; pass++) {
      var k = 1; setK(k);
      for (var i = 0; i < 12; i++) {
        var cs = getComputedStyle(main), mw = main.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        var t = pass ? 24 : minT + parseFloat(getComputedStyle(term).marginTop);
        if (nav.offsetHeight + tx.offsetHeight + co.offsetHeight + t <= H && tx.offsetWidth <= mw + 1) { ok = true; break; }
        k = Math.max(.6, k - .04); setK(k);
      }
      if (!ok && !pass) root.classList.add("nt");
    }
    sharp(); neon(); cellsFit();
    if (!root.classList.contains("nt")) {
      var th = term.clientHeight, tr = term.getBoundingClientRect();
      win.style.height = Math.max(mob ? 330 : 470, th + 30) + "px";
      root.classList.toggle("nofl", th < 230 || innerWidth < 900);
      root.style.setProperty("--gy", Math.round(tr.top - 150) + "px");
      book(); chart(); spark();
    }
  }

  /* ---- datos ---- */
  var C = [], X = null, L = null, last = 0, pend = {}, lastBk = 0, lastCtx = 0, lastCd = 0;
  var API = "https://api.hyperliquid.xyz/info";
  function post(b) { return fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function candles() {
    var now = Date.now();
    return post({ type: "candleSnapshot", req: { coin: "BTC", interval: "15m", startTime: now - 220 * 9e5, endTime: now } }).then(function (a) {
      if (!alive || !Array.isArray(a) || !a.length) return;
      C = a.map(function (k) { return { t: k.t, o: +k.o, h: +k.h, l: +k.l, c: +k.c, v: +k.v }; }); lastCd = now; stats(); chart(); spark();
    }).catch(function () {});
  }
  function snapBook() { return post({ type: "l2Book", coin: "BTC" }).then(function (b) { if (alive && b && b.levels) { L = b.levels; lastBk = Date.now(); book(); } }).catch(function () {}); }
  function snapCtx() {
    return post({ type: "metaAndAssetCtxs" }).then(function (r) {
      if (!alive || !r || !r[0]) return; var u = r[0].universe || [], i = -1;
      for (var j = 0; j < u.length; j++) if (u[j].name === "BTC") { i = j; break; }
      if (i >= 0 && r[1] && r[1][i]) { X = r[1][i]; lastCtx = Date.now(); stats(); }
    }).catch(function () {});
  }
  function stream() {
    try { ws = new WebSocket("wss://api.hyperliquid.xyz/ws"); } catch (e) { ws = null; }
    if (!ws) return;
    ws.onopen = function () {
      ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "l2Book", coin: "BTC" } }));
      ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "activeAssetCtx", coin: "BTC" } }));
      ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "candle", coin: "BTC", interval: "15m" } }));
    };
    ws.onmessage = function (e) {
      var m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.channel === "l2Book" && m.data && m.data.levels) { pend.bk = m.data.levels; lastBk = Date.now(); }
      else if (m.channel === "activeAssetCtx" && m.data && m.data.ctx) { pend.ctx = m.data.ctx; lastCtx = Date.now(); }
      else if (m.channel === "candle" && m.data && m.data.t) { pend.cd = m.data; lastCd = Date.now(); }
    };
    ws.onclose = function () { ws = null; };
  }
  // una vez por segundo (cada 3 s con movimiento reducido): se aplica lo ultimo que llego
  function tick() {
    if (!alive || document.hidden) return;
    if (pend.bk) { L = pend.bk; pend.bk = null; book(); }
    if (pend.ctx) { X = pend.ctx; pend.ctx = null; stats(); }
    if (pend.cd && C.length) {
      var d = pend.cd, k = { t: d.t, o: +d.o, h: +d.h, l: +d.l, c: +d.c, v: +d.v }; pend.cd = null;
      if (C[C.length - 1].t === k.t) C[C.length - 1] = k; else if (k.t > C[C.length - 1].t) { C.push(k); if (C.length > 400) C.shift(); }
      stats(); chart(); spark();
    }
    countdown(); clock();
    var n = Date.now(), s = Math.floor((36e5 - n % 36e5) / 1000);
    put("cd", ("0" + Math.floor(s / 3600)).slice(-2) + ":" + ("0" + Math.floor(s / 60) % 60).slice(-2) + ":" + ("0" + s % 60).slice(-2));
  }
  // respaldo si el WebSocket no llega
  function backup() {
    if (!alive || document.hidden) return; var n = Date.now();
    if (n - lastBk > 6000) snapBook();
    if (n - lastCtx > 30000) snapCtx();
    if (n - lastCd > 60000) candles();
  }

  /* ---- cabecera del par y tarjetas ---- */
  function stats() {
    if (!C.length) return;
    var px = C[C.length - 1].c, day = C.slice(-96), hi = -Infinity, lo = Infinity;
    day.forEach(function (k) { hi = Math.max(hi, k.h); lo = Math.min(lo, k.l); });
    var prev = X && +X.prevDayPx ? +X.prevDayPx : day[0].o, ch = (px / prev - 1) * 100, cls = ch >= 0 ? "up" : "dn";
    put("px", fp(px), px >= (last || px) ? "up" : "dn"); last = px; put("px3", fp(px));
    put("chg2", (px >= prev ? "+" : "-") + fp(Math.abs(px - prev)) + " " + pc(ch), cls); put("chg", pc(ch), cls);
    put("hi", fp(hi)); put("lo", fp(lo));
    var lc = C[C.length - 1], oc = lc.c >= lc.o ? "up" : "dn", o = $('[data-k="ohlc"]');
    if (o) o.innerHTML = "BTC-USDC · 15m &nbsp;O <b class=" + oc + ">" + fp(lc.o) + "</b>H <b class=" + oc + ">" + fp(lc.h) + "</b>L <b class=" + oc + ">" + fp(lc.l) + "</b>C <b class=" + oc + ">" + fp(lc.c) + "</b>";
    if (X) {
      var mk = +X.markPx || px, f = +X.funding * 100;
      put("mark", fp(mk)); put("mark2", fp(mk));
      put("fund", f.toFixed(4) + "%", f >= 0 ? "up" : "dn"); put("fund2", f.toFixed(4) + "%", f >= 0 ? "up" : "dn");
      put("vol", big(+X.dayNtlVlm)); put("oi", "$" + big(+X.openInterest * mk)); put("oi2", big(+X.openInterest * mk));
    } else { put("mark", fp(px)); }
  }

  /* ---- libro de ordenes ---- */
  function book() {
    if (!L || !L[0] || !L[1] || root.classList.contains("nt")) return;
    var mob = MOB(), H = win.clientHeight, bids = L[0], asks = L[1], h = "";
    function cum(a, n) { var s = 0; return a.slice(0, n).map(function (q) { s += +q.sz; return { px: +q.px, sz: +q.sz, t: s }; }); }
    if (mob) {
      var n = Math.max(3, Math.min(20, Math.floor((H - 94 - 170 - 36 - 28) / 20)));
      var b = cum(bids, n), a = cum(asks, n), mx = Math.max(b.length ? b[b.length - 1].t : 0, a.length ? a[a.length - 1].t : 0) || 1;
      bkh.className = "sxh-bkh m"; bkh.innerHTML = "<span>Size</span><span>Bid</span><span>Ask</span><span>Size</span>";
      for (var i = 0; i < n; i++) { var x = b[i], y = a[i]; if (!x || !y) break;
        h += '<div class="sxh-r m"><i class="bi" style="width:' + (x.t / mx * 50).toFixed(1) + '%"></i><i class="ai" style="width:' + (y.t / mx * 50).toFixed(1) + '%"></i><span>' + x.sz.toFixed(4) + "</span><span>" + fp(x.px) + "</span><span>" + fp(y.px) + "</span><span>" + y.sz.toFixed(4) + "</span></div>"; }
    } else {
      var m = Math.max(4, Math.min(20, Math.floor((H - 102 - 36 - 28 - 36) / 2 / 20)));
      var A = cum(asks, m), B = cum(bids, m), mx2 = Math.max(A.length ? A[A.length - 1].t : 0, B.length ? B[B.length - 1].t : 0) || 1;
      bkh.className = "sxh-bkh"; bkh.innerHTML = "<span>Price (USDC)</span><span>Size (BTC)</span><span>Total (BTC)</span>";
      function row(q, c) { return '<div class="sxh-r ' + c + '"><i style="width:' + (q.t / mx2 * 100).toFixed(1) + '%"></i><span>' + fp(q.px) + "</span><span>" + q.sz.toFixed(5) + "</span><span>" + q.t.toFixed(5) + "</span></div>"; }
      for (var j = A.length - 1; j >= 0; j--) h += row(A[j], "a");
      var px = C.length ? C[C.length - 1].c : (+bids[0].px + +asks[0].px) / 2, mk = X && +X.markPx ? +X.markPx : px, dir = C.length > 1 && px < C[C.length - 2].c ? "dn" : "up";
      h += '<div class="sxh-md"><span class="' + dir + '">' + fp(px) + " " + (dir === "up" ? "↑" : "↓") + "</span><small>Mark " + fp(mk) + "</small></div>";
      B.forEach(function (q) { h += row(q, "b"); });
    }
    bkb.innerHTML = h;
  }

  /* ---- grafico de velas (canvas a resolucion nativa: lineas de 1 px nitidas) ---- */
  var dpr = 1;
  function canvasFit(c, w, h) { dpr = Math.min(window.devicePixelRatio || 1, 3); var W = Math.round(w * dpr), Hh = Math.round(h * dpr); if (c.width !== W || c.height !== Hh) { c.width = W; c.height = Hh; } return c.getContext("2d"); }
  function ma(n, i) { if (i < n - 1) return null; var s = 0; for (var j = i - n + 1; j <= i; j++) s += C[j].c; return s / n; }
  function chart() {
    var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h || !C.length || root.classList.contains("nt")) return;
    canvasFit(cv, w, h); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    var mob = MOB(), ax = mob ? 48 : 60, bw = mob ? 6 : 7, pw = w - ax, foot = 18, vh = Math.round((h - foot) * .16), ph = h - foot - vh - 8, top = 10;
    var n = Math.min(C.length, Math.floor(pw / bw)), s0 = C.length - n, vis = C.slice(s0), mx = -Infinity, mn = Infinity, vmx = 0;
    vis.forEach(function (k) { mx = Math.max(mx, k.h); mn = Math.min(mn, k.l); vmx = Math.max(vmx, k.v); });
    var pad = (mx - mn) * .08 || 1; mx += pad; mn -= pad;
    function Y(p) { return top + (mx - p) / (mx - mn) * ph; }
    function px(v) { return Math.round(v * dpr) / dpr; }
    var hl = 1 / dpr;
    // cuadricula y precios del eje
    g.font = '400 10.5px "SxH Plex", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "left";
    var step = (mx - mn) / 5, lyy = Y(C[C.length - 1].c);
    for (var i = 1; i < 5; i++) { var p = mn + step * i, y = px(Y(p)); g.fillStyle = "#101318"; g.fillRect(0, y, pw, hl); if (Math.abs(y - lyy) > 15) { g.fillStyle = "#5e6673"; g.fillText(fp(p), pw + 8, y); } }
    var ts = Math.max(1, Math.ceil(110 / bw)); g.textAlign = "center";
    for (var j = 0; j < n; j++) { var k = vis[j], d = new Date(k.t); if ((s0 + j) % ts) continue; var x0 = px(j * bw + bw / 2); g.fillStyle = "#0d1014"; g.fillRect(x0, top, hl, ph + vh); g.fillStyle = "#5e6673"; g.fillText(("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2), x0, h - foot / 2); }
    // volumen
    vis.forEach(function (k, q) { var x = px(q * bw + 1), vv = Math.max(hl, k.v / (vmx || 1) * vh); g.fillStyle = k.c >= k.o ? "rgba(14,203,129,.28)" : "rgba(246,70,93,.28)"; g.fillRect(x, px(h - foot - vv), px(bw - 2) || hl, px(vv)); });
    // velas
    vis.forEach(function (k, q) {
      var col = k.c >= k.o ? UP : DN, cx = px(q * bw + bw / 2), bwid = Math.max(hl, px(bw - 2)), y1 = px(Y(Math.max(k.o, k.c))), y2 = px(Y(Math.min(k.o, k.c)));
      g.fillStyle = col; g.fillRect(cx, px(Y(k.h)), hl * Math.max(1, Math.round(dpr * .75)), Math.max(hl, px(Y(k.l)) - px(Y(k.h))));
      g.fillRect(px(cx - bwid / 2 + hl / 2), y1, bwid, Math.max(hl, y2 - y1));
    });
    // medias moviles (7 y 25)
    [[7, "rgba(240,185,11,.85)"], [25, "rgba(200,107,255,.8)"]].forEach(function (m) {
      g.beginPath(); var on = false;
      for (var q = 0; q < n; q++) { var v = ma(m[0], s0 + q); if (v == null) continue; var x = q * bw + bw / 2, y = Y(v); if (on) g.lineTo(x, y); else { g.moveTo(x, y); on = true; } }
      g.strokeStyle = m[1]; g.lineWidth = 1; g.stroke();
    });
    // ultimo precio
    var lc = C[C.length - 1], ly = px(Y(lc.c)), lcol = lc.c >= lc.o ? UP : DN;
    g.setLineDash([3, 3]); g.strokeStyle = lcol; g.globalAlpha = .7; g.lineWidth = hl; g.beginPath(); g.moveTo(0, ly + hl / 2); g.lineTo(pw, ly + hl / 2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.fillStyle = lcol; g.fillRect(pw + 2, ly - 9, ax - 4, 18); g.fillStyle = "#fff"; g.textAlign = "left"; g.font = '500 10.5px "SxH Plex", system-ui, sans-serif'; g.fillText(fp(lc.c), pw + 7, ly);
  }
  function spark() {
    if (!sp || !C.length || root.classList.contains("nofl") || root.classList.contains("nt")) return;
    var w = 96, h = 34, s = canvasFit(sp, w, h), a = C.slice(-48), mx = -Infinity, mn = Infinity;
    a.forEach(function (k) { mx = Math.max(mx, k.c); mn = Math.min(mn, k.c); });
    var col = a[a.length - 1].c >= a[0].c ? "14,203,129" : "246,70,93";
    s.setTransform(dpr, 0, 0, dpr, 0, 0); s.clearRect(0, 0, w, h); s.beginPath();
    a.forEach(function (k, i) { var x = i / (a.length - 1) * w, y = 3 + (mx - k.c) / ((mx - mn) || 1) * (h - 6); if (i) s.lineTo(x, y); else s.moveTo(x, y); });
    s.strokeStyle = "rgb(" + col + ")"; s.lineWidth = 1.5; s.lineJoin = "round"; s.stroke();
    s.lineTo(w, h); s.lineTo(0, h); s.closePath(); var gr = s.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(" + col + ",.28)"); gr.addColorStop(1, "rgba(" + col + ",0)"); s.fillStyle = gr; s.fill();
  }

  /* ---- secciones: cuenta atras a la primera recompra y mercados en vivo ---- */
  var cdEl = $("[data-cd]"), cdT = cdEl ? Date.parse(cdEl.getAttribute("data-cd")) : 0;
  function countdown() {
    if (!cdEl || !cdT) return; var r = Math.max(0, Math.floor((cdT - Date.now()) / 1000));
    var v = { d: Math.floor(r / 86400), h: Math.floor(r / 3600) % 24, m: Math.floor(r / 60) % 60, s: r % 60 };
    cdEl.querySelectorAll("[data-u]").forEach(function (b) { var u = b.getAttribute("data-u"); b.textContent = u === "d" ? String(v.d) : ("0" + v[u]).slice(-2); });
  }
  function markets() {
    post({ type: "meta" }).then(function (r) {
      if (!alive || !r || !r.universe) return; var u = r.universe, n = 0, lev = 0;
      u.forEach(function (x) { if (!x.isDelisted) n++; if (x.name === "BTC") lev = +x.maxLeverage || 0; });
      if (n) { put("nmk", String(n)); put("nmk2", String(n)); }
      if (lev) { put("mxl", String(lev)); put("mxl2", String(lev)); }
    }).catch(function () {});
  }

  /* ---- rejilla viva de sectoraorg.com: celdas de 54 px que se encienden en azul ----
     El mismo motivo que la portada de la pagina principal (recorridos, destellos y un barrido diagonal),
     algo mas tenue para no competir con la terminal. Solo se mueve mientras la portada esta a la vista. */
  var cel = $(".sxh-cells"), cg = cel && cel.getContext("2d"), CELL = 54, C2 = 0, R2 = 0, heat = null, tint = null, CW = 0, CH = 0, cdpr = 1, walkers = [], lastC = 0, nextPop = 0, sweepAt = 0, t0c = 0;
  function crnd(c, r) { var x = Math.sin(c * 127.1 + r * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cellsFit() {
    if (!cg) return; var inn = $(".sxh-in"); CW = inn.clientWidth; CH = inn.clientHeight; if (CW < 1 || CH < 1) return;
    cdpr = Math.min(window.devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 2); cel.width = Math.round(CW * cdpr); cel.height = Math.round(CH * cdpr);
    C2 = Math.ceil(CW / CELL); R2 = Math.ceil(CH / CELL); heat = new Float32Array(C2 * R2); tint = [];
    for (var i = 0; i < C2 * R2; i++) { var g = crnd(i % C2, (i / C2) | 0); tint[i] = "rgba(" + ((12 + 62 * g) | 0) + "," + ((74 + 96 * g) | 0) + "," + ((198 + 57 * g) | 0) + ","; }
    walkers = []; for (var k = 0; k < (CW < 700 ? 3 : 6); k++) walkers.push({ c: (Math.random() * C2) | 0, r: (Math.random() * R2) | 0, dc: Math.random() < .5 ? 1 : -1, dr: 0, next: 0 });
    t0c = performance.now(); sweepAt = t0c + 2600; cellsDraw();
  }
  function cellsStep(t) {
    var e = t - t0c;
    if (e < 1150) { var p = e / 1150, fr = p * (C2 + R2 + 6); for (var r = 0; r < R2; r++) for (var k = -2; k <= 2; k++) { var c = Math.round(fr - r) + k; if (c >= 0 && c < C2) { var v = (1 - Math.abs(k) / 2.7) * (1 - p * .3), i = r * C2 + c; if (heat[i] < v) heat[i] = v; } } }
    walkers.forEach(function (w) {
      if (t < w.next) return; w.next = t + 105 + Math.random() * 130;
      if (Math.random() < .3) { if (w.dc) { w.dr = Math.random() < .5 ? 1 : -1; w.dc = 0; } else { w.dc = Math.random() < .5 ? 1 : -1; w.dr = 0; } }
      w.c += w.dc; w.r += w.dr; if (w.c < 0) { w.c = 0; w.dc = 1; } if (w.c >= C2) { w.c = C2 - 1; w.dc = -1; } if (w.r < 0) { w.r = 0; w.dr = 1; } if (w.r >= R2) { w.r = R2 - 1; w.dr = -1; }
      heat[w.r * C2 + w.c] = .5;
    });
    if (t >= nextPop) { nextPop = t + 120 + Math.random() * 140; for (var n = 0; n < 2; n++) { var j = ((Math.random() * C2) | 0) + ((Math.random() * R2) | 0) * C2, vv = .5 + Math.random() * .4; if (heat[j] < vv) heat[j] = vv; } }
    var ph = t - sweepAt;
    if (ph >= 0) { if (ph > 1900) sweepAt = t + 6500; else { var f2 = ph / 1900 * (C2 + R2); for (var r2 = 0; r2 < R2; r2++) for (var k2 = -1; k2 <= 1; k2++) { var c2 = Math.round(f2 - r2) + k2; if (c2 >= 0 && c2 < C2) { var v2 = .34 * (1 - Math.abs(k2) / 1.6), i2 = r2 * C2 + c2; if (heat[i2] < v2) heat[i2] = v2; } } } }
  }
  function cellsDraw() {
    if (!heat) return; cg.setTransform(1, 0, 0, 1, 0, 0); cg.clearRect(0, 0, cel.width, cel.height);
    for (var i = 0; i < heat.length; i++) {
      var hh = heat[i]; if (hh < .01) continue; var c = i % C2, r = (i / C2) | 0;
      var x = Math.round(c * CELL * cdpr), y = Math.round(r * CELL * cdpr), x2 = Math.round((c + 1) * CELL * cdpr), y2 = Math.round((r + 1) * CELL * cdpr);
      cg.fillStyle = tint[i] + (hh * .5).toFixed(3) + ")"; cg.fillRect(x, y, x2 - x, y2 - y);
    }
    cg.fillStyle = "rgba(255,255,255,.034)";
    for (var cc = 0; cc <= C2; cc++) cg.fillRect(Math.round(cc * CELL * cdpr), 0, 1, cel.height);
    for (var rr = 0; rr <= R2; rr++) cg.fillRect(0, Math.round(rr * CELL * cdpr), cel.width, 1);
  }
  function cellsLoop(t) {
    if (!alive) return; requestAnimationFrame(cellsLoop);
    if (!heat || document.hidden || root.scrollTop > CH) return;
    if (t - lastC < 33) return; var dt = Math.min(.1, (t - lastC) / 1000); lastC = t;
    var dec = Math.exp(-dt * 1.6); for (var i = 0; i < heat.length; i++) heat[i] *= dec;
    cellsStep(t); cellsDraw();
  }

  /* ---- videos de las secciones: el mismo comportamiento que los films de sectoraorg.com ----
     La portada (img.sxv-cv) es el fotograma de 3 s y el video arranca ahi, sin salto. Solo se pide cuando su seccion
     esta cerca; arranca solo en cuanto aparece en pantalla (mudo si aun no se ha tocado la pagina) y
     el sonido entra con el primer toque; "Sound" lo quita o lo pone. Al salir de la seccion se para y vuelve a la portada.
     Si el navegador no deja arrancar ni mudo, se queda en la portada y arranca al tocarla. Solo suena uno a la vez. */
  var FILMS = [], START = 3;
  function films() {
    var activo = function () { return !!(navigator.userActivation && navigator.userActivation.hasBeenActive); };
    var callaOtros = function (yo) { FILMS.forEach(function (f) { if (f !== yo) { f.v.muted = true; f.marca(); } }); };
    root.querySelectorAll(".sxv").forEach(function (fig) {
      var v = fig.querySelector("video"), cv = fig.querySelector(".sxv-cv"), pp = fig.querySelector(".sxv-pp"), b = fig.querySelector(".sxv-snd"), sec = fig.closest("section") || fig;
      if (!v || !cv || !pp || !b) return;
      var f = { v: v, quiere: true, enSec: false, seVe: false, va: false, propia: false, parado: false };
      var marcaPP = function () { var on = !v.paused && !v.ended; pp.classList.toggle("on", on); pp.setAttribute("aria-label", on ? "Pause" : "Play"); };
      ["play", "playing", "pause", "ended"].forEach(function (t) { v.addEventListener(t, marcaPP); });
      f.marca = function () { var on = !v.muted; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); };
      FILMS.push(f);
      var carga = function () { if (!v.src) { v.preload = "metadata"; v.src = v.getAttribute("data-src"); } };
      var portada = function (on) { cv.classList.toggle("off", !on); };
      var inicio = function () { try { if (v.readyState) v.currentTime = START; else v.addEventListener("loadedmetadata", function () { try { if (v.currentTime < START) v.currentTime = START; } catch (e) {} }, { once: true }); } catch (e) {} };
      v.addEventListener("playing", function () { portada(false); });
      v.addEventListener("ended", function () { f.va = false; portada(true); try { v.currentTime = START; } catch (e) {} });
      var juega = function (gesto) {
        if (!alive) return; carga(); v.preload = "auto";
        if (v.ended || v.currentTime < START) inicio();
        v.muted = !(f.quiere && (gesto || activo()));
        if (!v.muted) callaOtros(f);
        f.marca(); f.va = true;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function (e) {
          if (!e || e.name !== "NotAllowedError") return;
          if (!v.muted) { v.muted = true; f.marca(); var q = v.play(); if (q && q.catch) q.catch(function () { portada(true); }); }
          else portada(true);
        });
      };
      var para = function (rebobina) {
        f.va = false;
        if (!v.paused) { f.propia = true; v.pause(); }
        v.preload = "metadata";
        if (rebobina) { if (v.readyState) { try { v.currentTime = START; } catch (e) {} } portada(true); }
      };
      f.para = para;
      var decide = function () {
        if (!alive) return;
        if (document.hidden) { if (f.va) para(false); return; }
        // fuera de la pantalla del todo: se para y vuelve a la portada
        if (!f.enSec) { f.parado = false; if (f.va || !v.paused || !v.ended) para(true); return; }
        // en cuanto se ve (una cuarta parte) arranca solo; si se ve poco, se pausa y sigue donde iba
        if (f.seVe && !f.va && !v.ended && !f.parado) juega(false);
        else if (!f.seVe && f.va) para(false);
      };
      v.addEventListener("pause", function () {
        if (!f.propia && f.va && !v.ended && !document.hidden && alive) { v.muted = true; f.marca(); var q = v.play(); if (q && q.catch) q.catch(function () { portada(true); }); }
        f.propia = false;
      });
      var tocar = function () { f.quiere = true; f.parado = false; juega(true); };
      cv.addEventListener("click", tocar);
      pp.addEventListener("click", function () { if (v.paused || v.ended) tocar(); else { f.parado = true; para(false); } });
      b.addEventListener("click", function () {
        f.quiere = v.muted;
        if (f.quiere) { if (v.paused) juega(true); else { v.muted = false; callaOtros(f); } }
        else v.muted = true;
        f.marca();
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) carga(); }, { rootMargin: "50% 0px" }).observe(v);
        new IntersectionObserver(function (es) { f.enSec = es[es.length - 1].isIntersecting; decide(); }, { threshold: 0 }).observe(v);
        new IntersectionObserver(function (es) { f.seVe = es[es.length - 1].isIntersecting; decide(); }, { threshold: .25 }).observe(v);
      }
      document.addEventListener("visibilitychange", decide);
    });
    // primer toque en la portada del DEX: el video que suena mudo enciende el sonido
    var gesto = function (e) {
      if (!alive || (e.target.closest && e.target.closest(".sxv-snd, .sxv-cv, .sxv-pp, [data-sxh]"))) return;
      FILMS.forEach(function (f) { if (f.quiere && f.va && f.v.muted && !f.v.paused) { f.v.muted = false; callaOtros(f); f.marca(); } });
    };
    ["click", "touchend", "keydown"].forEach(function (t) { root.addEventListener(t, gesto, { capture: true, passive: true }); });
  }

  /* ---- landing · mercados en vivo (tabla tipo exchange tier 1) ----
     Una sola consulta trae todos los mercados (precio, precio de hace 24 h y volumen); se ordenan por volumen,
     mayores subidas o mayores bajadas. Mini grafico de 24 h por mercado (velas de 1 h, en cache 10 min).
     Solo se pide cuando la seccion esta cerca y se refresca cada 10 s mientras se ve. */
  var mkBox = $("[data-mk]"), mkSec = document.getElementById("sxMk"), MK = [], mkTab = "vol", mkVis = false, mkLast = {}, mkSpark = {}, mkTimer = 0;
  var ICONS = "aave ada algo atom avax bch bnb bsv btc comp crv dash doge dot etc eth fil icp link ltc neo paxg sand snx sol stx sushi trx uma uni xlm xmr xrp zec zen".split(" ");
  var ICONP = "0g 2z ace aero aixbt alt anime ape apt ar arb aster avnt axs aztec baby banana bera bigtime bio blur bome bonk brett cake cashcat cc celo cfx chip dydx dym eigen ena ens ethfi fartcoin fet floki fogo gala gas gmt gmx goat gram grass griffain hbar hemi hmstr hype hyper imx init inj io iota jto jup kaito kas layer ldo linea lit lunc manta me mega melania meme merl met mina mnt mon moodeng morpho move near neiro nil not nxpc ondo op ordi pendle pengu people pepe pol polyx pons popcat prove pump purr pyth render resolv rez rsr rune s saga sei shib skr sky soph spx stable stbl strk sui super syrup tao tia tnsr trb trump turbo useless usual virtual vvv w wct wif wld wlfi xai xpl xten ygg zeta zk zora zro".split(" ");
  function fpx(p) { if (!isFinite(p)) return "—"; if (p >= 10000) return p.toLocaleString("en-US", { maximumFractionDigits: 0 }); if (p >= 100) return p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); if (p >= 1) return p.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 4 }); return p.toLocaleString("en-US", { maximumSignificantDigits: 5 }); }
  function fvol(v) { return "$" + (v >= 1e9 ? (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? (v / 1e6).toFixed(1) + "M" : (v / 1e3).toFixed(0) + "K"); }
  function mkLoad() {
    return post({ type: "metaAndAssetCtxs" }).then(function (r) {
      if (!alive || !r || !r[0] || !r[1]) return; var u = r[0].universe || [], out = [];
      for (var i = 0; i < u.length; i++) {
        var x = u[i], c = r[1][i]; if (!x || !c || x.isDelisted || x.name === "HYPE") continue;
        var mk = +c.markPx, pv = +c.prevDayPx; if (!mk || !pv) continue;
        out.push({ n: x.name, lev: +x.maxLeverage || 0, px: mk, ch: (mk / pv - 1) * 100, vol: +c.dayNtlVlm || 0 });
      }
      if (!out.length) return; MK = out; put("nmk3", String(out.length + (u.some(function (q) { return q.name === "HYPE" && !q.isDelisted; }) ? 1 : 0))); mkRender();
    }).catch(function () {});
  }
  function mkRows() {
    var n = innerWidth < 700 ? 6 : 8, a = MK.slice();
    if (mkTab === "vol") a.sort(function (p, q) { return q.vol - p.vol; });
    else { a = a.filter(function (x) { return x.vol >= 1e6; }); a.sort(mkTab === "up" ? function (p, q) { return q.ch - p.ch; } : function (p, q) { return p.ch - q.ch; }); }
    return a.slice(0, n);
  }
  function mkRender() {
    if (!mkBox || !MK.length) return; var rows = mkRows(), key = rows.map(function (x) { return x.n; }).join(",");
    if (mkBox.getAttribute("data-key") !== key) {
      mkBox.setAttribute("data-key", key);
      mkBox.innerHTML = rows.map(function (x, i) {
        var lo = x.n.replace(/^k(?=[A-Z])/, "").toLowerCase();
        var ic = ICONS.indexOf(lo) >= 0 ? '<img src="dex-icons/' + lo + '.svg" alt="" loading="lazy">' : ICONP.indexOf(lo) >= 0 ? '<img src="dex-icons/' + lo + '.png" alt="" loading="lazy">' : '<span class="lt">' + x.n.replace(/^k/, "").slice(0, 3) + "</span>";
        return '<div class="sxl-tr" role="row" data-sxh="perps" data-c="' + x.n + '"><span class="r">' + (i + 1) + '</span><span class="sxl-mk">' + ic + "<span><b>" + x.n + "-USDC</b><small>Perp · " + x.lev + 'x</small></span></span><span class="px"></span><span class="ch"></span><span class="vo"></span><canvas aria-hidden="true"></canvas><button class="go" type="button" tabindex="-1">Trade</button></div>';
      }).join("");
      mkLast = {};
    }
    rows.forEach(function (x) {
      var tr = mkBox.querySelector('[data-c="' + x.n + '"]'); if (!tr) return;
      var pe = tr.querySelector(".px"), ce = tr.querySelector(".ch"), ve = tr.querySelector(".vo"), old = mkLast[x.n];
      pe.textContent = fpx(x.px); ce.textContent = (x.ch >= 0 ? "+" : "") + x.ch.toFixed(2) + "%"; ce.className = "ch " + (x.ch >= 0 ? "up" : "dn"); ve.textContent = fvol(x.vol);
      if (old != null && old !== x.px && !still) { pe.classList.remove("fu", "fd"); void pe.offsetWidth; pe.classList.add(x.px > old ? "fu" : "fd"); setTimeout(function () { pe.classList.remove("fu", "fd"); }, 650); }
      mkLast[x.n] = x.px; mkDrawSpark(x.n, tr.querySelector("canvas"), x.ch);
    });
  }
  function mkDrawSpark(n, c, ch) {
    if (!c || !c.offsetWidth) return; var d = mkSpark[n];
    if (!d || Date.now() - d.t > 6e5) {
      if (d && d.busy) return; mkSpark[n] = { t: d ? d.t : 0, a: d ? d.a : null, busy: true };
      var now = Date.now();
      post({ type: "candleSnapshot", req: { coin: n, interval: "1h", startTime: now - 25 * 36e5, endTime: now } }).then(function (a) {
        mkSpark[n] = { t: Date.now(), a: Array.isArray(a) ? a.map(function (k) { return +k.c; }) : null, busy: false };
        var cc = mkBox && mkBox.querySelector('[data-c="' + n + '"] canvas'); if (cc) mkDrawSpark(n, cc, ch);
      }).catch(function () { mkSpark[n] = { t: Date.now(), a: null, busy: false }; });
      if (!d || !d.a) return;
    }
    var a = mkSpark[n].a; if (!a || a.length < 2) return;
    var w = c.offsetWidth, h = c.offsetHeight, dp = Math.min(window.devicePixelRatio || 1, 3), mx = -Infinity, mn = Infinity;
    if (c.width !== Math.round(w * dp)) { c.width = Math.round(w * dp); c.height = Math.round(h * dp); }
    var k = c.getContext("2d"); k.setTransform(dp, 0, 0, dp, 0, 0); k.clearRect(0, 0, w, h);
    a.forEach(function (v) { mx = Math.max(mx, v); mn = Math.min(mn, v); });
    var col = ch >= 0 ? "14,203,129" : "246,70,93"; k.beginPath();
    a.forEach(function (v, i) { var x = i / (a.length - 1) * w, y = 3 + (mx - v) / ((mx - mn) || 1) * (h - 6); if (i) k.lineTo(x, y); else k.moveTo(x, y); });
    k.strokeStyle = "rgb(" + col + ")"; k.lineWidth = 1.5; k.lineJoin = "round"; k.stroke();
    k.lineTo(w, h); k.lineTo(0, h); k.closePath(); var gr = k.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(" + col + ",.22)"); gr.addColorStop(1, "rgba(" + col + ",0)"); k.fillStyle = gr; k.fill();
  }
  function mkInit() {
    if (!mkBox || !mkSec) return;
    mkBox.innerHTML = new Array(innerWidth < 700 ? 6 : 8).join("<div class='sxl-sk'></div>") + "<div class='sxl-sk'></div>";
    root.querySelectorAll("[data-mt]").forEach(function (b) {
      b.addEventListener("click", function () { mkTab = b.getAttribute("data-mt"); root.querySelectorAll("[data-mt]").forEach(function (o) { o.classList.toggle("on", o === b); }); mkRender(); });
    });
    var first = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
      mkVis = es[es.length - 1].isIntersecting;
      if (mkVis && first) { first = false; mkLoad(); }
    }, { rootMargin: "60% 0px" }).observe(mkSec);
    else mkLoad();
    timers.push(setInterval(function () { if (alive && mkVis && !document.hidden && MK.length) mkLoad(); }, 10000));
  }

  /* ---- footer: hora de Chicago, copiar correos, saltos a las secciones y volver arriba ---- */
  var ctEl = $('[data-k="ct"]');
  function clock() { if (!ctEl) return; try { ctEl.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "America/Chicago", hour12: false }); } catch (e) {} }
  root.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]"), g = e.target.closest("[data-go]"), u = e.target.closest("[data-up]");
    if (c) {
      var v = c.getAttribute("data-copy"), done = function () { c.textContent = "Copied"; c.classList.add("ok"); setTimeout(function () { c.textContent = "Copy"; c.classList.remove("ok"); }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () {}); else done();
    } else if (g) { e.preventDefault(); var t = document.getElementById(g.getAttribute("data-go")); if (t) root.scrollTo({ top: t.offsetTop, behavior: still ? "auto" : "smooth" }); }
    else if (u) { root.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }); }
  });

  /* ---- la terminal de la portada muestra nuestra interfaz real de Perps, en vivo y en miniatura ----
     Un iframe de dex.html#perps (sus archivos ya estan en cache) escalado al recuadro: en telefono la version movil
     (formulario y libro de ordenes) y en PC la de escritorio. Se carga cuando la pagina ya termino de cargar. Dentro no
     hay analitica, aviso de cookies, intro ni reconexion de billetera (cada script lo comprueba con window.self !== window.top).
     Hasta que su libro de ordenes tiene datos se ve la terminal dibujada; si no llega en 15 s, se queda esa. Se quita al
     entrar al DEX para no gastar memoria. Tocar la terminal abre Perps. */
  var live = null;
  function liveSize() {
    if (!live) return;
    var w = live.box.clientWidth; if (!w) return;
    var mob = w < 600, VW = mob ? 390 : 1440, VH = mob ? 844 : 900;
    live.ifr.style.width = VW + "px"; live.ifr.style.height = VH + "px"; live.ifr.style.transform = "scale(" + (w / VW).toFixed(4) + ")";
    if (live.vw && live.vw !== VW) { live.box.classList.remove("on"); liveStop(); setTimeout(liveStart, 50); return; }
    live.vw = VW;
  }
  function liveStop() { if (!live) return; var l = live; live = null; clearInterval(l.iv); try { l.ifr.src = "about:blank"; } catch (e) {} if (l.box.parentNode) l.box.parentNode.removeChild(l.box); }
  function liveStart() {
    if (live || !alive || root.classList.contains("nt")) return;
    var cn = navigator.connection; if (cn && (cn.saveData || /2g$/.test(cn.effectiveType || ""))) return;
    var crop = $(".sxh-crop"); if (!crop) return;
    var box = document.createElement("div"); box.className = "sxh-live"; box.setAttribute("aria-hidden", "true");
    var ifr = document.createElement("iframe"); ifr.title = "Sectora DEX Perpetuals"; ifr.tabIndex = -1; ifr.setAttribute("scrolling", "no");
    box.appendChild(ifr); crop.appendChild(box);
    live = { box: box, ifr: ifr, vw: 0, iv: 0 }; liveSize();
    ifr.src = "dex.html?lang=" + encodeURIComponent((document.documentElement.getAttribute("lang") || "en").slice(0, 2)) + "#perps";
    var t0 = Date.now(), me = live;
    me.iv = setInterval(function () {
      if (live !== me) { clearInterval(me.iv); return; }
      var ok = false;
      try { var b = ifr.contentDocument && ifr.contentDocument.getElementById("hpBook"); ok = !!(b && b.querySelectorAll(".hx-lv").length > 6); } catch (e) {}
      if (ok) { clearInterval(me.iv); setTimeout(function () { if (live === me && alive) box.classList.add("on"); }, 400); }
      else if (Date.now() - t0 > 15000) liveStop();
    }, 300);
  }
  term.style.cursor = "pointer";
  term.addEventListener("click", function () { if (alive) enter("perps"); });

  /* ---- 06 · prensa: carrusel con flechas, contador, barra de posicion, arrastre con el raton y avance solo cada 4,5 s
     cuando la seccion esta a la vista (se detiene al pasar el raton, al tocar o al usar las flechas) ---- */
  function news() {
    var tr = $(".sxn-tr"); if (!tr) return;
    var cards = tr.querySelectorAll(".sxn-c"), n = cards.length, ci = root.querySelector('#sxNews [data-n="i"]'), bar = $(".sxn-bar i"), btns = root.querySelectorAll(".sxn-b");
    if (!n) return;
    function step() { return n > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : tr.clientWidth; }
    function upd() {
      var sw = tr.scrollWidth || 1, max = sw - tr.clientWidth, i = tr.scrollLeft >= max - 4 ? n - Math.max(1, Math.round(tr.clientWidth / step())) : Math.round(tr.scrollLeft / step());
      i = Math.max(0, Math.min(n - 1, i)); if (ci) ci.textContent = (i < 9 ? "0" : "") + (i + 1);
      if (bar) { bar.style.left = (tr.scrollLeft / sw * 100).toFixed(2) + "%"; bar.style.width = (tr.clientWidth / sw * 100).toFixed(2) + "%"; }
    }
    function go(d) {
      var max = tr.scrollWidth - tr.clientWidth, x = Math.round(tr.scrollLeft / step() + d) * step();
      if (d > 0 && tr.scrollLeft >= max - 4) x = 0; else if (d < 0 && tr.scrollLeft <= 4) x = max;
      tr.scrollTo({ left: Math.max(0, Math.min(max, x)), behavior: still ? "auto" : "smooth" });
    }
    var vis = false, hov = false, last = Date.now();
    function hold() { last = Date.now(); }
    btns.forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-n")); hold(); }); });
    tr.addEventListener("scroll", function () { requestAnimationFrame(upd); }, { passive: true });
    tr.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hov = true; });
    tr.addEventListener("pointerleave", function () { hov = false; hold(); });
    tr.addEventListener("touchstart", hold, { passive: true }); tr.addEventListener("wheel", hold, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; hold(); }, { root: root, threshold: .35 }).observe(tr);
    if (!still) timers.push(setInterval(function () { if (!alive || !vis || hov || document.hidden || Date.now() - last < 4500) return; go(1); hold(); }, 500));
    // arrastre con el raton (en telefono el deslizamiento es el nativo); si se arrastro, el clic no abre el enlace
    var drag = false, x0 = 0, s0 = 0, moved = 0;
    tr.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = true; moved = 0; x0 = e.clientX; s0 = tr.scrollLeft; });
    addEventListener("pointermove", function (e) { if (!drag) return; var d = e.clientX - x0; moved = Math.max(moved, Math.abs(d)); if (moved > 5) { tr.classList.add("drag"); tr.scrollLeft = s0 - d; } });
    addEventListener("pointerup", function () { if (!drag) return; drag = false; if (tr.classList.contains("drag")) { tr.classList.remove("drag"); go(0); hold(); } });
    tr.addEventListener("click", function (e) { if (moved > 5) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    tr.addEventListener("dragstart", function (e) { e.preventDefault(); });
    upd(); addEventListener("resize", upd);
  }

  /* ---- arranque ---- */
  // si este script llega antes que su hoja de estilos (conexion lenta), se vuelve a medir cuando ya esta aplicada
  var cssL = document.querySelector('link[href*="dex-hero.css"]');
  var cssOk = function () { try { return !!(cssL && cssL.sheet && cssL.sheet.cssRules.length); } catch (e) { return true; } };
  if (cssL && !cssOk()) cssL.addEventListener("load", function () { if (alive) { fit(); chart(); } });
  addEventListener("load", function () { if (alive) { fit(); chart(); setTimeout(liveStart, 400); } });
  if (document.readyState === "complete") setTimeout(liveStart, 400);
  var rz = 0; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (alive) { fit(); liveSize(); } }, 120); });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { if (!alive) return; fit(); chart(); });
  fit();
  candles(); snapBook(); stream(); countdown(); clock(); films(); mkInit(); news(); setTimeout(markets, 1500);
  if (cg) { if (still) { cellsFit(); for (var q = 0; q < 40; q++) { var j = ((Math.random() * C2) | 0) + ((Math.random() * R2) | 0) * C2; if (heat) heat[j] = .25 + Math.random() * .35; } cellsDraw(); } else requestAnimationFrame(cellsLoop); }
  setTimeout(function () { if (alive && Date.now() - lastCtx > 4000) snapCtx(); }, 4000);
  timers.push(setInterval(tick, still ? 3000 : 1000), setInterval(backup, 5000));
  tick();
})();
