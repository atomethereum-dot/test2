/* Sectora DEX · fondo del cover: libro de órdenes a los lados (verde compras, rojo ventas) que se mueve suave.
   Los precios salen del precio Mark de BTC-USDC que ya muestra el cover; las barras son decorativas.
   Solo corre mientras el cover está abierto y la pestaña visible; con "reducir movimiento" queda quieto. */
(function () {
  "use strict";
  if (window.self !== window.top) return;
  var html = document.documentElement, wrap = document.querySelector("#sxHero .sxh-obg"), cv = wrap && wrap.querySelector("canvas");
  if (!cv || !cv.getContext) return;
  var g = cv.getContext("2d"), still = false;
  try { still = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var W = 0, H = 0, dpr = 1, rows = [], mid = NaN, last = 0, raf = 0, nextPick = 0;
  function readMid() {
    var el = document.querySelector('#sxHero [data-k="mark"]'), v = el ? parseFloat((el.textContent || "").replace(/[^0-9.]/g, "")) : NaN;
    if (isFinite(v) && v > 0) mid = v;
  }
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = wrap.clientWidth; H = wrap.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + "px"; cv.style.height = H + "px";
    var n = Math.max(8, Math.ceil((H - 70) / 30)) + 1, maxW = Math.min(260, W * 0.2);
    while (rows.length < n) rows.push({ l: 0, r: 0, tl: 0, tr: 0, fl: 0, fr: 0 });
    rows.length = n;
    rows.forEach(function (o) { if (!o.tl) { o.tl = o.l = 40 + Math.random() * (maxW - 40); o.tr = o.r = 40 + Math.random() * (maxW - 40); } });
  }
  function pick(t) {
    var maxW = Math.min(260, W * 0.2);
    for (var k = 0; k < 3; k++) { var o = rows[Math.floor(Math.random() * rows.length)]; if (!o) continue;
      if (Math.random() < 0.5) { o.tl = 40 + Math.random() * (maxW - 40); if (Math.random() < 0.25) o.fl = t; }
      else { o.tr = 40 + Math.random() * (maxW - 40); if (Math.random() < 0.25) o.fr = t; } }
  }
  function fmt(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function draw(t) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    g.font = "12px 'IBM Plex Mono', ui-monospace, monospace"; g.textBaseline = "middle";
    var tick = mid >= 1000 ? 1 : mid >= 10 ? 0.1 : 0.001;
    for (var i = 0; i < rows.length; i++) {
      var o = rows[i], y = 70 + i * 30, fl = o.fl && t - o.fl < 450 ? 1 - (t - o.fl) / 450 : 0, fr = o.fr && t - o.fr < 450 ? 1 - (t - o.fr) / 450 : 0;
      g.fillStyle = "rgba(25,211,143," + (0.10 + 0.12 * fl).toFixed(3) + ")"; g.fillRect(0, y, o.l, 22);
      g.fillStyle = "rgba(246,70,93," + (0.10 + 0.12 * fr).toFixed(3) + ")"; g.fillRect(W - o.r, y, o.r, 22);
      if (isFinite(mid)) {
        g.fillStyle = "rgba(255,255,255,0.14)";
        g.textAlign = "left"; g.fillText(fmt(Math.floor(mid / tick) * tick - i * tick), 12, y + 11);
        g.textAlign = "right"; g.fillText(fmt(Math.floor(mid / tick) * tick + (i + 1) * tick), W - 12, y + 11);
      }
    }
  }
  function frame(t) {
    raf = 0;
    if (!html.classList.contains("sxh-on") || document.hidden) return;
    if (t - last >= 50) {
      last = t;
      if (t >= nextPick) { pick(t); nextPick = t + 420 + Math.random() * 380; }
      for (var i = 0; i < rows.length; i++) { var o = rows[i]; o.l += (o.tl - o.l) * 0.06; o.r += (o.tr - o.r) * 0.06; }
      if (Math.floor(t / 1000) !== Math.floor((t - 50) / 1000)) readMid();
      draw(t);
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (still) { readMid(); draw(0); return; } if (!raf && html.classList.contains("sxh-on") && !document.hidden) raf = requestAnimationFrame(frame); }
  size(); readMid(); draw(0); start();
  try { new ResizeObserver(function () { size(); draw(performance.now()); }).observe(wrap); } catch (e) { window.addEventListener("resize", function () { size(); draw(performance.now()); }); }
  document.addEventListener("visibilitychange", start);
  try { new MutationObserver(start).observe(html, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
  setInterval(function () { var m = mid; readMid(); if (still && mid !== m) draw(0); }, 2000);
})();
