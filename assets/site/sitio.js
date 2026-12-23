/* Cabecera, portada, buscador, formulario y escenas 3D. */
const $ = (s, r = document) => r.querySelector(s);
const data = JSON.parse($("#datos").textContent);
const L = data.t;

/* Buscador */
const pal = $(".pal"), input = $("input", pal), list = $("#pal-list"), none = $(".pal-none"), langLink = $("#flags [data-lang]");
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const index = data.items.map((it) => ({ it, n: norm(it.n), s: (it.s || []).map(norm), w: norm(`${it.d || ""} ${it.w || ""} ${L[it.k]}`) }));
let shown = [], cur = 0;

function rank(o, words) {
  let total = 0;
  for (const q of words) {
    const s = o.n === q ? 12 : o.n.startsWith(q) ? 9 : o.n.includes(` ${q}`) ? 7 : o.s.includes(q) ? 8 : o.s.some((x) => x.startsWith(q)) ? 6 : (` ${o.w}`).includes(` ${q}`) ? 4 : q.length > 2 && (o.n.includes(q) || o.w.includes(q)) ? 2 : 0;
    if (!s) return 0;
    total += s;
  }
  return total + (o.it.k === "proj" ? 1 : 0);
}
function draw() {
  const q = norm(input.value).trim();
  if (!q) shown = index.filter((o) => o.it.k === "sec").concat(index.filter((o) => o.it.k === "act"));
  else {
    // La frase completa primero ("next.js", "spring boot"); si no, palabra por palabra.
    const by = (words) => index.map((o) => [rank(o, words), o]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
    shown = by([q]);
    if (!shown.length) shown = by(q.split(/\s+/));
  }
  shown = shown.slice(0, 14);
  cur = 0;
  list.replaceChildren(...shown.map(({ it }, i) => {
    const li = document.createElement("li"), b = document.createElement("b"), k = document.createElement("small");
    li.id = `op-${i}`; li.role = "option"; b.textContent = it.n; k.textContent = L[it.k]; li.append(b, k);
    if (it.d) { const d = document.createElement("small"); d.className = "d"; d.textContent = it.d; li.append(d); }
    li.addEventListener("pointermove", () => mark(i)); li.addEventListener("click", () => go(i));
    return li;
  }));
  none.textContent = shown.length ? "" : L.none;
  mark(0);
}
function mark(i) {
  cur = i;
  [...list.children].forEach((li, j) => li.setAttribute("aria-selected", j === i));
  input.setAttribute("aria-activedescendant", shown.length ? `op-${i}` : "");
}
async function go(i) {
  const it = shown[i]?.it;
  if (!it) return;
  if (it.copy) {
    try { await navigator.clipboard.writeText(data.email); list.children[i].firstChild.textContent = L.copied; }
    catch { location.href = `mailto:${data.email}`; }
    return;
  }
  pal.close();
  if (it.lang) langLink.click();
  else if (it.u.startsWith("http")) window.open(it.u, "_blank", "noopener");
  else location.href = it.u;
}
function open(q = "") {
  if (!pal.open) pal.showModal();
  input.value = q; draw(); input.focus();
}
input.addEventListener("input", draw);
input.addEventListener("keydown", (ev) => {
  const n = shown.length;
  if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
    ev.preventDefault();
    if (n) { mark((cur + (ev.key === "ArrowDown" ? 1 : n - 1)) % n); list.children[cur].scrollIntoView({ block: "nearest" }); }
  } else if (ev.key === "Enter") { ev.preventDefault(); go(cur); }
});
pal.addEventListener("click", (ev) => { if (ev.target === pal || ev.target.closest("[data-close]")) pal.close(); });
addEventListener("keydown", (ev) => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") { ev.preventDefault(); pal.open ? pal.close() : open(); }
  else if (ev.key === "/" && !typing && !pal.open) { ev.preventDefault(); open(); }
});
$("[data-find]").addEventListener("click", () => open());
if (/Mac|iPhone|iPad/.test(navigator.platform)) $(".find kbd").textContent = "⌘ K";

/* Formulario de Netlify, sin salir de la página */
const form = $("form[name]");
form?.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const st = $(".form-st", form), btn = $("button", form);
  st.textContent = form.dataset.sending; btn.disabled = true;
  try {
    const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)) });
    if (!r.ok) throw 0;
    form.reset(); st.textContent = form.dataset.ok;
  } catch { st.textContent = form.dataset.fail; }
  btn.disabled = false;
});

/* Cabecera y botón de subir */
const header = $(".header"), burger = $("#button"), menu = $(".nav_menu"), goTop = $(".go-top-container"), find = $("[data-find]");
const flip = () => [burger, menu].forEach((x) => { x.classList.toggle("active"); x.classList.toggle("not-active"); });
const press = (el, fn) => { el.addEventListener("click", fn); el.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); fn(); } }); };
press(burger, flip);
menu.addEventListener("click", (ev) => { if (ev.target.closest("a") && menu.classList.contains("active")) flip(); });
press(goTop, () => scrollTo({ top: 0, behavior: "smooth" }));
const hero = $("#home");
let shown0 = null, y0 = scrollY;
const bar = () => {
  const y = scrollY, k = `${y > 0}${y > 100}${!hero || y > innerHeight * .6}`;
  if (Math.abs(y - y0) > 12) { document.documentElement.classList.toggle("leyendo", y > y0); y0 = y; }
  if (k === shown0) return; // solo se toca la página cuando algo cambia
  shown0 = k;
  header.classList.toggle("abajo", y > 0);
  goTop.classList.toggle("show", y > 100);
  find.classList.toggle("show", !hero || y > innerHeight * .6);
};
addEventListener("scroll", bar, { passive: true });
bar();

/* Portada: el fondo, la foto y el texto cambian juntos. El avance lo marca la barra de la foto activa */
if (hero) {
  const all = (q) => [...hero.querySelectorAll(q)], skies = all(".sky img"), says = all(".says>div"), cards = all(".card"), dots = all(".dot"), fan = $(".fan"), n = cards.length;
  let at = 0, x0 = null;
  const to = (i) => {
    at = (i + n) % n;
    [skies, says, dots].forEach((set) => set.forEach((x, j) => x.classList.toggle("on", j === at)));
    cards.forEach((x, j) => { const d = (j - at + n) % n; x.classList.toggle("out", d === n - 1); x.style.setProperty("--d", d); x.style.zIndex = n - d; });
  };
  to(0);
  dots.forEach((d, i) => { d.addEventListener("click", () => to(i)); d.addEventListener("animationend", () => to(at + 1)); });
  cards.forEach((c, i) => c.addEventListener("click", () => to(i === at ? at + 1 : i)));
  $(".prev").addEventListener("click", () => to(at - 1));
  $(".next").addEventListener("click", () => to(at + 1));
  fan.addEventListener("touchstart", (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
  fan.addEventListener("touchend", (ev) => { const dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { ev.preventDefault(); to(at + (dx < 0 ? 1 : -1)); } });
  new IntersectionObserver(([x]) => hero.classList.toggle("off", !x.isIntersecting)).observe(hero);
  if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) hero.addEventListener("pointermove", (ev) => {
    fan.style.transform = `rotateY(${(ev.clientX / innerWidth - .5) * 9}deg) rotateX(${(.5 - ev.clientY / innerHeight) * 6}deg)`;
  }, { passive: true });
}

/* El menú marca la sección que se está viendo */
if (hero) {
  const links = new Map([...menu.querySelectorAll('a[href*="#"]')].map((a) => [a.hash.slice(1), a])), first = menu.querySelector("a");
  const spy = new IntersectionObserver((list) => list.forEach((x) => {
    const a = x.target === hero ? first : links.get(x.target.id);
    a?.classList.toggle("active", x.isIntersecting);
  }), { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
}

/* Filtro de proyectos */
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((b) => b.addEventListener("click", () => {
  filters.forEach((x) => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll("[data-k]").forEach((c) => { c.hidden = b.dataset.filter !== "*" && !c.dataset.k.split(" ").includes(b.dataset.filter); });
}));

/* Entradas: cada bloque se anima una vez. Si se saltó de largo, aparece igual */
const once = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting || x.boundingClientRect.top < 0) { x.target.classList.add("in"); once.unobserve(x.target); } }), { rootMargin: "0px 0px -12% 0px" });
document.querySelectorAll("[data-in]").forEach((x) => once.observe(x));
window.kjListo = true;

/* Al abrir un proyecto, su equipo y su nombre viajan hasta la página nueva */
document.addEventListener("click", (ev) => {
  const a = ev.target.closest(".scene .cta,.work>a"); if (!a || a.target || ev.ctrlKey || ev.metaKey) return;
  const box = a.closest(".scene,.work"), dev = box.querySelector(".dev,.shot"), name = box.querySelector("h3,h2");
  if (dev) dev.style.viewTransitionName = "equipo"; if (name) name.style.viewTransitionName = "titulo";
});
addEventListener("pageshow", () => document.querySelectorAll('.stage .dev,.shot,.stage h3,.work h2').forEach((x) => { x.style.viewTransitionName = ""; }));

// Las escenas se piden solo donde hacen falta. Si fallan, la página se ve completa y sin animación
if ($(".orb,.stage,.cordillera,.campo")) import($("script[data-escena]").dataset.escena).then((m) => m.start(data.items)).catch((err) => { console.error(err); document.documentElement.classList.remove("js"); });
