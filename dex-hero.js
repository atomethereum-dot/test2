/* Portada del DEX (opcion 6): libro de ordenes de BTC-USDC en vivo (WebSocket) dibujado a la resolucion
   nativa de la pantalla y animado con transiciones suaves y destellos cuando cambia un nivel.
   fit() reduce --k hasta que toda la portada cabe en la pantalla, sin scroll, en cualquier tamano. */
(function () {
  var root = document.getElementById("sxHero"), html = document.documentElement;
  if (!root) return;
  var KEY = "sx:hero", raf = 0, poll = 0, ws = null, alive = true;

  function enter(tab) {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    alive = false; root.classList.add("is-out"); cancelAnimationFrame(raf); clearInterval(poll); try { ws && ws.close(); } catch (e) {}
    setTimeout(function () { html.classList.remove("sxh-on"); root.setAttribute("aria-hidden", "true"); }, 460);
    if (tab) { var b = document.querySelector('#dexTabs [data-tab="' + tab + '"]'); if (b) setTimeout(function () { b.click(); }, 80); }
  }
  root.addEventListener("click", function (e) { var t = e.target.closest("[data-sxh]"); if (!t) return; e.preventDefault(); enter(t.getAttribute("data-sxh") === "perps" ? "perps" : null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && html.classList.contains("sxh-on")) enter(null); });
  if (!html.classList.contains("sxh-on")) return;

  var inn = root.querySelector(".sxh-in"), nav = root.querySelector(".sxh-nav"), tx = root.querySelector(".sxh-tx"), co = root.querySelector(".sxh-co"), lab = root.querySelector(".sxh-ob"), cv = root.querySelector(".sxh-cv"), g = cv.getContext("2d");
  var still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var MOB = function () { return innerWidth < 700; };

  /* ---- que todo quepa en la pantalla ---- */
  // G: zonas del libro (relativas a la portada). Las ventas (rojo) van del menu hasta encima del texto y las
  // compras (verde) de debajo del texto hasta la etiqueta del libro: nunca pasan por detras de ningun texto.
  var G = null, eb = root.querySelector(".sxh-eb"), nt = root.querySelector(".sxh-note");
  function fit() {
    var k = 1; root.style.setProperty("--k", "1");
    for (var i = 0; i < 14; i++) {
      // el texto va centrado entre el menu y la franja de empresa: debajo tiene que caber la etiqueta del libro
      var need = nav.offsetHeight + tx.offsetHeight + co.offsetHeight + 2 * ((lab.offsetHeight || 24) + 10), wide = tx.scrollWidth > inn.clientWidth - 8;
      if (need <= root.clientHeight && !wide) break; k = Math.max(.55, k - .05); root.style.setProperty("--k", k.toFixed(2));
    }
    var r0 = inn.getBoundingClientRect(), rn = nav.getBoundingClientRect(), re = eb.getBoundingClientRect(), rl = nt.getBoundingClientRect(), rc = co.getBoundingClientRect();
    var lh = lab.offsetHeight || 24, gap = 10;
    lab.style.bottom = Math.round(r0.bottom - rc.top + gap) + "px"; lab.style.visibility = "visible";
    G = { W: r0.width, H: r0.height, aTop: rn.bottom - r0.top + 8, aBot: re.top - r0.top - 8, bTop: rl.bottom - r0.top + 10, bBot: rc.top - r0.top - lh - gap * 2 };
    size(); if (lastLv) apply(lastLv); draw(0);
  }
  var dpr = 1;
  function size() { dpr = Math.min(window.devicePixelRatio || 1, 3); var w = Math.round(G.W * dpr), h = Math.round(G.H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }

  /* ---- libro de ordenes ---- */
  // lineas finas como en la opcion 6: un nivel real del libro por fila (hasta 20 por lado), grosor ~ media fila
  var A = [], B = [], mid = 0, lastLv = null, UP = "14,203,129", DN = "246,70,93";
  function rowsFor(h, avail) { h = Math.max(0, h); var n = Math.max(0, Math.min(avail, Math.floor(h / 7))); return { n: n, pitch: n ? Math.min(13, h / n) : 7 }; }
  function apply(levels) {
    if (!levels || !levels[0] || !levels[1]) return; lastLv = levels; if (!G) return;
    var bids = levels[0], asks = levels[1]; if (!bids.length || !asks.length) return;
    mid = (+bids[0].px + +asks[0].px) / 2; var m = lab.querySelector("[data-mid]"); if (m) m.textContent = mid.toLocaleString("en-US", { maximumFractionDigits: 0 });
    var half = G.W * (MOB() ? .46 : .47), ra = G.ra = rowsFor(G.aBot - G.aTop, asks.length), rb = G.rb = rowsFor(G.bBot - G.bTop, bids.length);
    function upd(arr, lv, n) { var mx = 0; for (var i = 0; i < Math.min(n, lv.length); i++) mx = Math.max(mx, +lv[i].sz);
      for (var j = 0; j < n; j++) { var l = lv[j], tw = half * (.15 + .85 * Math.pow(+l.sz / (mx || 1), .6)) * (1 - j / n * .3);
        var r = arr[j] || (arr[j] = { w: still ? tw : 0, tw: tw, f: 0 }); if (Math.abs(tw - r.tw) > half * .04) r.f = 1; r.tw = tw; if (still) r.w = tw; }
      arr.length = n; }
    upd(A, asks, ra.n); upd(B, bids, rb.n);
    if (still) draw(0);
  }
  function draw(dt) {
    if (!G) return; var W = G.W, ra = G.ra || rowsFor(0, 0), rb = G.rb || rowsFor(0, 0), k = dt ? 1 - Math.exp(-dt * 7) : 1, fd = dt ? Math.exp(-dt * 2.6) : 0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, G.H);
    // fila j = 0 es el mejor precio (pegado al texto); se apaga hacia fuera. Coordenadas a pixel fisico: lineas nitidas
    function px(v) { return Math.round(v * dpr) / dpr; }
    function side(arr, n, pitch, y0, dir, col) { var bh = Math.max(2, Math.round(pitch * .5 * dpr) / dpr);
      for (var j = 0; j < arr.length; j++) { var r = arr[j]; if (dt) { r.w += (r.tw - r.w) * k; r.f *= fd; }
        var y = px(dir < 0 ? y0 - (j + 1) * pitch + (pitch - bh) : y0 + j * pitch), a = .1 + .36 * (1 - j / n) + .32 * r.f, x = px(W / 2 - r.w), w = px(r.w * 2);
        g.fillStyle = "rgba(" + col + "," + Math.min(1, a).toFixed(3) + ")"; g.fillRect(x, y, w, bh);
        if (r.f > .05) { g.fillStyle = "rgba(255,255,255," + (.22 * r.f).toFixed(3) + ")"; g.fillRect(x, y, w, 1 / dpr); } } }
    side(A, ra.n, ra.pitch, G.aBot, -1, DN); side(B, rb.n, rb.pitch, G.bTop, 1, UP);
  }
  var lastT = 0;
  function loop(t) { if (!alive) return; raf = requestAnimationFrame(loop); if (document.hidden) { lastT = 0; return; } var dt = lastT ? Math.min(.1, (t - lastT) / 1000) : 0; lastT = t; draw(dt || .016); }

  /* ---- datos: una foto al instante y luego WebSocket (con sondeo de respaldo) ---- */
  function snap() { return fetch("https://api.hyperliquid.xyz/info", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "l2Book", coin: "BTC" }) }).then(function (r) { return r.json(); }).then(function (b) { if (alive && b && b.levels) apply(b.levels); }).catch(function () {}); }
  var lastMsg = 0;
  function stream() {
    try { ws = new WebSocket("wss://api.hyperliquid.xyz/ws"); } catch (e) { ws = null; }
    if (!ws) return;
    ws.onopen = function () { ws.send(JSON.stringify({ method: "subscribe", subscription: { type: "l2Book", coin: "BTC" } })); };
    ws.onmessage = function (e) { var now = Date.now(); if (now - lastMsg < (still ? 3000 : 350)) return; try { var m = JSON.parse(e.data); if (m.channel === "l2Book" && m.data && m.data.levels) { lastMsg = now; apply(m.data.levels); } } catch (x) {} };
    ws.onclose = function () { ws = null; };
  }
  /* respaldo: si el WebSocket no llega, foto cada 3 s */
  poll = setInterval(function () { if (alive && !document.hidden && Date.now() - lastMsg > 4000) snap(); }, 3000);

  var rz = 0; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (alive) fit(); }, 120); });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { fit(); snap(); stream(); if (!still) raf = requestAnimationFrame(loop); });
  fit();
})();
