/* Portada del DEX (opcion 60): cristal de luz animado en la GPU (WebGL, GLSL ES 1.00) con el
   precio de BTC-USDC en vivo en el chip. La resolucion se ajusta sola segun el equipo para ir fluida;
   la animacion se detiene al entrar al DEX, con la pestana oculta o con "reducir movimiento". */
(function () {
  var root = document.getElementById("sxHero"), html = document.documentElement;
  if (!root) return;
  var MOB = function () { return innerWidth < 700; };
  var KEY = "sx:hero", raf = 0, timer = 0, running = false;

  function enter(tab) {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    root.classList.add("is-out"); running = false; cancelAnimationFrame(raf);
    setTimeout(function () { html.classList.remove("sxh-on"); root.setAttribute("aria-hidden", "true"); clearInterval(timer); }, 460);
    if (tab) { var b = document.querySelector('#dexTabs [data-tab="' + tab + '"]'); if (b) setTimeout(function () { b.click(); }, 80); }
  }
  root.addEventListener("click", function (e) { var t = e.target.closest("[data-sxh]"); if (!t) return; e.preventDefault(); enter(t.getAttribute("data-sxh") === "perps" ? "perps" : null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && html.classList.contains("sxh-on")) enter(null); });
  if (!html.classList.contains("sxh-on")) return;

  /* ---- chip con el precio en vivo (velas de 15 min: ultimo cierre y cambio de 24 h) ---- */
  function fp(p) { var d = p >= 1000 ? 0 : p >= 10 ? 2 : p >= 1 ? 3 : 5; return p.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function price() {
    var now = Date.now();
    return fetch("https://api.hyperliquid.xyz/info", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "candleSnapshot", req: { coin: "BTC", interval: "15m", startTime: now - 100 * 9e5, endTime: now } }) })
      .then(function (r) { return r.json(); }).then(function (a) {
        if (!a || a.length < 2) return; var last = +a[a.length - 1].c, ref = +a[Math.max(0, a.length - 97)].o, ch = (last / ref - 1) * 100, el = root.querySelector(".sxh-tick"); if (!el) return;
        el.querySelector("[data-px]").textContent = fp(last); var c = el.querySelector("[data-ch]"); c.textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2) + "%"; c.className = ch >= 0 ? "up" : "dn"; el.hidden = false;
      }).catch(function () {});
  }
  price(); timer = setInterval(function () { if (html.classList.contains("sxh-on") && !document.hidden) price(); }, 60000);

  /* ---- cristal de luz ---- */
  var FS = [
    "precision highp float;uniform vec2 R;uniform float T,SX;",
    "float node(vec3 p){vec3 q=mod(p+1.,2.)-1.;return length(q)-.12;}",
    "float map(vec3 p){vec3 q=mod(p+1.,2.)-1.;float s=length(q)-.12;float b=min(length(q.yz),min(length(q.xz),length(q.xy)))-.018;return min(s,b);}",
    "void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;uv.x-=SX;",
    "float yw=.55+T*.035,pt=.36+.06*sin(T*.05);vec3 fw=normalize(vec3(sin(yw),pt,cos(yw)));",
    "vec3 ro=vec3(.35+.08*sin(T*.07),.45+.06*sin(T*.05+1.),.2+.08*cos(T*.06));",
    "vec3 rt=normalize(cross(vec3(0,1,0),fw)),up=cross(fw,rt);vec3 rd=normalize(fw*1.3+uv.x*rt+uv.y*up);",
    "float t=0.;vec3 glow=vec3(0);bool hit=false;",
    "for(int i=0;i<110;i++){vec3 p=ro+rd*t;float dn=node(p);float d=map(p);vec3 id=floor((p+1.)*.5);",
    " float pulse=.55+.45*sin(dot(id,vec3(.9,.6,.75))*1.1-T*1.6);",
    " glow+=vec3(.2,.5,1.)*.02*(.6+.9*pulse)/(1.+dn*dn*260.)*exp(-t*.07);if(d<.001){hit=true;break;}t+=d*.92;if(t>38.)break;}",
    "vec3 c=glow*1.2;if(hit){vec3 p=ro+rd*t;vec3 q=mod(p+1.,2.)-1.;bool isN=length(q)<.2;vec2 e=vec2(.002,0.);",
    " vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));",
    " float fr=pow(1.-max(dot(-rd,n),0.),3.);vec3 id=floor((p+1.)*.5);float pulse=.55+.45*sin(dot(id,vec3(.9,.6,.75))*1.1-T*1.6);",
    " vec3 m=isN?(mix(vec3(.03,.16,.75),vec3(.85,.95,1.),fr)*1.6*(.75+.5*pulse)+vec3(.1,.3,1.)*.35*pulse):vec3(.15,.4,1.)*(.5+1.2*fr);c+=m*exp(-t*.1);}",
    "gl_FragColor=vec4(1.-exp(-c*1.4),1.);}"
  ].join("\n");
  var cv = root.querySelector(".sxh-cv"), gl = null, prog = null, uR, uT, uSX, scale = 0, t0 = performance.now(), frames = 0, acc = 0, last = 0;
  var still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function setup() {
    try { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" }) || cv.getContext("experimental-webgl"); } catch (e) { gl = null; }
    if (!gl) { root.classList.add("sxh-nogl"); return false; }
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
    try { prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(prog, 0, "p"); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link"); }
    catch (e) { gl = null; root.classList.add("sxh-nogl"); return false; }
    gl.useProgram(prog); var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    uR = gl.getUniformLocation(prog, "R"); uT = gl.getUniformLocation(prog, "T"); uSX = gl.getUniformLocation(prog, "SX");
    scale = MOB() ? .5 : .7; return true;
  }
  function size() { var W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2) * scale, w = Math.max(2, Math.round(W * d)), h = Math.max(2, Math.round(H * d)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
  function draw(sec) { size(); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, sec); gl.uniform1f(uSX, MOB() ? 0 : -.35); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = 0; return; }
    draw((now - t0) / 1000);
    /* ajuste automatico: si los cuadros tardan mas de ~22 ms se baja la resolucion, si sobran se sube */
    if (last) { acc += now - last; frames++; if (frames === 40) { var avg = acc / frames, mx = MOB() ? .6 : .85; if (avg > 22 && scale > .3) scale = Math.max(.3, scale * .8); else if (avg < 13 && scale < mx) scale = Math.min(mx, scale * 1.1); frames = 0; acc = 0; } }
    last = now;
  }
  if (setup()) { if (still) draw(6); else { running = true; raf = requestAnimationFrame(frame); } }
  addEventListener("resize", function () { if (still && gl) draw(6); });
})();
