/* Intro de carga del DEX (modelo 14 "codigo que se descifra").
   Pantalla negra: una fila de codigo hexadecimal se descifra letra a letra en SECTORA·DEX·PERPS sobre la barra neon cian
   de sectoraorg.com, y aparece "Sectora DEX / Perpetuals" con la frase. ~3,1 s la primera vez en la sesion y ~1,9 s
   las siguientes. Un toque, clic o tecla la salta. Respeta "reducir movimiento".
   Se carga sin defer justo al abrir <body>, asi tapa la pagina desde el primer cuadro. Si algo fallara, el CSS
   la retira solo a los 7 s y la pagina queda usable. */
(function () {
  var d = document, de = d.documentElement;
  try { if (window.self !== window.top) return; } catch (e) { return; } // miniatura de la portada: sin intro
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  if (!d.body || !window.requestAnimationFrame) return;
  var F = 1;
  try { if (sessionStorage.getItem('sx:intro') === '1') F = .6; sessionStorage.setItem('sx:intro', '1'); } catch (e) {}

  var css = d.createElement('style');
  css.textContent =
    '#sxIn{position:fixed;inset:0;z-index:2147483000;background:#030405;color:#fff;font-family:"SxH Plex","IBM Plex Sans",system-ui,sans-serif;cursor:default;-webkit-tap-highlight-color:transparent;animation:sxInR 1ms linear 7s forwards}' +
    '@keyframes sxInR{to{opacity:0;visibility:hidden;pointer-events:none}}' +
    '#sxIn canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '#sxIn .h{position:absolute;left:0;right:0;top:47%;text-align:center;padding:0 22px;opacity:0;transform:translateY(-50%);will-change:opacity,transform,filter}' +
    '#sxIn .t{margin:0;font-weight:500;font-size:clamp(50px,12.6vw,132px);line-height:.93;letter-spacing:-.045em;background:linear-gradient(180deg,#f8f9fb 0%,#d3d6dc 48%,#8f959e 100%);-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:.06em}' +
    '#sxIn .t span{display:block}' +
    '#sxIn p{margin:clamp(16px,2.6vh,24px) 0 0;font-size:clamp(15px,2vw,20px);line-height:1.4;font-weight:400;color:#9aa0a9;letter-spacing:-.005em;opacity:0}' +
    'html.sxin-on,html.sxin-on body{overflow:hidden}';
  d.head.appendChild(css);

  var root = d.createElement('div'); root.id = 'sxIn'; root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<canvas></canvas><div class="h"><div class="t"><span>Sectora DEX</span><span>Perpetuals</span></div><p>The pro terminal for on-chain markets</p></div>';
  d.body.insertBefore(root, d.body.firstChild);
  de.classList.add('sxin-on');

  var cv = root.querySelector('canvas'), hd = root.querySelector('.h'), sub = root.querySelector('p');
  var dpr = Math.min(2.5, window.devicePixelRatio || 1), W = window.innerWidth, H = window.innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  var small = W < 640, YB = Math.round(H * .53), CY = '52,231,255';
  var MONO = '500 ' + (small ? 9.5 : 10.5) + 'px "SxH Mono","IBM Plex Mono",monospace';
  var FIN = 'SECTORA·DEX·PERPS', N = FIN.length, FS = small ? 15 : 20, CW = FS * .6 + (small ? 4 : 6), TW = CW * N, X0 = W / 2 - TW / 2, YT = YB - 14, HX = '0123456789ABCDEF';
  var P0 = 120 * F, P1 = 1480 * F, E0 = 1500 * F, E1 = 1760 * F, K0 = 1560 * F, K1 = 2150 * F, S0 = 1800 * F, S1 = 2350 * F, DUR = 3150 * F, FO = 420 * F;

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(t, a, b) { return cl((t - a) / (b - a)); }
  function eio(x) { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eout(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function pct(p) { var n = Math.round(p * 100); return (n < 10 ? '0' + n : '' + n) + '%'; }
  function ls(v) { if ('letterSpacing' in c) c.letterSpacing = v + 'px'; }
  function mono(txt, x, y, align, col, sp) { c.font = MONO; c.textAlign = align; c.textBaseline = 'middle'; ls(sp == null ? 2 : sp); c.fillStyle = col; c.fillText(txt, x, y); ls(0); }
  function led(x, y, t, on) {
    c.save(); c.shadowColor = 'rgba(' + CY + ',.95)'; c.shadowBlur = 9; c.fillStyle = 'rgba(' + CY + ',' + (on ? 1 : (Math.floor(t / 420) % 2 ? .25 : 1)) + ')';
    c.beginPath(); c.arc(x, y, 2.5, 0, Math.PI * 2); c.fill(); c.restore();
  }
  // barra neon de la pagina principal: filete de 1 px y relleno cian de 3 px que brilla
  function neonBar(x0, x1, y, p) {
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x0, y, x1 - x0, 1);
    var fx = x0 + (x1 - x0) * p; if (fx - x0 < .5) return;
    c.save(); c.shadowColor = 'rgba(' + CY + ',.9)'; c.shadowBlur = 10; c.fillStyle = 'rgb(' + CY + ')'; c.fillRect(x0, y - 1, fx - x0, 3); c.restore();
    var g = c.createRadialGradient(fx, y + .5, 0, fx, y + .5, 14); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.25, 'rgba(' + CY + ',.45)'); g.addColorStop(1, 'rgba(' + CY + ',0)');
    c.fillStyle = g; c.fillRect(fx - 14, y - 13, 28, 28);
  }

  function draw(t) {
    c.clearRect(0, 0, W, H);
    var p = eio(seg(t, P0, P1)), e = seg(t, E0, E1);
    if (e < 1) {
      c.globalAlpha = Math.min(1, t / 140) * (1 - e);
      var res = p * N, fr = Math.floor(t / 55);
      c.font = '500 ' + FS + 'px "SxH Mono","IBM Plex Mono",monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; ls(0);
      for (var i = 0; i < N; i++) {
        var k = res - i, ch, col, x = X0 + CW * (i + .5);
        if (k >= 1) { ch = FIN[i]; col = '#fff'; }
        else if (k > 0) { ch = FIN[i]; col = 'rgb(' + CY + ')'; }
        else { ch = HX[Math.floor(hs(i * 13.1 + fr * 7.7) * 16)]; col = 'rgba(' + CY + ',' + (.18 + .22 * hs(i + fr)).toFixed(3) + ')'; }
        if (k > 0 && k < 1) { c.save(); c.shadowColor = 'rgba(' + CY + ',1)'; c.shadowBlur = 12; c.fillStyle = col; c.fillText(ch, x, YT); c.restore(); }
        else { c.fillStyle = col; c.fillText(ch, x, YT); }
      }
      neonBar(X0, X0 + TW, YT + 28, p);
      led(X0 + 2.5, YT + 48, t, p >= 1);
      mono(p < 1 ? 'INITIALIZING' : 'LOCK CONFIRMED', X0 + 13, YT + 48, 'left', p < 1 ? 'rgba(255,255,255,.72)' : 'rgba(' + CY + ',.95)');
      mono(pct(p), X0 + TW, YT + 48, 'right', '#fff', 1);
      c.globalAlpha = 1;
    }
    var gl = eout(seg(t, K0 - 10 * F, K1 + 150 * F));
    if (gl > 0) {
      var rg = c.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, Math.max(W, H) * .55);
      rg.addColorStop(0, 'rgba(21,105,255,' + (.13 * gl).toFixed(3) + ')'); rg.addColorStop(.45, 'rgba(21,105,255,' + (.04 * gl).toFixed(3) + ')'); rg.addColorStop(1, 'rgba(21,105,255,0)');
      c.fillStyle = rg; c.fillRect(0, 0, W, H);
    }
    var q = eout(seg(t, K0, K1));
    hd.style.opacity = q.toFixed(3);
    hd.style.transform = 'translateY(calc(-50% + ' + ((1 - q) * 14).toFixed(2) + 'px)) scale(' + (1.03 - .03 * q).toFixed(4) + ')';
    hd.style.filter = q < 1 ? 'blur(' + ((1 - q) * 9).toFixed(2) + 'px)' : 'none';
    sub.style.opacity = eout(seg(t, S0, S1)).toFixed(3);
    root.style.opacity = (1 - eio(seg(t, DUR - FO, DUR))).toFixed(3);
  }

  var t0 = 0, started = false, done = false;
  function end() {
    if (done) return; done = true;
    if (root.parentNode) root.parentNode.removeChild(root);
    de.classList.remove('sxin-on');
    removeEventListener('keydown', skip, true);
  }
  function frame(now) { if (done) return; var t = now - t0; draw(t); if (t < DUR) requestAnimationFrame(frame); else end(); }
  function start() { if (started || done) return; started = true; t0 = performance.now(); requestAnimationFrame(frame); }
  // saltar con un toque, clic o tecla: se desvanece en un cuarto de segundo
  function skip() {
    if (done) return; done = true;
    root.style.transition = 'opacity .25s ease'; root.style.opacity = '0';
    setTimeout(function () { done = false; end(); }, 260);
  }
  root.addEventListener('pointerdown', skip);
  addEventListener('keydown', skip, true);
  // espera a la fuente de la consola (ya precargada) como mucho 450 ms para que el codigo no cambie de letra al arrancar
  try { d.fonts.load('500 20px "SxH Mono"').then(start, start); } catch (e) { start(); }
  setTimeout(start, 450);
})();
