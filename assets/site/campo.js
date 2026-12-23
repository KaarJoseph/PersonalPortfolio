/* El campo: un solo lienzo de puntos que recorre la landing y se transforma en cada sección.
   0 cordillera, 1 esfera, 2 río, 3 anillo del proyecto, 4 Ecuador.
   Todo el movimiento ocurre en la tarjeta gráfica; aquí solo se dice qué forma toca y dónde. */
const $ = (s) => document.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;

const VS = `attribute vec2 p;attribute vec4 e;attribute vec2 m;
uniform float t,D,k,ia,ib,yo,al,sx,pu;uniform vec2 R,mo,rot,pc;uniform vec3 orb,ring,map,glow;
varying vec4 col;
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec4 q=fract(sin(vec4(0.,1.,57.,58.)+dot(i,vec2(1.,57.)))*43758.5453);return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
// Cada forma devuelve xy en pixeles, tamaño y brillo
vec4 land(){float z=p.y,x=p.x*(1.2+z*1.6)*2.6;vec2 q=vec2(x*.75+3.,floor(z*63.)/9.*.75);
 float r=1.-abs(n(q)*2.-1.);float y=r*r*.95+n(q*2.7)*.3;y*=.35+.65*smoothstep(.0,1.3,abs(x+.2));y+=sin(t*.5+x*1.4+z*8.)*.04;
 float fz=floor(z*63.)/9.+.55;float X=(x+sx*(.2+z*.5))/(fz*.36+.35),Y=(y*1.15-1.55)/(fz*.36+.35)+.3;
 float a=smoothstep(.0,.12,z)*(1.-smoothstep(.62,1.,z))*mix(.35,1.,smoothstep(.2,1.1,y));
 return vec4((X/(R.x/R.y)*1.1*.5+.5)*R.x,(.5-Y*.5)*R.y+yo,mix(4.2,1.9,z),min(1.,a*1.5));}
vec4 ball(){vec3 v=e.xyz*(1.+.05*sin(t*1.3+e.w*40.));float c=cos(rot.x),s=sin(rot.x),cx=cos(rot.y),sn=sin(rot.y);
 float z=v.z*c-v.x*s;vec3 w=vec3(v.x*c+v.z*s,v.y*cx-z*sn,v.y*sn+z*cx);
 return vec4(orb.xy+vec2(w.x,-w.y)*orb.z*(1.+w.z*.1),1.5+(w.z+1.)*.8,.12+.7*pow((w.z+1.)*.5,1.6));}
vec4 river(){float u=fract(p.x*.5+.5+t*.012*(.6+e.w)),x=u*2.-1.,l=p.y-.5;
 float b=.35+.65*(.5+.5*sin(x*2.6+t*.22));float y=sin(x*2.4+t*.3)*.17+l*b*.62+sin(x*7.+l*9.+t*.6)*.018;
 return vec4((x*.56+.5)*R.x,(.52+y)*R.y,1.4+pow(e.w,4.)*3.4,(.3+.7*e.w*b)*smoothstep(1.,.8,abs(x)));}
vec4 halo(){float r=1.+pow(e.w,1.7)*.75,a=p.x*3.1416+t*.32/r,z=sin(a)*r;
 vec2 q=vec2(cos(a)*r,z*.3+(p.y-.5)*.07);q=mat2(.978,-.208,.208,.978)*q;
 return vec4(ring.xy+q*ring.z,1.6+(z+1.8)*.8+pow(e.w,9.)*2.5,(.42+.75*(z*.28+.5))*(1.15-pow(e.w,1.7)));}
vec4 ecu(){return vec4(map.xy+m*map.z+vec2(sin(t+e.w*30.),cos(t*.9+e.w*50.))*.7,1.5+e.w*1.1,.35+.55*n(m*.09+t*.12));}
vec4 form(float i){return i<.5?land():i<1.5?ball():i<2.5?river():i<3.5?halo():ecu();}
vec3 tint(float i,vec4 f){vec3 a=vec3(.13,.36,.80),b=vec3(.58,.81,1.);return i>2.5&&i<3.5?mix(glow,vec3(1.),e.w*.35):mix(a,b,smoothstep(.15,.85,f.w));}
void main(){vec4 A=form(ia),B=A;vec3 c=tint(ia,A);float q=0.;
 if(k>.001){B=form(ib);q=clamp(k*1.7-e.w*.7,0.,1.);q=q*q*(3.-2.*q);c=mix(c,tint(ib,B),q);}
 vec4 f=mix(A,B,q);float h=sin(q*3.1416),g=e.w*43.;f.xy+=vec2(cos(g+t*.7),sin(g*1.7+t*.6))*h*(30.+110.*e.w);
 vec2 d=f.xy-mo;float s=exp(-dot(d,d)/16000.);f.xy+=normalize(d+.001)*s*34.;
 d=f.xy-pc;float w=length(d)-pu*R.x*.75;w=exp(-w*w/9000.)*(1.-pu);f.xy+=normalize(d+.001)*w*30.;
 gl_Position=vec4(f.x/R.x*2.-1.,1.-f.y/R.y*2.,0.,1.);gl_PointSize=(f.z+w*1.6+s*.8)*D;
 col=vec4(c,clamp((f.w+w*.5+s*.3)*al,0.,1.));}`;
const FS = `precision mediump float;varying vec4 col;void main(){float a=smoothstep(.5,.12,length(gl_PointCoord-.5))*col.a;gl_FragColor=vec4(col.rgb*a,a);}`;

// Ecuador en puntos: un cuarto dibuja la frontera y el resto llena el país
function country(N) {
  const d = $(".land")?.getAttribute("d"), out = new Float32Array(N * 2); if (!d) return out;
  const v = d.match(/-?[\d.]+/g).map(Number), pts = []; for (let i = 0; i < v.length; i += 2) pts.push([v[i], v[i + 1]]);
  const seg = pts.map((a, i) => { const b = pts[(i + 1) % pts.length]; return [a, b, Math.hypot(b[0] - a[0], b[1] - a[1])]; }), total = seg.reduce((s, x) => s + x[2], 0);
  const E = N >> 2; let j = 0, acc = 0;
  for (let i = 0; i < E; i++) { const g = (i / E) * total; while (j < seg.length - 1 && acc + seg[j][2] < g) acc += seg[j++][2]; const [a, b, l] = seg[j], f = l ? clamp((g - acc) / l) : 0; out[i * 2] = lerp(a[0], b[0], f); out[i * 2 + 1] = lerp(a[1], b[1], f); }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const g = document.createElement("canvas").getContext("2d"), path = new Path2D(d);
  for (let i = E; i < N;) { const x = lerp(x0, x1, Math.random()), y = lerp(y0, y1, Math.random()); if (g.isPointInPath(path, x, y)) { out[i * 2] = x; out[i * 2 + 1] = y; i++; } }
  return out;
}

export function field(cv, spin, calm) {
  const opt = { alpha: true, antialias: false, powerPreference: "low-power" }, root = document.documentElement;
  let gl = cv.getContext("webgl", { ...opt, failIfMajorPerformanceCaveat: true }); const still = calm || !gl;
  if (!gl) { root.classList.add("suave"); gl = cv.getContext("webgl", opt); if (!gl) return; }
  const pr = gl.createProgram();
  for (const [ty, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return; } gl.useProgram(pr);

  const small = innerWidth < 860, C = small ? 90 : 200, L = 44, N = C * L, order = [...Array(N).keys()];
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } // barajados: se puede dibujar menos sin dejar huecos
  const p = new Float32Array(N * 2), e = new Float32Array(N * 4);
  order.forEach((q, i) => {
    p[i * 2] = ((q % C) / (C - 1)) * 2 - 1; p[i * 2 + 1] = Math.floor(q / C) / (L - 1);
    const y = 1 - ((q + .5) / N) * 2, r = Math.sqrt(1 - y * y), a = q * 2.39996; e.set([Math.cos(a) * r, y, Math.sin(a) * r, Math.random()], i * 4);
  });
  const land = still ? new Float32Array(N * 2) : country(N), m = new Float32Array(N * 2); order.forEach((q, i) => { m[i * 2] = land[q * 2]; m[i * 2 + 1] = land[q * 2 + 1]; });
  for (const [name, data, size] of [["p", p, 2], ["e", e, 4], ["m", m, 2]]) { const at = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = Object.fromEntries("t D k ia ib yo al sx pu R mo rot pc orb ring map glow".split(" ").map((x) => [x, gl.getUniformLocation(pr, x)]));

  let W = 1, H = 1, D = 1, steps = [], from = 0, to = 0, count = N;
  const el = { about: $(".about"), orb: $(".orb"), skills: $(".skills"), path: $(".path"), stage: $(".stage"), brief: $(".brief"), cities: $(".cities"), svg: $(".cities svg"), end: $(".contact") };
  const box = (x) => { let y = 0, n = x; while (n) { y += n.offsetTop; n = n.offsetParent; } return [y, y + x.offsetHeight]; }; // sin contar las transformaciones
  // En qué tramo de la página cada forma está completa; entre tramos se transforma
  const measure = () => {
    W = innerWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, 1.5); cv.width = W * D; cv.height = H * D; gl.viewport(0, 0, cv.width, cv.height);
    const [a0, s1] = box(el.about), [k0, k1] = box(el.skills), [f0, f1] = box(el.path), [g0, g1] = box(el.stage), [b0, b1] = box(el.brief), [c0] = box(el.cities), [z0] = box(el.end);
    steps = [[0, -1e9, s1 - H * .95], [1, k0 - H * .3, k1 - H * .75], [2, f0 - H * .3, f1 - H * .95], [3, g0 - H * .28, g1 - H * .65], [2, b0 - H * .3, b1 - H * .95], [4, c0 - H * .4, 1e9]];
    steps.forEach((s, i) => { if (i) s[1] = Math.max(s[1], steps[i - 1][2] + 80); s[2] = Math.max(s[2], s[1]); });
    from = a0; to = z0;
  };
  const target = (y) => { for (let i = 0; i < steps.length; i++) { if (y <= steps[i][2]) return y >= steps[i][1] ? i : i - 1 + (y - steps[i - 1][2]) / (steps[i][1] - steps[i - 1][2]); } return steps.length - 1; };
  const hex = (h) => { const n = parseInt(h.trim().slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

  let g = 0, mx = -1e4, my = -1e4, cx = -1e4, cy = -1e4, sx = 0, pu = 1, pc = [0, 0], glow = [.3, .56, 1], want = glow, slow = 0;
  const power = [1, .85, .72, 1, .6, 1];
  const draw = (now, dt) => {
    const y = scrollY; if (y + H < from || y > to) { cv.style.visibility = "hidden"; return; } cv.style.visibility = "";
    const goal = target(y); g = lerp(g, goal, 1 - Math.exp(-5.5 * dt)); if (Math.abs(g - goal) < .0005) g = goal;
    const i = Math.min(Math.floor(g), steps.length - 1), k = g - i, j = Math.min(i + 1, steps.length - 1), a = steps[i][0], b = steps[j][0], use = (s) => a === s || (k > 0 && b === s);
    const ease = 1 - Math.exp(-9 * dt); cx = mx < -999 ? mx : cx < -999 ? mx : lerp(cx, mx, ease); cy = my < -999 ? my : cy < -999 ? my : lerp(cy, my, ease);
    sx = lerp(sx, mx < -999 ? 0 : mx / W - .5, 1 - Math.exp(-3 * dt)); pu = Math.min(1, pu + dt / 1.5); glow = glow.map((v, n) => lerp(v, want[n], 1 - Math.exp(-3 * dt)));
    if (use(1)) { const r = el.orb.getBoundingClientRect(); gl.uniform3f(U.orb, r.left + r.width / 2, r.top + r.height / 2, r.width * .5); }
    if (use(3)) { const r = (el.stage.querySelector(".scene.on .dev") || el.stage).getBoundingClientRect(); gl.uniform3f(U.ring, r.left + r.width / 2, r.top + r.height / 2, Math.min(r.width * .56, 430)); }
    if (use(4)) { const r = el.svg.getBoundingClientRect(), vb = el.svg.viewBox.baseVal, s = r.width / vb.width; gl.uniform3f(U.map, r.left - vb.x * s, r.top - vb.y * s, s); }
    gl.uniform1f(U.al, lerp(power[i], power[j], k)); gl.uniform1f(U.yo, Math.max(0, from - y));
    gl.uniform1f(U.t, now / 1000); gl.uniform1f(U.D, D); gl.uniform1f(U.k, k); gl.uniform1f(U.ia, a); gl.uniform1f(U.ib, b); gl.uniform1f(U.sx, sx); gl.uniform1f(U.pu, pu);
    gl.uniform2f(U.R, W, H); gl.uniform2f(U.mo, cx, cy); gl.uniform2f(U.rot, spin.y, spin.x); gl.uniform2f(U.pc, ...pc); gl.uniform3f(U.glow, ...glow);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, count);
  };

  // Sin tarjeta gráfica o con movimiento reducido: la cordillera queda quieta en su sitio
  if (still) {
    const freeze = () => { cv.style.position = "absolute"; measure(); cv.style.top = from + "px"; from = 0; to = 1e9; steps = [[0, -1e9, 1e9]]; draw(0, 1); };
    freeze(); addEventListener("resize", freeze); return;
  }
  measure(); new ResizeObserver(measure).observe(document.body); addEventListener("resize", measure);
  root.classList.add("puntos");
  addEventListener("pointermove", (ev) => { if (ev.pointerType === "mouse") { mx = ev.clientX; my = ev.clientY; } }, { passive: true });
  root.addEventListener("pointerleave", () => { mx = my = -1e4; });
  // Una onda recorre los puntos al cambiar de proyecto
  addEventListener("pulso", (ev) => { const r = ev.detail.el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; pc = [r.left + r.width / 2, r.top + r.height / 2]; pu = 0; if (ev.detail.color) want = hex(ev.detail.color); });
  const first = $(".scene.on"); if (first) want = hex(getComputedStyle(first).getPropertyValue("--g"));
  g = target(scrollY);
  let last = performance.now();
  const run = (now) => {
    requestAnimationFrame(run); const gap = now - last; if (gap < 6) return; last = now;
    slow = lerp(slow, Math.min(gap, 60), .03); if (slow > 25 && count === N) count = N >> 1; // si el equipo va justo, la mitad de puntos
    draw(now, Math.min(.05, gap / 1000));
  };
  requestAnimationFrame(run);
}
