/* Escenas 3D: vitrina de proyectos, esfera de tecnologías, y cordillera. Sin librerías.
   Cada una trabaja solo mientras está a la vista. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

// Bucle por tiempo real: igual de suave a 60, 144 o 240 Hz. Solo descansa fuera de la pantalla,
// y si el equipo va justo dibuja uno de cada dos cuadros en vez de detenerse.
function loop(el, draw) {
  if (calm) return;
  let turn = 0, last = 0, prev = 0, avg = 8, skip = false;
  const run = (now, id) => {
    if (id !== turn) return;
    requestAnimationFrame((t) => run(t, id));
    avg = lerp(avg, Math.min(60, now - prev), .05); prev = now; skip = avg > 21 && !skip;
    if (skip || now - last < 6) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now; draw(now, dt);
  };
  new IntersectionObserver((l) => { const on = l.at(-1).isIntersecting; turn++; if (on) { const id = turn; requestAnimationFrame((t) => { last = prev = t; run(t, id); }); } }, { rootMargin: "80px" }).observe(el);
}

const idle = window.requestIdleCallback || ((f) => setTimeout(f, 30));
const after = (f) => (document.readyState === "complete" ? idle(f) : addEventListener("load", () => idle(f), { once: true }));

/* ---------- Vitrina: el navegador anima; aquí solo se dice cuál va al centro ---------- */
function stage() {
  const el = $(".stage"); if (!el) return;
  const scenes = $$(".scene", el), stops = $$("[data-stop]", el), n = scenes.length;
  let cur = 0, open = calm;
  const paint = () => {
    scenes.forEach((s, i) => {
      const d = clamp(i - cur, -1, 1), a = open ? Math.abs(d) : 1;
      s.style.setProperty("--d", open ? d : clamp(d + .35, -1, 1)); s.style.setProperty("--a", a);
      s.classList.toggle("on", i === cur); s.inert = i !== cur;
    });
    stops.forEach((b, i) => (i === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  };
  const go = (i) => { cur = (i + n) % n; paint(); dispatchEvent(new CustomEvent("pulso", { detail: { el: $(".dev", scenes[cur]), color: getComputedStyle(scenes[cur]).getPropertyValue("--g") } })); };
  // La barra de la pestaña activa es el reloj: al llenarse pasa al siguiente proyecto
  el.addEventListener("animationend", (ev) => { if (ev.animationName === "avance") go(cur + 1); });
  const hold = $("[data-hold]", el);
  hold.addEventListener("click", () => { const off = el.classList.toggle("quieta"); hold.setAttribute("aria-label", off ? hold.dataset.playT : hold.dataset.stopT); $("i", hold).className = off ? "fas fa-play" : "fas fa-pause"; });
  new IntersectionObserver((l) => el.classList.toggle("viva", l.at(-1).isIntersecting), { threshold: .3 }).observe(el);
  if (!calm) {
    let mx = 0, my = 0, x = 0, y = 0; const devs = $$(".dev", el);
    el.addEventListener("pointermove", (ev) => { if (ev.pointerType === "mouse") { mx = ev.clientX / innerWidth - .5; my = ev.clientY / innerHeight - .5; } });
    el.addEventListener("pointerleave", () => { mx = my = 0; });
    loop(el, (_, dt) => { const k = 1 - Math.exp(-6 * dt); x = lerp(x, mx, k); y = lerp(y, my, k); if (Math.abs(x - mx) + Math.abs(y - my) > .001) devs[cur].style.translate = `${(x * 46).toFixed(1)}px ${(y * 30).toFixed(1)}px`; });
  }
  stops.forEach((b, i) => b.addEventListener("click", () => go(i)));
  $$("[data-step]", el).forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.step)));
  $(".stops", el).addEventListener("keydown", (ev) => { const k = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (k) { go(cur + k); stops[cur].focus(); } });
  let x0 = null, y0 = 0;
  el.addEventListener("pointerdown", (ev) => { x0 = ev.clientX; y0 = ev.clientY; });
  addEventListener("pointerup", (ev) => { if (x0 === null) return; const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1)); });
  addEventListener("pointercancel", () => { x0 = null; });
  el.addEventListener("dragstart", (ev) => ev.preventDefault());
  paint();
  // La laptop se abre cuando la vitrina entra en pantalla
  if (!open) { const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { open = true; paint(); io.disconnect(); } }, { threshold: .35 }); io.observe(el); }
}

const spin = { x: -.15, y: .4 }; // giro que la esfera comparte con el campo de puntos

/* ---------- Esfera de tecnologías, dibujada en un solo lienzo ---------- */
function orb(items) {
  const cv = $(".orb"); if (!cv) return;
  const g = cv.getContext("2d"), lis = $$(".tlist li"), btns = $$("[data-tech]"), cats = $$("[data-cat]"), uses = $(".uses"), N = btns.length;
  const nodes = btns.map((b, i) => {
    const y = 1 - ((i + .5) / N) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996, o = { p: [Math.cos(a) * r, y, Math.sin(a) * r], i, name: b.dataset.tech, c: +lis[i].dataset.c, s: null };
    const img = $("img", b), bake = () => { const c = document.createElement("canvas"); c.width = c.height = 96; const k = c.getContext("2d"); k.beginPath(); k.roundRect(0, 0, 96, 96, 22); k.clip(); k.drawImage(img, 0, 0, 96, 96); o.s = c; if (calm) requestAnimationFrame(draw); };
    // Los iconos se preparan uno a uno en los ratos libres, no de golpe al llegar a la esfera
    const ready = () => idle(bake);
    after(() => { img.loading = "eager"; img.complete && img.naturalWidth ? ready() : img.addEventListener("load", ready, { once: true }); });
    return o;
  });
  let W = 0, D = 1, ay = .4, ax = -.15, vy = .36, grow = calm ? 1 : 0, wait = 0, born = 0, tx = null, cat = -1, pick = null, hover = null, drag = null, moved = 0;
  const size = () => { D = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; cv.width = cv.height = W * D; draw(); };
  function draw() {
    if (!W) return;
    spin.x = ax; spin.y = ay;
    const R = W * .39 * (1 - (1 - grow) ** 3), cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sn = Math.sin(ax), base = W * .118;
    for (const o of nodes) { const [x, y, z] = o.p, z0 = z * cy - x * sy; o.z = y * sn + z0 * cx; const k = 1 + o.z * .1; o.X = W / 2 + (x * cy + z * sy) * R * k; o.Y = W / 2 - (y * cx - z0 * sn) * R * k; o.hot = cat < 0 || o.c === cat; o.f = calm ? +o.hot : lerp(o.f ?? 1, +o.hot, .1); o.g = calm ? +(o.name === pick) : lerp(o.g || 0, +(o.name === pick), .12); o.w = base * (.62 + (o.z + 1) * .27) * (1 + o.g * .35) * (.55 + grow * .45); }
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, W);
    if (grow > 0 && born < N) born += grow < 1 ? 1 : 2;
    for (const o of [...nodes].sort((a, b) => a.z - b.z)) {
      if (!o.s || (!calm && o.i >= born)) continue;
      g.globalAlpha = grow * lerp(.07, lerp(.22, 1, (o.z + 1) / 2), o.f);
      g.drawImage(o.s, o.X - o.w / 2, o.Y - o.w / 2, o.w, o.w);
      if (o.name === pick) { g.globalAlpha = 1; g.strokeStyle = "#90CAF9"; g.lineWidth = 3; g.beginPath(); g.roundRect(o.X - o.w / 2 - 4, o.Y - o.w / 2 - 4, o.w + 8, o.w + 8, o.w * .28); g.stroke(); }
    }
    const h = hover || nodes.find((o) => o.name === pick);
    if (h && h.z > -.3) { g.globalAlpha = 1; g.font = '650 15px "Mona Sans",sans-serif'; const w = g.measureText(h.name).width + 20, x = clamp(h.X - w / 2, 2, W - w - 2), y = Math.min(h.Y + h.w / 2 + 8, W - 30); g.fillStyle = "#E8F1FF"; g.beginPath(); g.roundRect(x, y, w, 28, 8); g.fill(); g.fillStyle = "#062046"; g.fillText(h.name, x + 10, y + 19); }
  }
  const hit = (ev) => { const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top; return nodes.filter((o) => o.hot && o.z > -.1 && Math.abs(o.X - x) < o.w / 2 && Math.abs(o.Y - y) < o.w / 2).sort((a, b) => b.z - a.z)[0] || null; };
  function choose(name) {
    const o = nodes.find((x) => x.name === name); if (!o) return;
    pick = name; wait = 0; btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.tech === name));
    const b = document.createElement("b"), list = items.filter((x) => x.k === "proj" && x.s?.includes(name)), out = [b];
    b.textContent = name;
    if (list.length) { b.textContent = `${name}. ${uses.dataset.used}:`; out.push(...list.map((x) => { const a = document.createElement("a"); a.href = x.u; a.textContent = x.n; return a; })); }
    else { const p = document.createElement("p"); p.textContent = uses.dataset.unused; out.push(p); }
    uses.replaceChildren(...out);
    // La esfera gira hasta dejar la elegida al frente
    const [x, y, z] = o.p, goal = -Math.atan2(x, z); ayTo = ay + Math.atan2(Math.sin(goal - ay), Math.cos(goal - ay)); tx = Math.asin(y); if (calm) { ay = ayTo; ax = tx; draw(); }
  }
  let ayTo = null, at = 0;
  btns.forEach((b) => b.addEventListener("click", () => choose(b.dataset.tech)));
  cats.forEach((b) => b.addEventListener("click", () => {
    cat = +b.dataset.cat; cats.forEach((c) => c.setAttribute("aria-pressed", c === b)); lis.forEach((li) => { li.hidden = cat >= 0 && +li.dataset.c !== cat; });
    if (cat >= 0) { const ys = nodes.filter((o) => o.c === cat).map((o) => o.p[1]); tx = Math.asin(ys.reduce((a, c) => a + c) / ys.length); ayTo = null; vy = 2.2; }
    if (calm) { if (cat >= 0) ax = tx; draw(); }
  }));
  // En el celular se empieza por una categoría, para no abrir con 53 filas
  if (innerWidth <= 860 && !location.hash.startsWith("#t-")) cats[1].click();
  cats.forEach((b) => b.addEventListener("click", () => b.parentElement.scrollTo({ left: b.offsetLeft - innerWidth / 2 + b.offsetWidth / 2, behavior: "smooth" })));
  cv.addEventListener("pointerdown", (ev) => { drag = [ev.clientX, ev.clientY]; at = performance.now(); moved = 0; ayTo = null; });
  addEventListener("pointermove", (ev) => {
    if (!drag) { if (ev.target === cv) { hover = hit(ev); cv.style.cursor = hover ? "pointer" : ""; } else hover = null; return; }
    const now = performance.now(), dx = ev.clientX - drag[0], dy = ev.clientY - drag[1]; drag = [ev.clientX, ev.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    vy = clamp(dx * .006 / Math.max(.004, (now - at) / 1000), -9, 9); at = now; ay += dx * .006; if (ev.pointerType === "mouse") { ax = clamp(ax + dy * .005, -1.2, 1.2); tx = null; }
    if (calm) draw();
  });
  addEventListener("pointerup", (ev) => { if (drag && moved < 8) { const o = hit(ev); if (o) choose(o.name); } drag = null; });
  addEventListener("pointercancel", () => { drag = null; });
  new ResizeObserver(size).observe(cv);
  loop(cv, (now, dt) => {
    grow = Math.min(1, grow + dt / 1.3);
    const k = (v) => 1 - Math.exp(-v * dt);
    if (ayTo !== null) { ay = lerp(ay, ayTo, k(5)); if (Math.abs(ay - ayTo) < .01 && !wait) wait = now + 1800; if (wait && now > wait) { ayTo = null; wait = 0; vy = 0; } } // muestra la elegida y sigue girando
    else if (!drag) { ay += vy * dt; vy = lerp(vy, hover ? .1 : vy < 0 ? -.36 : .36, k(1.6)); }
    if (tx !== null) ax = lerp(ax, tx, k(4)); else if (!drag) ax = lerp(ax, -.15 + Math.sin(now / 2600) * .22, k(.6));
    draw();
  });
  // El buscador llega con #t-Nombre
  const byHash = () => { if (location.hash.startsWith("#t-")) { choose(decodeURIComponent(location.hash.slice(3))); $("#habilidades").scrollIntoView(); } };
  byHash(); addEventListener("hashchange", byHash);
}

/* ---------- Cordillera de puntos (WebGL) en la entrada de las páginas de apoyo ---------- */
function range() {
  const cv = $(".cordillera"); if (!cv) return;
  const opt = { alpha: true, antialias: false, powerPreference: "low-power" };
  // Sin tarjeta gráfica: los puntos quedan fijos y se quitan los adornos continuos, para que lo demás siga fluido
  let gl = cv.getContext("webgl", { ...opt, failIfMajorPerformanceCaveat: true }); const slow = !gl;
  if (slow) { document.documentElement.classList.add("suave"); gl = cv.getContext("webgl", opt); if (!gl) return; }
  const VS = `attribute vec2 p;uniform float t,asp,px,m,s;varying float a;varying float h;
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec4 k=fract(sin(vec4(0.,1.,57.,58.)+dot(i,vec2(1.,57.)))*43758.5453);return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);}
void main(){float z=p.y,x=p.x*(1.2+z*1.6)*2.6;vec2 q=vec2(x*.75+3.,floor(z*63.)/9.*.75);
float r=1.-abs(n(q)*2.-1.);float y=r*r*.95+n(q*2.7)*.3;y*=.35+.65*smoothstep(.0,1.3,abs(x+.2));y+=sin(t*.5+x*1.4+z*8.)*.04;
float fz=floor(z*63.)/9.+.55;float X=(x+m*(.2+z*.5))/(fz*.36+.35),Y=(y*1.15-1.55-s*(1.-z)*.5)/(fz*.36+.35)+.3;
h=y;a=smoothstep(.0,.12,z)*(1.-smoothstep(.62,1.,z));gl_Position=vec4(X/asp*1.1,Y,0.,1.);gl_PointSize=px*mix(2.9,1.4,z);}`;
  const FS = `precision mediump float;varying float a;varying float h;void main(){vec2 d=gl_PointCoord-.5;float k=smoothstep(.5,.1,length(d));vec3 c=mix(vec3(.10,.30,.72),vec3(.56,.79,.98),smoothstep(.35,1.15,h));gl_FragColor=vec4(c,1.)*k*a*mix(.35,1.,smoothstep(.2,1.1,h));}`;
  const pr = gl.createProgram();
  for (const [ty, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
  const C = innerWidth < 860 ? 90 : 190, L = 44, v = new Float32Array(C * L * 2);
  for (let j = 0, k = 0; j < L; j++) for (let i = 0; i < C; i++) { v[k++] = (i / (C - 1)) * 2 - 1; v[k++] = j / (L - 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = (k) => gl.getUniformLocation(pr, k), t = U("t"), asp = U("asp"), px = U("px"), um = U("m"), us = U("s");
  let mx = 0, x = 0, top = 0, sy = scrollY; addEventListener("scroll", () => { sy = scrollY; }, { passive: true }); addEventListener("pointermove", (ev) => { mx = ev.clientX / innerWidth - .5; }, { passive: true });
  const draw = (now, dt = 0) => { x = lerp(x, mx, 1 - Math.exp(-3 * dt)); gl.uniform1f(um, x); gl.uniform1f(us, clamp((sy - top) / innerHeight, -1, 1)); gl.uniform1f(t, now / 1000); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, C * L); };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; top = cv.getBoundingClientRect().top + scrollY; cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); gl.uniform1f(asp, w / h); gl.uniform1f(px, 1); draw(0); };
  new ResizeObserver(size).observe(cv); if (!slow) loop(cv, draw);
}

// Las imágenes grandes se descargan y decodifican en ratos libres, una por una, antes de llegar a ellas
function warm() {
  const list = $$(".face img,.stage img,.end-bg");
  const next = () => { const im = list.shift(); if (im) { im.loading = "eager"; im.decode().catch(() => {}).then(() => idle(next)); } };
  after(next);
}

function land() {
  const cv = $(".campo"); if (cv) import($("script[data-campo]").dataset.campo).then((m) => m.field(cv, spin, calm)).catch((err) => console.error(err));
}

export function start(items) { for (const f of [stage, () => orb(items), range, land, warm]) try { f(); } catch (err) { console.error(err); } }
