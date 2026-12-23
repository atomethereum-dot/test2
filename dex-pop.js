/* Aviso de Perps (modelo 19, "Slides"): tarjeta con 3 diapositivas sobre la interfaz real de Perps.
   1 · Perpetuals are live · 2 · Non-custodial y cualquier billetera EVM · 3 · 10x / 20x / 40x, cualquier dispositivo, 24/7.
   Sale una sola vez por persona (localStorage "sx:pop:perps1"), despues de la intro de carga. No sale dentro de la
   miniatura de la portada, ni si ya se entra directo a Perps. "Start trading perps" abre Perps; X, "Not now", Esc o
   tocar fuera lo cierran. Las diapositivas avanzan solas cada 6 s (se paran al tocarlas) y se pueden deslizar. */
(function () {
  var d = document, de = d.documentElement, KEY = "sx:pop:perps1";
  try { if (window.self !== window.top) return; } catch (e) { return; }
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }
  if (location.hash === "#perps") return;
  var still = false; try { still = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var css = d.createElement("style");
  css.textContent =
    "#sxPop{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));overflow-y:auto;overscroll-behavior:contain;background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .35s ease;font-family:'SxH Plex','IBM Plex Sans',system-ui,sans-serif;color:#fff;-webkit-font-smoothing:antialiased}" +
    "#sxPop.on{opacity:1}" +
    "#sxPop .pc{outline:0;position:relative;width:min(560px,100%);max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);overflow-y:auto;overscroll-behavior:contain;background:#07090d;border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 120px rgba(0,0,0,.7);transform:translateY(14px) scale(.985);transition:transform .45s cubic-bezier(.22,.72,.24,1)}" +
    "#sxPop.on .pc{transform:none}" +
    "#sxPop .im{position:relative;height:280px;overflow:hidden;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/24px 24px,radial-gradient(80% 90% at 30% 20%,rgba(21,105,255,.22),transparent 70%),#05070b}" +
    "#sxPop .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top left;opacity:0;transition:opacity .45s ease}" +
    "#sxPop .im img.on.ld{opacity:1}" +
    "#sxPop .pg{position:absolute;right:14px;bottom:12px;z-index:2;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;color:#fff;background:rgba(0,0,0,.62);padding:5px 9px}" +
    "#sxPop .x{position:absolute;top:14px;right:14px;z-index:3;width:34px;height:34px;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.14);background:rgba(7,9,13,.88);color:#c6ccd8;font-size:18px;line-height:1;cursor:pointer}" +
    "#sxPop .x:hover{color:#fff;border-color:rgba(255,255,255,.35)}" +
    "#sxPop .tx{position:relative;padding:22px 26px 24px}" +
    "#sxPop .sls{display:grid}#sxPop .sl{grid-area:1/1;display:grid;align-content:start;gap:14px;min-width:0;visibility:hidden;opacity:0}#sxPop .sl.on{visibility:visible;opacity:1;animation:sxPopIn .4s ease}" +
    "@keyframes sxPopIn{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}" +
    "#sxPop .live{display:inline-flex;align-items:center;gap:8px;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#0ecb81}" +
    "#sxPop .live i{width:7px;height:7px;border-radius:50%;background:#0ecb81;box-shadow:0 0 0 4px rgba(14,203,129,.16),0 0 10px rgba(14,203,129,.8)}" +
    "#sxPop .live.b{color:#7fb0ff}#sxPop .live.b i{background:#1f8fff;box-shadow:0 0 0 4px rgba(31,143,255,.16),0 0 10px rgba(31,143,255,.8)}" +
    "#sxPop h2{margin:0;font-weight:300;font-size:30px;overflow-wrap:anywhere;line-height:1.08;letter-spacing:-.025em}#sxPop h2 b{font-weight:500}" +
    "#sxPop .lead{margin:0;font-size:15px;line-height:1.65;color:#c6ccd8;overflow-wrap:break-word}" +
    "#sxPop .chips{display:flex;flex-wrap:wrap;gap:8px}" +
    "#sxPop .chips span{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px;border:1px solid rgba(255,255,255,.1);font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;color:#dfe3ea;background:rgba(255,255,255,.02)}" +
    "#sxPop .chips span i{width:5px;height:5px;background:#1f8fff;box-shadow:0 0 8px #1f8fff}" +
    "#sxPop .chips span.lv{color:#fff;border-color:rgba(31,143,255,.55);background:rgba(21,105,255,.12)}" +
    "#sxPop .ft{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;min-width:0}" +
    "#sxPop .dots{display:flex;gap:6px;flex:none}#sxPop .dots button{width:22px;height:14px;padding:0;border:0;background:none;cursor:pointer;position:relative}" +
    "#sxPop .dots button:before{content:'';position:absolute;left:0;right:0;top:6px;height:2px;background:#2b303b;transition:background .3s}" +
    "#sxPop .dots button.on:before{background:#1569ff;box-shadow:0 0 8px #1f8fff}" +
    "#sxPop .nx{min-width:0;padding:6px 0;border:0;background:none;font:500 10.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#7c8496;cursor:pointer}#sxPop .nx:hover{color:#fff}" +
    "#sxPop .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}" +
    "#sxPop .b1,#sxPop .b2{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border:0;font:500 11.5px 'SxH Mono','IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;cursor:pointer}" +
    "#sxPop .b1{background:#1569ff;color:#fff;box-shadow:0 10px 34px rgba(21,105,255,.35)}#sxPop .b1:hover{background:#2a78ff}" +
    "#sxPop .b2{background:transparent;color:#c6ccd8;border:1px solid rgba(255,255,255,.1)}#sxPop .b2:hover{color:#fff;border-color:rgba(255,255,255,.3)}" +
    "@media (max-width:640px){#sxPop{padding:14px}#sxPop .im{height:150px}#sxPop .tx{padding:18px 18px 20px}#sxPop h2{font-size:26px}#sxPop .lead{font-size:14px;line-height:1.55}" +
    "#sxPop .chips{gap:6px}#sxPop .chips span{height:27px;padding:0 9px;font-size:9.5px;letter-spacing:.1em}#sxPop .row{gap:4px}#sxPop .row .b1{flex:1 1 100%}#sxPop .row .b2{flex:1 1 100%;height:36px;border:0;color:#7c8496}}" +
    "@media (max-width:640px){#sxPop .nx .nl,#sxPop .pg{display:none}#sxPop .im img.m{object-position:0 28%}}" +
    "@media (max-height:700px){#sxPop .im{height:120px}}" +
    "@media (max-width:380px){#sxPop .tx{padding:16px 15px 18px}#sxPop h2{font-size:24px}#sxPop .lead{font-size:13.5px}#sxPop .sl{gap:12px}#sxPop .chips span{height:26px;padding:0 8px;font-size:9px;letter-spacing:.08em;gap:6px}#sxPop .nx{font-size:9.5px;letter-spacing:.1em}#sxPop .b1{font-size:10.5px;letter-spacing:.12em;padding:0 12px}#sxPop .x{top:10px;right:10px;width:30px;height:30px}#sxPop .pg{font-size:9.5px}}" +
    "@media (max-width:300px){#sxPop h2{font-size:21px}#sxPop .lead{font-size:13px}#sxPop .chips span{font-size:8.5px;padding:0 6px}#sxPop .b1{font-size:9.5px;letter-spacing:.08em}}" +
    "@media (max-height:600px){#sxPop .im{height:96px}#sxPop .tx{padding-top:14px;padding-bottom:14px}#sxPop .ft,#sxPop .row{margin-top:12px}}" +
    "@media (max-height:500px){#sxPop .im{display:none}#sxPop .pc{width:min(620px,100%)}#sxPop h2{font-size:22px}#sxPop .lead{font-size:13px;line-height:1.5}#sxPop .sl{gap:9px}#sxPop .row{flex-wrap:nowrap}#sxPop .row .b1{flex:1 1 auto;height:42px}#sxPop .row .b2{flex:0 0 auto;height:42px;width:auto;padding:0 16px}}" +
    "@media (prefers-reduced-motion:reduce){#sxPop,#sxPop .pc,#sxPop .im img{transition:none}#sxPop .sl.on{animation:none}}";

  var LEAD = "Live order books, TradingView charts, limit and market orders, cross or isolated margin. Every order is signed by your own wallet.";
  function chip(t, lv) { return '<span' + (lv ? ' class="lv"' : "") + "><i></i>" + t + "</span>"; }
  var S = [
    { img: "ui", next: '<span class="nl">Next · </span>Non-custodial →',
      html: '<span class="live"><i></i>Live now</span><h2>Perpetuals are <b>live.</b></h2><p class="lead">' + LEAD + '</p><div class="chips">' + chip("Non-custodial") + chip("Any EVM wallet") + chip("10x · 20x · 40x", 1) + chip("Any device") + chip("24/7 markets") + "</div>" },
    { img: "form", next: '<span class="nl">Next · </span>10x · 20x · 40x →',
      html: '<span class="live b"><i></i>Non-custodial</span><h2>Your keys. <b>Your funds.</b></h2><p class="lead">Sectora never holds your funds. Every order is signed by your own wallet: MetaMask, Rabby or any EVM wallet you already use.</p><div class="chips">' + chip("Non-custodial") + chip("Any EVM wallet") + chip("Signed by you") + "</div>" },
    { img: "chart", next: '<span class="nl">Back to </span>start ↺',
      html: '<span class="live b"><i></i>Leverage</span><h2>10x, 20x, <b>up to 40x.</b></h2><p class="lead">Leverage on BTC, ETH, SOL and more, with cross or isolated margin. Trade from your phone, tablet or desktop, 24/7. Deposit USDC from Arbitrum in about a minute.</p><div class="chips">' + chip("10x · 20x · 40x", 1) + chip("Any device") + chip("24/7 markets") + "</div>" }
  ];

  function show() {
    if (d.getElementById("sxPop")) return;
    var perps = d.getElementById("dexPerps"); if (perps && !perps.hidden && !de.classList.contains("sxh-on")) return; // ya esta en Perps
    d.head.appendChild(css);
    var mob = innerWidth < 640;
    var IM = { ui: mob ? "dex-media/perps-ui-mobile.jpg" : "dex-media/perps-ui-desktop.jpg", form: "dex-media/perps-ui-form.jpg", chart: "dex-media/perps-ui-chart.jpg" };
    var root = d.createElement("div"); root.id = "sxPop"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Perpetuals are live on Sectora DEX");
    root.innerHTML = '<div class="pc"><button class="x" type="button" aria-label="Close">×</button>' +
      '<div class="im">' + S.map(function (s, i) { return '<img src="' + IM[s.img] + '" alt="Sectora DEX perpetuals interface" decoding="async" class="' + (i ? "" : "on") + (mob && s.img === "ui" ? " m" : "") + '">'; }).join("") + '<span class="pg">01 / 03</span></div>' +
      '<div class="tx"><div class="sls">' + S.map(function (s, i) { return '<div class="sl' + (i ? "" : " on") + '"' + (i ? ' aria-hidden="true"' : "") + ">" + s.html + "</div>"; }).join("") + "</div>" +
      '<div class="ft"><div class="dots">' + S.map(function (s, i) { return '<button type="button" aria-label="Slide ' + (i + 1) + '"' + (i ? "" : ' class="on"') + "></button>"; }).join("") + '</div><button class="nx" type="button">' + S[0].next + "</button></div>" +
      '<div class="row"><button class="b1" type="button">Start trading perps <span aria-hidden="true">→</span></button><button class="b2" type="button">Not now</button></div></div></div>';
    d.body.appendChild(root);
    // cada imagen aparece cuando termina de cargar; mientras tanto se ve la rejilla azul de fondo
    root.querySelectorAll(".im img").forEach(function (im) { function ok() { im.classList.add("ld"); } if (im.complete && im.naturalWidth) ok(); else { im.addEventListener("load", ok); im.addEventListener("error", function () { im.style.display = "none"; }); } });
    var imgs = root.querySelectorAll(".im img"), sls = root.querySelectorAll(".sl"), dots = root.querySelectorAll(".dots button"), pg = root.querySelector(".pg"), nx = root.querySelector(".nx");
    var cur = 0, last = Date.now(), hold = false, timer = 0;
    function go(i) {
      cur = (i + S.length) % S.length; last = Date.now();
      for (var k = 0; k < S.length; k++) { imgs[k].classList.toggle("on", k === cur); sls[k].classList.toggle("on", k === cur); dots[k].classList.toggle("on", k === cur); }
      for (k = 0; k < S.length; k++) { if (k === cur) sls[k].removeAttribute("aria-hidden"); else sls[k].setAttribute("aria-hidden", "true"); }
      pg.textContent = "0" + (cur + 1) + " / 0" + S.length; nx.innerHTML = S[cur].next;
    }
    function close(open) {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      clearInterval(timer); removeEventListener("keydown", key, true);
      root.classList.remove("on"); setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); }, still ? 0 : 360);
      if (open) {
        if (de.classList.contains("sxh-on")) { var b = d.querySelector('#sxHero [data-sxh="perps"]'); if (b) { b.click(); return; } }
        var t = d.querySelector('#dexTabs [data-tab="perps"]'); if (t) t.click();
      }
    }
    function key(e) {
      if (e.key === "Escape") { e.stopPropagation(); close(false); }
      else if (e.key === "ArrowRight") { go(cur + 1); hold = true; } else if (e.key === "ArrowLeft") { go(cur - 1); hold = true; }
    }
    root.querySelector(".x").addEventListener("click", function () { close(false); });
    root.querySelector(".b2").addEventListener("click", function () { close(false); });
    root.querySelector(".b1").addEventListener("click", function () { close(true); });
    root.addEventListener("click", function (e) { if (e.target === root) close(false); });
    nx.addEventListener("click", function () { go(cur + 1); hold = true; });
    dots.forEach(function (b, i) { b.addEventListener("click", function () { go(i); hold = true; }); });
    addEventListener("keydown", key, true);
    // deslizar con el dedo sobre la tarjeta
    var x0 = null, pc = root.querySelector(".pc");
    pc.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; hold = true; }, { passive: true });
    pc.addEventListener("touchend", function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    pc.addEventListener("mouseenter", function () { hold = true; });
    if (!still) timer = setInterval(function () { if (!hold && !d.hidden && Date.now() - last > 6000) go(cur + 1); }, 500);
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("on"); }); });
    // el foco va a la tarjeta (sin marco visible), asi el teclado empieza dentro del aviso
    pc.setAttribute("tabindex", "-1"); setTimeout(function () { try { pc.focus({ preventScroll: true }); } catch (e) {} }, 400);
  }

  // despues de la intro de carga (si la hay) y con la pagina ya cargada
  var ready = false;
  (function () {
    var mob = innerWidth < 640, list = [mob ? "dex-media/perps-ui-mobile.jpg" : "dex-media/perps-ui-desktop.jpg", "dex-media/perps-ui-form.jpg", "dex-media/perps-ui-chart.jpg"], first = new Image();
    first.onload = first.onerror = function () { ready = true; }; first.src = list[0];
    setTimeout(function () { ready = true; }, 3000);
    for (var i = 1; i < list.length; i++) (new Image()).src = list[i];
  })();
  function wait() {
    if (d.getElementById("sxIn") || !ready) { setTimeout(wait, 200); return; }
    setTimeout(show, 600);
  }
  if (d.readyState === "complete") wait(); else addEventListener("load", wait);
})();
