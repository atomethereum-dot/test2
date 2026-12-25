/* Sectora DEX · fondo del cover: libro de órdenes a los lados (verde compras, rojo ventas) que se mueve suave.
   Barras HTML que se animan con transform/opacity (las mueve la tarjeta grafica, casi sin CPU) y unos pocos
   cambios cada medio segundo. Los precios salen del Mark de BTC-USDC que ya muestra el cover; las barras son
   decorativas. Solo se mueve con el cover abierto y la pestaña visible; con "reducir movimiento" queda quieto. */
(function () {
  "use strict";
  if (window.self !== window.top) return;
  var html = document.documentElement, wrap = document.querySelector("#sxHero .sxh-obg");
  if (!wrap) return;
  var still = false;
  try { still = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  if (still) wrap.classList.add("is-still");
  var L = document.createElement("div"), R = document.createElement("div");
  L.className = "ob-s ob-l"; R.className = "ob-s ob-r"; wrap.appendChild(L); wrap.appendChild(R);
  var rows = [], mid = NaN, timer = 0;
  function readMid() {
    var el = document.querySelector('#sxHero [data-k="mark"]'), v = el ? parseFloat((el.textContent || "").replace(/[^0-9.]/g, "")) : NaN;
    if (isFinite(v) && v > 0 && v !== mid) { mid = v; labels(); }
  }
  function fmt(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function labels() {
    if (!isFinite(mid)) return; var tick = mid >= 1000 ? 1 : mid >= 10 ? 0.1 : 0.001, base = Math.floor(mid / tick) * tick;
    rows.forEach(function (o, i) { o.pl.textContent = fmt(base - i * tick); o.pr.textContent = fmt(base + (i + 1) * tick); });
  }
  function row(side, i) {
    var r = document.createElement("div"); r.className = "ob-r1"; r.style.top = (70 + i * 30) + "px";
    var b = document.createElement("i"), s = document.createElement("span"); r.appendChild(b); r.appendChild(s); side.appendChild(r);
    b.style.transform = "scaleX(" + (0.15 + Math.random() * 0.85).toFixed(3) + ")";
    return { b: b, s: s };
  }
  function build() {
    var n = Math.max(8, Math.ceil((wrap.clientHeight - 70) / 30) + 1);
    while (rows.length < n) { var i = rows.length, a = row(L, i), c = row(R, i); rows.push({ bl: a.b, pl: a.s, br: c.b, pr: c.s }); }
    while (rows.length > n) { var o = rows.pop(); o.bl.parentNode.remove(); o.br.parentNode.remove(); }
    labels();
  }
  function flash(b) { b.classList.add("fl"); setTimeout(function () { b.classList.remove("fl"); }, 450); }
  function step() {
    timer = 0;
    if (!html.classList.contains("sxh-on") || document.hidden || still) return;
    for (var k = 0; k < 1 + (Math.random() < 0.4 ? 1 : 0); k++) { var o = rows[Math.floor(Math.random() * rows.length)]; if (!o) continue;
      var b = Math.random() < 0.5 ? o.bl : o.br; b.style.transform = "scaleX(" + (0.15 + Math.random() * 0.85).toFixed(3) + ")"; if (Math.random() < 0.25) flash(b); }
    timer = setTimeout(step, 750 + Math.random() * 500);
  }
  function start() { if (!timer && !still && html.classList.contains("sxh-on") && !document.hidden) timer = setTimeout(step, 300); }
  build(); readMid(); start();
  try { new ResizeObserver(build).observe(wrap); } catch (e) { window.addEventListener("resize", build); }
  document.addEventListener("visibilitychange", start);
  try { new MutationObserver(start).observe(html, { attributes: true, attributeFilter: ["class"] }); } catch (e) {}
  setInterval(function () { if (html.classList.contains("sxh-on")) readMid(); }, 2000);
})();
