/* Portada del DEX (opcion 110): velas reales de BTC-USDC (15m) dibujadas en un canvas
   y pasadas por un bloom de dos niveles en WebGL2. Sin WebGL2 se ve el canvas tal cual. */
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

  /* ---- grafico (canvas 2D) ---- */
  function draw(g, W, H, all) {
    var cs = all.slice(-90), mob = MOB(), x0 = mob ? 10 : W * .4, x1 = W - (mob ? 10 : 50), y0 = mob ? 150 : 150, y1 = mob ? W * 1.1 : H - 170;
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    var bg = g.createRadialGradient((x0 + x1) / 2, (y0 + y1) / 2, 0, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * .7); bg.addColorStop(0, "rgba(26,80,200,.18)"); bg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(120,160,255,.07)"; g.lineWidth = 1;
    for (var i = 0; i <= 6; i++) { var yy = y0 + (y1 - y0) * i / 6; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke(); }
    for (var j = 0; j <= 9; j++) { var xx = x0 + (x1 - x0) * j / 9; g.beginPath(); g.moveTo(xx, y0); g.lineTo(xx, y1); g.stroke(); }
    if (!cs.length) return;
    var mn = Math.min.apply(null, cs.map(function (k) { return k.l; })), mx = Math.max.apply(null, cs.map(function (k) { return k.h; })), bw = (x1 - x0) / cs.length, Y = function (v) { return y0 + (mx - v) / ((mx - mn) || 1) * (y1 - y0); };
    var vmax = Math.max.apply(null, cs.map(function (k) { return k.v; })) || 1;
    g.globalCompositeOperation = "lighter";
    cs.forEach(function (k, i) { var x = x0 + i * bw + bw / 2, col = k.c >= k.o ? "14,203,129" : "246,70,93", vh = (k.v / vmax) * (y1 - y0) * .18;
      g.fillStyle = "rgba(" + col + ",.18)"; g.fillRect(x - bw * .34, y1 - vh, bw * .68, vh);
      g.strokeStyle = "rgba(" + col + ",.9)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, Y(k.h)); g.lineTo(x, Y(k.l)); g.stroke();
      g.fillStyle = "rgba(" + col + ",.95)"; g.fillRect(x - bw * .34, Math.min(Y(k.o), Y(k.c)), bw * .68, Math.max(1.5, Math.abs(Y(k.o) - Y(k.c)))); });
    function ma(n, col) { g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); var st = false; cs.forEach(function (k, i) { if (i < n - 1) return; var s = 0; for (var q = i - n + 1; q <= i; q++) s += cs[q].c; var x = x0 + i * bw + bw / 2, y = Y(s / n); if (st) g.lineTo(x, y); else { g.moveTo(x, y); st = true; } }); g.stroke(); }
    ma(7, "rgba(255,200,90,.85)"); ma(25, "rgba(200,120,255,.85)");
    var last = cs[cs.length - 1], ly = Y(last.c); g.setLineDash([4, 5]); g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, ly); g.lineTo(x1, ly); g.stroke(); g.setLineDash([]);
    g.globalCompositeOperation = "source-over"; g.fillStyle = last.c >= last.o ? "#0ecb81" : "#f6465d"; g.fillRect(x1 - 92, ly - 11, 92, 22);
    g.font = '600 12px "SxH Mono", monospace'; g.fillStyle = "#fff"; g.textAlign = "center"; g.fillText(fp(last.c), x1 - 46, ly + 4);
    g.textAlign = "left"; g.font = '500 11px "SxH Mono", monospace'; g.fillStyle = "rgba(200,215,240,.8)"; g.fillText("BTC-USDC · PERPETUAL · 15M", x0, y0 - 18);
    g.fillStyle = "rgba(255,200,90,.9)"; g.fillText("MA(7)", x0 + 240, y0 - 18); g.fillStyle = "rgba(200,120,255,.9)"; g.fillText("MA(25)", x0 + 300, y0 - 18);
  }

  /* ---- bloom (WebGL2) ---- */
  var HEAD = "#version 300 es\nprecision highp float;\n";
  var COPY = "uniform sampler2D S;uniform vec2 R;uniform float K;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec3 c=texture(S,vec2(uv.x,1.-uv.y)).rgb;O=vec4(pow(c,vec3(2.2))*K,1.);}";
  var BRIGHT = "uniform sampler2D S;uniform vec2 R;uniform float K;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec2 px=.5/R;vec3 c=texture(S,uv-px).rgb+texture(S,uv+vec2(px.x,-px.y)).rgb+texture(S,uv+vec2(-px.x,px.y)).rgb+texture(S,uv+px).rgb;c*=.25*K;float l=max(c.r,max(c.g,c.b));float k=clamp(l-1.,0.,1.);c*=(k*k*.5+max(l-1.5,0.))/max(l,1e-4);O=vec4(c,1.);}";
  var BLUR = "uniform sampler2D S;uniform vec2 R,D;out vec4 O;void main(){vec2 uv=gl_FragCoord.xy/R;vec3 c=texture(S,uv).rgb*.227;c+=(texture(S,uv+D*1.3846).rgb+texture(S,uv-D*1.3846).rgb)*.3162;c+=(texture(S,uv+D*3.2308).rgb+texture(S,uv-D*3.2308).rgb)*.0703;O=vec4(c,1.);}";
  var POST = "uniform sampler2D S,B1,B2;uniform vec2 R;uniform vec4 P;out vec4 O;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}" +
    "void main(){vec2 uv=gl_FragCoord.xy/R;vec2 dc=uv-.5;float ca=P.w*dot(dc,dc);vec3 c=vec3(texture(S,uv+dc*ca).r,texture(S,uv).g,texture(S,uv-dc*ca).b)*P.x;c+=texture(B1,uv).rgb*P.y+texture(B2,uv).rgb*P.z;c=aces(c);c*=1.-.35*pow(length(dc*vec2(1.,.8))*1.25,2.2);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+7.)-.5)*.02;O=vec4(c,1.);}";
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
  var cv = root.querySelector(".sxh-cv"), data = [], timer = 0, useGL = null, c2 = document.createElement("canvas");
  function render() {
    var box = root.querySelector(".sxh-in"), W = box.clientWidth, H = box.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
    var w = Math.round(W * d), h = Math.round(H * d); if (!w || !h) return;
    if (useGL === null) useGL = glInit(cv);
    var target = useGL ? c2 : cv; target.width = w; target.height = h; cv.width = w; cv.height = h;
    var g = target.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); draw(g, W, H, data);
    if (useGL) { try { bloom(c2, w, h); } catch (e) { useGL = false; render(); } }
  }
  function tick(all) {
    var el = root.querySelector(".sxh-tick"); if (!el || all.length < 2) return;
    var last = all[all.length - 1], ref = all[Math.max(0, all.length - 97)], ch = (last.c / ref.o - 1) * 100;
    el.querySelector("[data-px]").textContent = fp(last.c); var c = el.querySelector("[data-ch]"); c.textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2) + "%"; c.className = ch >= 0 ? "up" : "dn"; el.hidden = false;
  }
  function load() { return candles().then(function (a) { if (a && a.length) { data = a; tick(a); render(); } }).catch(function () {}); }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { render(); load(); });
  timer = setInterval(function () { if (html.classList.contains("sxh-on") && !document.hidden) load(); }, 60000);
  var rt = 0; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (html.classList.contains("sxh-on")) render(); }, 150); });
})();
