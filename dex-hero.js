/* Portada del DEX (opcion 106): centro de control con velas reales de BTC-USDC (15m) y el libro de
   ordenes en vivo, dibujado en un canvas y pasado por un bloom de dos niveles en WebGL2 que conserva
   la saturacion del color. Sin WebGL2 se ve el canvas tal cual. */
(function () {
  var root = document.getElementById("sxHero"), html = document.documentElement;
  if (!root) return;
  var MOB = function () { return innerWidth < 700; };
  var KEY = "sx:hero";

  function enter(tab) {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    root.classList.add("is-out");
    setTimeout(function () { html.classList.remove("sxh-on"); root.setAttribute("aria-hidden", "true"); clearInterval(timer); }, 460);
    if (tab) { var b = document.querySelector('#dexTabs [data-tab="' + tab + '"]'); if (b) setTimeout(function () { b.click(); }, 80); }
  }
  root.addEventListener("click", function (e) { var t = e.target.closest("[data-sxh]"); if (!t) return; e.preventDefault(); enter(t.getAttribute("data-sxh") === "perps" ? "perps" : null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && html.classList.contains("sxh-on")) enter(null); });
  if (!html.classList.contains("sxh-on")) return;

  function fp(p) { var d = p >= 1000 ? 0 : p >= 10 ? 2 : p >= 1 ? 3 : 5; return p.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function candles() {
    var now = Date.now();
    return fetch("https://api.hyperliquid.xyz/info", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "candleSnapshot", req: { coin: "BTC", interval: "15m", startTime: now - 100 * 9e5, endTime: now } }) })
      .then(function (r) { return r.json(); }).then(function (a) { return a.map(function (k) { return { o: +k.o, h: +k.h, l: +k.l, c: +k.c, v: +k.v }; }); });
  }
  function book() {
    return fetch("https://api.hyperliquid.xyz/info", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "l2Book", coin: "BTC" }) })
      .then(function (r) { return r.json(); }).then(function (b) { return b && b.levels ? b : null; }).catch(function () { return null; });
  }
  var UP = "0,232,150", DN = "255,46,86";
  /* geometria del HUD: en movil queda debajo del chip de precio y deja los botones a la vista */
  function geo(W, H) { if (MOB()) { var sh = innerHeight < 640, R = Math.min(W * .33, 140, innerHeight * .19); return { cx: W * .5, cy: (sh ? 112 : 128) + R * 1.12, R: R }; } var R2 = Math.min(W, H) * .32; return { cx: W * .69, cy: H * .53, R: R2 }; }
  function glowArc(g, x, y, r, col, w, a0, a1) { [[w * 5, .08], [w * 2, .3], [w, 1]].forEach(function (q) { g.strokeStyle = "rgba(" + col + "," + q[1] + ")"; g.lineWidth = q[0]; g.beginPath(); g.arc(x, y, r, a0 || 0, a1 == null ? 7 : a1); g.stroke(); }); }

  /* ---- HUD (canvas 2D) ---- */
  function draw(g, W, H, all, ob) {
    var G = geo(W, H), cx = G.cx, cy = G.cy, R = G.R, mob = MOB(), cs = all.slice(-64);
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
    var bg = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6); bg.addColorStop(0, "rgba(26,102,255,.16)"); bg.addColorStop(1, "rgba(26,102,255,0)"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (var k = 0; k < 144; k++) { var an = k / 144 * 6.283, l = k % 12 ? 5 : 13; g.strokeStyle = "rgba(120,170,255," + (k % 12 ? .3 : .8) + ")"; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + Math.cos(an) * R * 1.1, cy + Math.sin(an) * R * 1.1); g.lineTo(cx + Math.cos(an) * (R * 1.1 + l), cy + Math.sin(an) * (R * 1.1 + l)); g.stroke(); }
    glowArc(g, cx, cy, R, "70,140,255", 2, -2.4, 1.2); glowArc(g, cx, cy, R * 1.03, "255,255,255", 1, 3.8, 4.4);
    if (ob) { var bids = ob.levels[0].slice(0, 12), asks = ob.levels[1].slice(0, 12), mx = Math.max.apply(null, bids.concat(asks).map(function (q) { return +q.sz; })) || 1, bl = mob ? 3 : 4;
      bids.forEach(function (q, i) { var a0 = 1.75 + i * .07, ln = R * .1 * (+q.sz / mx) + 3; g.strokeStyle = "rgba(" + UP + ",1)"; g.lineWidth = bl; g.beginPath(); g.moveTo(cx + Math.cos(a0) * R * .88, cy + Math.sin(a0) * R * .88); g.lineTo(cx + Math.cos(a0) * (R * .88 - ln), cy + Math.sin(a0) * (R * .88 - ln)); g.stroke(); });
      asks.forEach(function (q, i) { var a0 = 1.39 - i * .07, ln = R * .1 * (+q.sz / mx) + 3; g.strokeStyle = "rgba(" + DN + ",1)"; g.lineWidth = bl; g.beginPath(); g.moveTo(cx + Math.cos(a0) * R * .88, cy + Math.sin(a0) * R * .88); g.lineTo(cx + Math.cos(a0) * (R * .88 - ln), cy + Math.sin(a0) * (R * .88 - ln)); g.stroke(); }); }
    if (cs.length) {
      var mn = Math.min.apply(null, cs.map(function (q) { return q.l; })), mxp = Math.max.apply(null, cs.map(function (q) { return q.h; })), x0 = cx - R * .66, wch = R * 1.32, y0 = cy + R * .03, hch = R * .58, bw = wch / cs.length, Y = function (v) { return y0 + (mxp - v) / ((mxp - mn) || 1) * hch - hch * .5; };
      g.save(); g.beginPath(); g.arc(cx, cy, R * .8, 0, 7); g.clip();
      cs.forEach(function (q, i) { var x = x0 + i * bw + bw / 2, col = q.c >= q.o ? UP : DN; g.strokeStyle = "rgba(" + col + ",1)"; g.lineWidth = mob ? 1 : 1.2; g.beginPath(); g.moveTo(x, Y(q.h)); g.lineTo(x, Y(q.l)); g.stroke();
        g.fillStyle = "rgba(" + col + ",1)"; g.fillRect(x - bw * .34, Math.min(Y(q.o), Y(q.c)), bw * .68, Math.max(1.2, Math.abs(Y(q.o) - Y(q.c)))); });
      var last = cs[cs.length - 1], ly = Y(last.c); g.setLineDash([3, 4]); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ly); g.lineTo(x0 + wch, ly); g.stroke(); g.setLineDash([]); g.restore();
      g.globalCompositeOperation = "source-over"; g.textAlign = "center"; g.fillStyle = "#fff"; g.font = "600 " + (mob ? 24 : Math.round(R * .105)) + 'px "SxH Mono", monospace'; g.fillText(fp(last.c), cx, cy - R * .36);
    }
    g.globalCompositeOperation = "source-over"; g.textAlign = "center"; var fs = mob ? 9 : 11; g.font = "500 " + fs + 'px "SxH Mono", monospace'; g.fillStyle = "rgba(180,200,230,.85)";
    g.fillText("BTC-USDC · PERPETUAL · 15M", cx, cy - R * .56); g.fillText("170+ MARKETS  ·  UP TO 40X", cx, cy + R * .47);
    g.fillStyle = "rgba(" + UP + ",1)"; g.fillText("BIDS", cx - R * .34, cy + R * .6); g.fillStyle = "rgba(" + DN + ",1)"; g.fillText("ASKS", cx + R * .34, cy + R * .6);
    if (mob) { var nv = root.querySelector(".sxh-nav"); root.style.setProperty("--sxh-mtop", Math.max(0, Math.round(cy + R * 1.1 + 14 - (nv ? nv.offsetHeight : 66))) + "px"); }
  }

  /* ---- bloom (WebGL2) ---- */
  var HEAD = "#version 300 es\nprecision highp float;\n";
  var COPY = "uniform sampler2D S;uniform vec2 R;uniform float K;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec3 c=texture(S,vec2(uv.x,1.-uv.y)).rgb;O=vec4(pow(c,vec3(2.2))*K,1.);}";
  var BRIGHT = "uniform sampler2D S;uniform vec2 R;uniform float K;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec2 px=.5/R;vec3 c=texture(S,uv-px).rgb+texture(S,uv+vec2(px.x,-px.y)).rgb+texture(S,uv+vec2(-px.x,px.y)).rgb+texture(S,uv+px).rgb;c*=.25*K;float l=max(c.r,max(c.g,c.b));float k=clamp(l-1.,0.,1.);c*=(k*k*.5+max(l-1.5,0.))/max(l,1e-4);O=vec4(c,1.);}";
  var BLUR = "uniform sampler2D S;uniform vec2 R,D;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec3 c=texture(S,uv).rgb*.227;c+=(texture(S,uv+D*1.3846).rgb+texture(S,uv-D*1.3846).rgb)*.3162;c+=(texture(S,uv+D*3.2308).rgb+texture(S,uv-D*3.2308).rgb)*.0703;O=vec4(c,1.);}";
  var POST = "uniform sampler2D S,B1,B2;uniform vec2 R;uniform vec4 P;out vec4 O;float aces(float x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}vec3 tm(vec3 c){float L=max(c.r,max(c.g,c.b));vec3 t=c*(aces(L)/max(L,1e-4));float y=dot(t,vec3(.2126,.7152,.0722));return clamp(mix(vec3(y),t,1.15),0.,1.);}float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}" +
    "void main(){vec2 uv=gl_FragCoord.xy/R;vec2 dc=uv-.5;float ca=P.w*dot(dc,dc);vec3 c=vec3(texture(S,uv+dc*ca).r,texture(S,uv).g,texture(S,uv-dc*ca).b)*P.x;c+=texture(B1,uv).rgb*P.y+texture(B2,uv).rgb*P.z;c=tm(c);c*=1.-.35*pow(length(dc*vec2(1.,.8))*1.25,2.2);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+7.)-.5)*.02;O=vec4(c,1.);}";
  var gl = null, FL = false, progs = null;
  function glInit(cv) {
    try { gl = cv.getContext("webgl2", { antialias: false, alpha: false }); } catch (e) { gl = null; }
    if (!gl) return false; FL = !!gl.getExtension("EXT_color_buffer_float");
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    function prog(fs) { var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, HEAD + "in vec2 p;void main(){gl_Position=vec4(p,0,1);}")); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, HEAD + fs)); gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); return p; }
    try { progs = { copy: prog(COPY), bright: prog(BRIGHT), blur: prog(BLUR), post: prog(POST) }; } catch (e) { gl = null; return false; }
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    return true;
  }
  var fbs = [];
  function fbo(w, h) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (FL) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); var o = { t: t, f: f, w: w, h: h }; fbs.push(o); return o; }
  function pass(p, tg, w, h, set) { gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, tg ? tg.f : null); gl.viewport(0, 0, w, h); var u = function (n) { return gl.getUniformLocation(p, n); }; gl.uniform2f(u("R"), w, h); set(u); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function tex(unit, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); }
  function bloom(src, W, H) {
    fbs.forEach(function (o) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); }); fbs = [];
    var K = FL ? 1 : 8, sc = fbo(W, H), b1 = fbo(W >> 2, H >> 2), b1b = fbo(W >> 2, H >> 2), b2 = fbo(W >> 4, H >> 4), b2b = fbo(W >> 4, H >> 4);
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    tex(0, t); pass(progs.copy, sc, W, H, function (u) { gl.uniform1i(u("S"), 0); gl.uniform1f(u("K"), 2.1 / K); });
    tex(0, sc.t); pass(progs.bright, b1, b1.w, b1.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform1f(u("K"), K); });
    for (var i = 0; i < 3; i++) { tex(0, b1.t); pass(progs.blur, b1b, b1.w, b1.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform2f(u("D"), (1.5 + i) / b1.w, 0); }); tex(0, b1b.t); pass(progs.blur, b1, b1.w, b1.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform2f(u("D"), 0, (1.5 + i) / b1.h); }); }
    tex(0, b1.t); pass(progs.bright, b2, b2.w, b2.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform1f(u("K"), 1); });
    for (var j = 0; j < 3; j++) { tex(0, b2.t); pass(progs.blur, b2b, b2.w, b2.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform2f(u("D"), (1.5 + j) / b2.w, 0); }); tex(0, b2b.t); pass(progs.blur, b2, b2.w, b2.h, function (u) { gl.uniform1i(u("S"), 0); gl.uniform2f(u("D"), 0, (1.5 + j) / b2.h); }); }
    tex(0, sc.t); tex(1, b1.t); tex(2, b2.t); pass(progs.post, null, W, H, function (u) { gl.uniform1i(u("S"), 0); gl.uniform1i(u("B1"), 1); gl.uniform1i(u("B2"), 2); gl.uniform4f(u("P"), K, .8 * .22, .7 * .2, .012); });
    gl.deleteTexture(t);
  }

  /* ---- montaje ---- */
  var cv = root.querySelector(".sxh-cv"), data = [], ob = null, timer = 0, useGL = null, c2 = document.createElement("canvas");
  function render() {
    var box = root.querySelector(".sxh-in"), W = box.clientWidth, H = box.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    var w = Math.round(W * d), h = Math.round(H * d); if (!w || !h) return;
    if (useGL === null) useGL = glInit(cv);
    var target = useGL ? c2 : cv; target.width = w; target.height = h; cv.width = w; cv.height = h;
    var g = target.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); draw(g, W, H, data, ob);
    if (useGL) { try { bloom(c2, w, h); } catch (e) { useGL = false; render(); } }
  }
  function tick(all) {
    var el = root.querySelector(".sxh-tick"); if (!el || all.length < 2) return;
    var last = all[all.length - 1], ref = all[Math.max(0, all.length - 97)], ch = (last.c / ref.o - 1) * 100;
    el.querySelector("[data-px]").textContent = fp(last.c); var c = el.querySelector("[data-ch]"); c.textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2) + "%"; c.className = ch >= 0 ? "up" : "dn"; el.hidden = false;
  }
  function load() { return Promise.all([candles().catch(function () { return []; }), book()]).then(function (r) { if (r[0] && r[0].length) { data = r[0]; tick(r[0]); } if (r[1]) ob = r[1]; render(); }); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { render(); load(); });
  timer = setInterval(function () { if (html.classList.contains("sxh-on") && !document.hidden) load(); }, 60000);
  var rt = 0; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (html.classList.contains("sxh-on")) render(); }, 150); });
})();
