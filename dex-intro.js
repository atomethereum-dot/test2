/* Intro de carga del DEX (modelo 14 "codigo que se descifra", version sobria y rapida).
   Pantalla negra: SECTORA·DEX·PERPS se descifra letra a letra (solo una ventana corta de letras cambia delante de la
   palabra, sin lluvia de caracteres) sobre una barra fina en el azul de la pagina (#1569ff), y aparece
   "Sectora DEX / Perpetuals" con la frase. ~2,1 s la primera vez en la sesion y ~1,5 s las siguientes. Un toque, clic o tecla la salta. Respeta "reducir movimiento".
   Se carga sin defer justo al abrir <body>, asi tapa la pagina desde el primer cuadro. Si algo fallara, el CSS
   la retira solo a los 7 s y la pagina queda usable. */
(function () {
  var d = document, de = d.documentElement;
  try { if (window.self !== window.top) return; } catch (e) { return; } // miniatura de la portada: sin intro
  try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
  if (!d.body || !window.requestAnimationFrame) return;
  var F = 1;
  try { if (sessionStorage.getItem('sx:intro') === '1') F = .72; sessionStorage.setItem('sx:intro', '1'); } catch (e) {}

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

  /* idioma: el mismo que elegira dex-i18n.js (?lang, el guardado en sectora_lang o el del navegador; el espanol solo si se eligio) */
  var LG = (function () {
    var S = { en: 1, es: 1, zh: 1, hi: 1, ar: 1, pt: 1, fr: 1, ru: 1, de: 1, ja: 1, ko: 1, it: 1, tr: 1, vi: 1 }, l = null;
    try { l = (new URLSearchParams(location.search).get('lang') || '').toLowerCase(); } catch (e) {}
    if (!S[l]) { try { l = localStorage.getItem('sectora_lang'); } catch (e) { l = null; } }
    if (!S[l]) { l = 'en'; var n = navigator.languages || [navigator.language || '']; for (var i = 0; i < n.length; i++) { var c = String(n[i] || '').toLowerCase().split('-')[0]; if (c !== 'es' && S[c]) { l = c; break; } } }
    return l;
  })();
  var IT = {
    en: ['Perpetuals', 'The pro terminal for on-chain markets', 'INITIALIZING', 'READY'],
    es: ['Perpetuos', 'La terminal pro para los mercados on-chain', 'INICIANDO', 'LISTO'],
    zh: ['永续合约', '面向链上市场的专业交易终端', '初始化', '就绪'],
    hi: ['परपेचुअल्स', 'ऑन-चेन बाज़ारों के लिए प्रो टर्मिनल', 'शुरू हो रहा है', 'तैयार'],
    ar: ['العقود الدائمة', 'المنصة الاحترافية لأسواق السلسلة', 'جارٍ التهيئة', 'جاهز'],
    pt: ['Perpétuos', 'O terminal pro para os mercados on-chain', 'INICIANDO', 'PRONTO'],
    fr: ['Perpétuels', 'Le terminal pro des marchés on-chain', 'INITIALISATION', 'PRÊT'],
    ru: ['Фьючерсы', 'Профессиональный терминал для on-chain рынков', 'ЗАГРУЗКА', 'ГОТОВО'],
    de: ['Perpetuals', 'Das Profi-Terminal für On-Chain-Märkte', 'INITIALISIERUNG', 'BEREIT'],
    ja: ['無期限先物', 'オンチェーン市場のためのプロ向けターミナル', '初期化中', '準備完了'],
    ko: ['무기한 선물', '온체인 시장을 위한 프로 터미널', '초기화 중', '준비 완료'],
    it: ['Perpetui', 'Il terminale pro per i mercati on-chain', 'AVVIO', 'PRONTO'],
    tr: ['Vadeli sürekli', 'On-chain piyasalar için profesyonel terminal', 'BAŞLATILIYOR', 'HAZIR'],
    vi: ['Hợp đồng vĩnh cửu', 'Terminal chuyên nghiệp cho thị trường on-chain', 'ĐANG KHỞI ĐỘNG', 'SẴN SÀNG']
  }[LG];

  var root = d.createElement('div'); root.id = 'sxIn'; root.setAttribute('aria-hidden', 'true'); root.setAttribute('lang', LG);
  if (LG === 'ar') root.setAttribute('dir', 'rtl');
  root.innerHTML = '<canvas></canvas><div class="h"><div class="t"><span>Sectora DEX</span><span>' + IT[0] + '</span></div><p>' + IT[1] + '</p></div>';
  d.body.insertBefore(root, d.body.firstChild);
  // las palabras largas de algunos idiomas (p. ej. "Фьючерсы") no deben salirse en telefonos estrechos: se ajusta el tamano
  (function () { var t = root.querySelector('.t'); if (!t) return; var sp = t.querySelectorAll('span'), w = t.clientWidth, mx = 0, i;
    for (i = 0; i < sp.length; i++) { sp[i].style.display = 'inline-block'; mx = Math.max(mx, sp[i].getBoundingClientRect().width); sp[i].style.display = ''; }
    if (w && mx > w) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * w / mx) + 'px'; })();
  de.classList.add('sxin-on');

  var cv = root.querySelector('canvas'), hd = root.querySelector('.h'), sub = root.querySelector('p');
  var dpr = Math.min(2.5, window.devicePixelRatio || 1), W = window.innerWidth, H = window.innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  var small = W < 640, YB = Math.round(H * .53), BL = '21,105,255', NB = '31,143,255';
  var MONO = '500 ' + (small ? 9.5 : 10.5) + 'px "SxH Mono","IBM Plex Mono",monospace';
  var FIN = 'SECTORA·DEX·PERPS', N = FIN.length, FS = small ? 15 : 20, CW = FS * .6 + (small ? 4 : 6), TW = CW * N, X0 = W / 2 - TW / 2, YT = YB - 14, AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', WIN = 2.4;
  var P0 = 60 * F, P1 = 800 * F, E0 = 820 * F, E1 = 1000 * F, K0 = 860 * F, K1 = 1320 * F, S0 = 1000 * F, S1 = 1450 * F, DUR = 2100 * F, FO = 330 * F;

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(t, a, b) { return cl((t - a) / (b - a)); }
  function eio(x) { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eout(x) { x = cl(x); return 1 - Math.pow(1 - x, 3); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function pct(p) { var n = Math.round(p * 100); return (n < 10 ? '0' + n : '' + n) + '%'; }
  function ls(v) { if ('letterSpacing' in c) c.letterSpacing = v + 'px'; }
  function mono(txt, x, y, align, col, sp) { c.font = MONO; c.textAlign = align; c.textBaseline = 'middle'; ls(sp == null ? 2 : sp); c.fillStyle = col; c.fillText(txt, x, y); ls(0); }
  function led(x, y) {
    c.save(); c.shadowColor = 'rgba(' + NB + ',.9)'; c.shadowBlur = 8; c.fillStyle = 'rgb(' + NB + ')';
    c.beginPath(); c.arc(x, y, 2.4, 0, Math.PI * 2); c.fill(); c.restore();
  }
  // barra fina en el azul de la pagina: filete de 1 px y relleno de 2 px con un brillo suave en la punta
  function bar(x0, x1, y, p) {
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x0, y, x1 - x0, 1);
    var fx = x0 + (x1 - x0) * p; if (fx - x0 < .5) return;
    c.save(); c.shadowColor = 'rgba(' + BL + ',.75)'; c.shadowBlur = 8; c.fillStyle = 'rgb(' + BL + ')'; c.fillRect(x0, y - .5, fx - x0, 2); c.restore();
    var g = c.createRadialGradient(fx, y + .5, 0, fx, y + .5, 12); g.addColorStop(0, 'rgba(160,195,255,.8)'); g.addColorStop(.3, 'rgba(' + NB + ',.35)'); g.addColorStop(1, 'rgba(' + NB + ',0)');
    c.fillStyle = g; c.fillRect(fx - 12, y - 11.5, 24, 24);
  }

  function draw(t) {
    c.clearRect(0, 0, W, H);
    var p = eio(seg(t, P0, P1)), e = seg(t, E0, E1);
    if (e < 1) {
      c.globalAlpha = Math.min(1, t / 110) * (1 - e);
      // descifrado sobrio: las letras ya resueltas en blanco, la que se asienta sube 4 px y aparece, y solo una ventana
      // corta por delante cambia de letra (A-Z, tenue); lo que queda mas alla todavia no se dibuja
      var res = p * (N + WIN), fr = Math.floor(t / 40);
      c.font = '500 ' + FS + 'px "SxH Mono","IBM Plex Mono",monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; ls(0);
      for (var i = 0; i < N; i++) {
        var k = res - WIN - i, x = X0 + CW * (i + .5), ch = FIN[i];
        if (k >= 1) { c.fillStyle = '#fff'; c.fillText(ch, x, YT); }
        else if (k > 0) { c.fillStyle = 'rgba(255,255,255,' + (.45 + .55 * k).toFixed(3) + ')'; c.fillText(ch, x, YT + (1 - eout(k)) * 4); }
        else if (k > -WIN) { if (ch !== '·') { c.fillStyle = 'rgba(255,255,255,' + (.16 + .2 * (1 + k / WIN)).toFixed(3) + ')'; c.fillText(AZ[Math.floor(hs(i * 13.1 + fr * 7.7) * 26)], x, YT); } }
      }
      bar(X0, X0 + TW, YT + 28, p);
      led(X0 + 2.4, YT + 47);
      mono(p < 1 ? IT[2] : IT[3], X0 + 12, YT + 47, 'left', p < 1 ? 'rgba(255,255,255,.6)' : 'rgb(' + NB + ')');
      mono(pct(p), X0 + TW, YT + 47, 'right', 'rgba(255,255,255,.9)', 1);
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
