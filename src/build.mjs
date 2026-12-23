// Genera las páginas del portafolio:  node src/build.mjs
// No necesita instalar nada. Los archivos que escribe se suben a Git, así Netlify solo los publica.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, LINKS, TECH, PROJECTS, MORE, CERTS, T, MAP } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const A = "/assets/site/";
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const loc = (v, l) => (typeof v === "string" ? v : v[l]);
const write = (p, s) => { const f = join(ROOT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const ver = (f) => `${f}?v=${createHash("sha1").update(readFileSync(join(ROOT, f))).digest("hex").slice(0, 8)}`;
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

const homeUrl = (l) => (l === "es" ? "/" : "/en/");
const projUrl = (l, s) => `${homeUrl(l)}${T[l].dirs.projects}/${s}/`;
// Secciones de la landing; solo la lista de proyectos y los servicios tienen página propia
const SEC = { about: "sobreMi", skills: "habilidades", path: "formacion", work: "proyectos", contact: "contacto" };
const url = (l, k) => (k === "home" ? homeUrl(l) : SEC[k] ? `${homeUrl(l)}#${SEC[k]}` : `${homeUrl(l)}${T[l].dirs[k]}/`);
const other = (l) => (l === "es" ? "en" : "es");
const wa = (l) => `${LINKS.whatsapp}?text=${encodeURIComponent(T[l].wa)}`;
const ext = 'target="_blank" rel="noopener"';

const person = (l) => ({
  "@type": "Person", "@id": `${SITE}/#kaar`, name: "Kaar Joseph", alternateName: ["Kaar Joseph Mashingashi Unkuch", "KaarJoseph"],
  url: SITE + "/", image: `${SITE}${A}kaar-joseph-ingeniero.webp`, jobTitle: l === "es" ? "Ingeniero en Ciencias de la Computación" : "Computer Science Engineer", description: T[l].desc,
  address: { "@type": "PostalAddress", addressLocality: "Gualaquiza", addressRegion: "Morona Santiago", addressCountry: "EC" },
  knowsLanguage: ["jiv", "es", "en"], alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Politécnica Salesiana" },
  worksFor: [{ "@type": "Organization", name: "Nantar Tech" }, { "@type": "Organization", name: "FSO Group" }],
  knowsAbout: [...T[l].serviceList.map((s) => s[0]), "Next.js", "NestJS", "Flutter", "Python", "PostgreSQL"],
  sameAs: [LINKS.linkedin, LINKS.github, LINKS.instagram],
});

const palette = (l) => {
  const t = T[l], h = homeUrl(l), known = TECH.flatMap(([c, list]) => list.map(([i, n]) => [i, n, c[l]]));
  return {
    t: t.pal, email: LINKS.email,
    items: [
      ...[...t.nav.slice(0, 5), ["services", t.servicesN], t.nav[5]].map(([id, n]) => ({ k: "sec", n, u: url(l, id), w: id === "services" ? `${t.services} ${t.servicesP} ${t.serviceList.flat().join(" ")}` : ({ path: `${t.pathList.flat().join(" ")} ${t.studies.flat(3).join(" ")} ${CERTS.map((c) => `${loc(c[0], l)} ${c[1]}`).join(" ")} certificados certificates trayectoria experiencia educación experience`, about: `${t.aboutP.join(" ")} ${t.langs}`, contact: "whatsapp correo email" })[id] || "" })),
      ...PROJECTS.map((p) => ({ k: "proj", n: p.name, d: p[l].kind, s: p.stack, w: `${p[l].keys} ${p[l].lead}`, u: projUrl(l, p.slug) })),
      ...MORE.map((m) => ({ k: "proj", n: loc(m.name, l), d: m.stack.join(", "), s: m.stack, w: `${m.keys || ""} ${m[l]}`, u: `${url(l, "projects")}#${m.id}` })),
      { k: "act", n: t.cta1, d: LINKS.phone, w: "whatsapp teléfono celular llamar contacto contratar phone hire", u: wa(l) },
      { k: "act", n: t.pal.copy, d: LINKS.email, w: "correo email mail contacto", copy: 1 },
      { k: "act", n: t.cta2, d: "PDF", w: "cv currículum hoja de vida resume", u: LINKS.cv },
      { k: "act", n: "LinkedIn", d: "Kaar Joseph", w: "redes perfil", u: LINKS.linkedin },
      { k: "act", n: "GitHub", d: "KaarJoseph", w: "código repositorios code", u: LINKS.github },
      { k: "act", n: "Instagram", d: "@kaar_joseph", w: "redes", u: LINKS.instagram },
      { k: "act", n: t.other, d: "", w: "idioma language inglés español english spanish", lang: 1 },
      ...known.map(([i, n, c]) => ({ k: "tech", n, d: c, i, w: "", u: `${homeUrl(l)}#t-${encodeURIComponent(n)}` })),
    ],
  };
};

const fa = (n) => `<i class="${n}" aria-hidden="true"></i>`;

// Cabecera del diseño original
const header = (l, path, alt, now) => {
  const t = T[l], flag = (x, img, name) => `<a class="flags__item" href="${x === l ? path : alt}" hreflang="${x}" lang="${x}"${x === l ? "" : " data-lang"}><img src="/assets/images/${img}" alt="${name}"></a>`;
  return `<header class="header">
<a class="logo" href="${homeUrl(l)}" aria-label="Kaar Joseph"><img src="${A}inicio/logo.webp" alt="" class="logo__header" width="54" height="54"></a>
<nav class="nav_menu not-active" aria-label="${t.menu}">
${t.nav.map(([id, n]) => `<a href="${url(l, id)}"${id === now ? ' class="active"' : ""}>${n}</a>`).join("\n")}
<div id="flags" class="flags">${flag("es", "icon-spain.png", "Español")}${flag("en", "icon-en.png", "English")}</div>
</nav>
<div id="button" class="btn not-active" role="button" tabindex="0" aria-label="${t.menu}"><span></span><span></span><span></span></div>
</header>`;
};

const footer = (l) => {
  const t = T[l];
  return `<footer class="kj foot"><div class="wrap">
<div class="foot-a"><strong>Kaar Joseph</strong><p>${t.servicesP}</p></div>
<nav aria-label="${t.siteT}"><b>${t.siteT}</b>${[...t.nav.slice(1, 5), ["services", t.servicesN], t.nav[5]].map(([id, n]) => `<a href="${url(l, id)}">${n}</a>`).join("")}</nav>
<nav aria-label="${t.projects}"><b>${t.projects}</b>${PROJECTS.map((p) => `<a href="${projUrl(l, p.slug)}">${p.name}</a>`).join("")}</nav>
<div><b>${t.followT}</b><a href="${LINKS.linkedin}" ${ext}>LinkedIn</a><a href="${LINKS.github}" ${ext}>GitHub</a><a href="${LINKS.instagram}" ${ext}>Instagram</a><a href="${wa(l)}" ${ext}>WhatsApp</a></div>
<p class="copy">© 2026 Kaar Joseph. ${t.foot}</p>
</div></footer>`;
};

const late = (href) => `<link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`;

function page(l, { title, desc, path, alt, body, ld, now, noindex }) {
  const t = T[l];
  const es = l === "es" ? path : alt, en = l === "en" ? path : alt;
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="es" href="${SITE}${es}">
<link rel="alternate" hreflang="en" href="${SITE}${en}">
<link rel="alternate" hreflang="x-default" href="${SITE}${es}">`}
<meta name="author" content="Kaar Joseph">
<meta name="theme-color" content="#04142B">
<meta property="og:type" content="${now === "home" ? "profile" : "website"}">
<meta property="og:site_name" content="Kaar Joseph">
<meta property="og:locale" content="${l === "es" ? "es_EC" : "en_US"}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${A}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${A}favicon.png">
<link rel="apple-touch-icon" href="${A}icono-180.png">
<script>document.documentElement.classList.add("js");setTimeout(()=>{if(!window.kjListo)document.documentElement.classList.remove("js")},5000);for(const n of["pagereveal","pageswap"])addEventListener(n,(e)=>{const v=e.viewTransition;if(v){v.ready.catch(()=>{});v.finished.catch(()=>{})}})</script>
<link rel="preload" href="/assets/fonts/MonaSans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/${ver("assets/site/inicio.css")}">
<link rel="stylesheet" href="/${ver("assets/site/estilo.css")}">
${late("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css")}
<script type="speculationrules">${json({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/assets/*" } }] }, eagerness: "moderate" }] })}</script>
${ld ? `<script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": ld })}</script>` : ""}
</head>
<body>
<a class="skip" href="#contenido">${t.skip}</a>
${header(l, path, alt, now)}
<main id="contenido">
${anim(body)}
</main>
${footer(l)}
<button class="find" type="button" data-find aria-label="${t.search}" aria-keyshortcuts="Control+K">${fa("fas fa-search")}<span>${t.search}</span><kbd>Ctrl K</kbd></button>
<div class="go-top-container" role="button" tabindex="0" aria-label="${t.up}"><div class="go-top-button">${fa("fas fa-chevron-up")}</div></div>
<dialog class="kj pal" aria-label="${t.pal.label}">
<div class="pal-in"><input type="text" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" aria-label="${t.pal.label}" placeholder="${t.pal.ph}" autocomplete="off" spellcheck="false"><button type="button" data-close>${t.pal.close}</button></div>
<ul id="pal-list" role="listbox" aria-label="${t.pal.label}"></ul>
<p class="pal-none" role="status"></p>
<p class="pal-hint">${t.pal.hint}</p>
</dialog>
<script type="application/json" id="datos">${json(palette(l))}</script>
<script type="module" src="/${ver("assets/site/sitio.js")}" data-escena="/${ver("assets/site/escena.js")}" data-campo="/${ver("assets/site/campo.js")}"></script>
</body>
</html>
`;
}

// Animación de entrada: el HTML ya sale con las marcas; sitio.js solo avisa cuándo se ven
const words = (s) => s.split(" ").map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
const anim = (html) => html
  .replace(/<(h1|h2)>([^<]+)<\/\1>/g, (_, h, s) => `<${h} data-in="w">${words(s)}</${h}>`)
  .replace(/<p class="lead">/g, '<p class="lead" data-in="r">')
  .replace(/<ul class="tlist">/g, '<ul class="tlist" data-in="r">')
  .replace(/<dl( class="(?:feats|facts)")?>/g, '<dl$1 data-in="l">')
  .replace(/<form /, '<form data-in="f" ');

const chips = (list) => `<ul class="stack">${list.map((s) => { const k = TECH.flatMap((c) => c[1]).find((x) => x[1] === s); return `<li>${k ? `<img src="${A}tech/${k[0]}.webp" alt="" width="20" height="20" loading="lazy">` : ""}${s}</li>`; }).join("")}</ul>`;

/* ---------- Piezas ---------- */
const phone = (src, c = "") => `<div class="phone ${c}"><div class="ph-side"></div><div class="ph-face"><img src="${A}pantallas/${src}" alt="" width="540" height="1170" loading="lazy" decoding="async"></div></div>`;
const splash = (p) => `<div class="splash"><img src="${A}${p.logo}" alt="" loading="lazy"></div>`;
const laptop = (inner) => `<div class="lap"><div class="lid"><div class="lid-back"></div><div class="lid-face">${inner}</div></div><div class="base"><div class="keys"></div><div class="pad"></div></div></div>`;
const devices = (p) => {
  const s = p.screens;
  if (s.phone2) return `<div class="dev duo" aria-hidden="true">${phone(s.phone2, "b")}${phone(s.phone, "a")}</div>`;
  return `<div class="dev" aria-hidden="true">${laptop(s.pc ? `<img src="${A}pantallas/${s.pc}" alt="" width="1366" height="854" loading="lazy" decoding="async">` : splash(p))}${s.phone ? phone(s.phone, "f") : ""}</div>`;
};
const back = (p) => `<div class="scene-bg">${p.back ? `<img src="${A}fondos/${p.back}" alt="" loading="lazy" decoding="async">` : ""}</div>`;
const phead = (h, p = "", extra = "") => `<section class="kj ph"><canvas class="cordillera" aria-hidden="true"></canvas><div class="wrap"><h1>${h}</h1>${p ? `<p class="lead">${p}</p>` : ""}${extra}</div></section>`;
const waBtn = (l) => `<a class="wa" href="${wa(l)}" ${ext}>${fa("fab fa-whatsapp")}<span><strong>${T[l].cta1}</strong>${LINKS.phone}</span></a>`;
const closing = (l) => `<section class="kj end"><img class="end-bg" src="${A}fondos/cordillera.webp" alt="" width="1920" height="1080" loading="lazy" decoding="async"><div class="wrap"><h2>${T[l].write}</h2><p class="lead">${T[l].servicesP}</p><p class="acts">${waBtn(l)}<a class="ghost" href="${url(l, "contact")}">${T[l].nav[5][1]}</a></p></div></section>`;
const icons = ["fas fa-store", "fas fa-layer-group", "fas fa-mobile-alt", "fas fa-brain"];

const map = (l) => {
  const [g, c, q] = [MAP.gualaquiza, MAP.cuenca, MAP.quito], arc = (z, k) => `M${g}Q${(g[0] + z[0]) / 2 + k} ${(g[1] + z[1]) / 2} ${z}`;
  return `<section class="kj cities"><div class="wrap">
<svg viewBox="-2 -2 ${MAP.w + 4} 104" aria-hidden="true" data-in="map"><path class="land" d="${MAP.land}" pathLength="1"/><path class="route" d="${arc(q, -13)}" pathLength="1"/><path class="route" d="${arc(c, 4)}" pathLength="1"/><circle class="pulse" cx="${g[0]}" cy="${g[1]}" r="5"/><circle class="base-c" cx="${g[0]}" cy="${g[1]}" r="2.4"/><circle cx="${c[0]}" cy="${c[1]}" r="1.7"/><circle cx="${q[0]}" cy="${q[1]}" r="1.7"/><text x="${g[0] + 5}" y="${g[1] + 3}">Gualaquiza</text><text x="${c[0] - 3.5}" y="${c[1] - 1}" text-anchor="end">Cuenca</text><text x="${q[0] + 4}" y="${q[1] + 1.5}">Quito</text></svg>
<div><h2>${T[l].cities}</h2><dl>${T[l].cityList.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
</div></section>`;
};

// Vitrina 3D: se maneja con botones, teclado o deslizando
const showcase = (l) => {
  const t = T[l];
  return `<section class="kj stage" id="proyectos">
<div class="stage-h wrap"><h2>${t.projects}</h2><a class="ghost" href="${url(l, "projects")}"><span class="full">${t.seeAll}</span><span class="short">${t.seeAllS}</span></a></div>
${PROJECTS.map((p, i) => { const c = p[l]; return `<article class="scene${i ? "" : " on"}" style="--g:${p.glow}">
${back(p)}
<div class="wrap"><div class="scene-t"><h3>${p.name}</h3><p class="kind">${c.kind}</p><p class="lead">${c.lead}</p>
<p class="acts"><a class="cta" href="${projUrl(l, p.slug)}" aria-label="${t.open}: ${p.name}">${t.open}</a>${p.url ? `<a class="ghost" href="${p.url}" ${ext}>${t.visit} ${new URL(p.url).host}</a>` : ""}</p></div>
${devices(p)}</div></article>`; }).join("\n")}
<div class="stops wrap"><button type="button" class="arrow" data-step="-1" aria-label="${t.prevP}">${fa("fas fa-chevron-left")}</button>${PROJECTS.map((p, i) => `<button type="button" data-stop="${i}"><span>${p.name}</span></button>`).join("")}<button type="button" class="arrow" data-step="1" aria-label="${t.nextP}">${fa("fas fa-chevron-right")}</button><button type="button" class="arrow hold" data-hold data-stop-t="${t.stop}" data-play-t="${t.play}" aria-label="${t.stop}">${fa("fas fa-pause")}</button></div>
</section>`;
};

/* ---------- Páginas ---------- */
const web = { "@type": "WebSite", "@id": `${SITE}/#web`, url: SITE + "/", name: "Kaar Joseph", inLanguage: ["es", "en"], publisher: { "@id": `${SITE}/#kaar` } };
const crumbs = (l, ...list) => ({ "@type": "BreadcrumbList", itemListElement: [["Kaar Joseph", homeUrl(l)], ...list].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) });

function home(l) {
  const t = T[l], H = t.hero, f = t.form, all = TECH.flatMap(([, list], c) => list.map(([i, n]) => [i, n, c]));
  const body = `
<!-- Inicio -->
<section id="home" class="kj home">
<div class="sky" aria-hidden="true">${H.slides.map((_, i) => `<img${i ? "" : ' class="on"'} src="${A}inicio/fondo-${i + 1}.webp" alt=""${i ? ' decoding="async" fetchpriority="low"' : ""}>`).join("")}</div>
<div class="wrap">
<div class="intro">
<p class="hola">${H.hi}</p>
<h1 class="name"><span><b>Kaar</b></span> <span><b>Joseph</b></span></h1>
<p class="oficio">${H.job}</p><p class="foco">${H.focus}</p>
<div class="says">${H.slides.map(([a, c], i) => `<div${i ? "" : ' class="on"'}><strong>${a}</strong><p>${c}</p></div>`).join("")}</div>
<div class="acts"><a class="cta" href="${LINKS.cv}" ${ext}>${H.cv}</a><a class="ghost" href="${url(l, "contact")}">${H.contact}</a>
<div class="links">
<a href="${LINKS.linkedin}" ${ext} aria-label="LinkedIn">${fa("fab fa-linkedin-in")}</a>
<a href="${LINKS.github}" ${ext} aria-label="GitHub">${fa("fab fa-github")}</a>
<a href="${LINKS.instagram}" ${ext} aria-label="Instagram">${fa("fab fa-instagram")}</a>
</div></div>
</div>
<div class="show3">
<div class="fan">${H.photos.map((a, i) => `<div class="card" style="--d:${i}"><img src="${A}inicio/foto-${i + 1}.webp" width="760" height="1040" alt="${a}"${i ? ' decoding="async"' : ' fetchpriority="high"'}></div>`).join("")}</div>
<div class="ctrl"><button type="button" class="go prev" aria-label="${t.prev}">${fa("fas fa-chevron-left")}</button>${H.photos.map((_, i) => `<button type="button" class="dot${i ? "" : " on"}" aria-label="${H.photo} ${i + 1}"><i></i></button>`).join("")}<button type="button" class="go next" aria-label="${t.nextS}">${fa("fas fa-chevron-right")}</button></div>
</div>
</div>
</section>

<canvas class="campo" aria-hidden="true"></canvas>
<section class="kj about" id="sobreMi">
<figure class="face" data-in="face"><img src="${A}retrato.webp" width="1500" height="1600" alt="${t.photo}" loading="lazy" decoding="async"></figure>
<div class="wrap"><div class="bio">
<h2>${t.aboutT}</h2><p class="big" data-in="r">${t.aboutP[0]}</p><p class="bio-2" data-in="r">${t.aboutP[1]}</p>
<p class="acts" data-in="r"><a class="cta" href="#proyectos">${t.projects}</a><a class="ghost" href="#contacto">${t.nav[5][1]}</a></p>
</div>
<dl class="facts">${t.facts.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join("")}</dl>
</div></section>

<section class="kj skills" id="habilidades"><div class="wrap">
<div class="skills-t"><h2>${t.tech}</h2><p class="lead">${t.skillsP}</p>
<div class="cats" role="group"><button type="button" data-cat="-1" aria-pressed="true">${t.all}<span>${all.length}</span></button>${TECH.map(([c, list], i) => `<button type="button" data-cat="${i}" aria-pressed="false">${c[l]}<span>${list.length}</span></button>`).join("")}</div>
<ul class="tlist">${all.map(([i, n, c]) => `<li data-c="${c}"><button type="button" data-tech="${n}"><img src="${A}tech/${i}.webp" alt="" width="26" height="26" loading="lazy">${n}</button></li>`).join("")}</ul></div>
<div class="orb-side" data-in="o"><canvas class="orb" aria-hidden="true"></canvas><div class="uses" role="status" data-used="${t.used}" data-unused="${t.unused}"><p>${t.pick}</p></div></div>
</div></section>

<section class="kj path" id="formacion"><div class="wrap"><h2>${t.path}</h2><h3>${t.work}</h3><div class="jobs">${t.pathList.slice(0, 4).map(([a, b, c, made]) => `<article class="job" data-in="job"><div><h4>${a}</h4>${b ? `<p class="kind">${b}</p>` : ""}</div><div><p>${c}</p>${made ? `<p class="made">${made.map((k) => { const x = PROJECTS.find((y) => y.slug === k); return `<a href="${projUrl(l, k)}" style="--b:${x.bg}"><img src="${A}${x.logo}" alt="" width="96" height="40" loading="lazy">${x.name}</a>`; }).join("")}</p>` : ""}</div></article>`).join("")}</div>
<h3>${t.study}</h3><div class="edu">${t.studies.map(([a, org, when, p, made]) => `<article class="deg${made ? " main" : ""}" data-in="r"><div class="deg-t"><h4>${a}</h4><p class="kind">${org}</p><p>${when}. ${p}</p></div>${made ? `<div class="res">${made.map(([k, x, y]) => `<a href="${url(l, "projects")}#${k}"><strong>${x}</strong><span>${y}</span></a>`).join("")}</div>` : ""}</article>`).join("")}</div>
${CERTS.length ? `<h3>${t.certsT}</h3><ul class="certs" data-in="l">${CERTS.map(([a, org, when, u]) => `<li><strong>${loc(a, l)}</strong><span>${org}${when ? `, ${loc(when, l)}` : ""}</span>${u ? `<a href="${u}" ${ext} aria-label="${t.certV}: ${loc(a, l)}">${t.certV}</a>` : ""}</li>`).join("")}</ul>` : ""}</div></section>

${showcase(l)}

<section class="kj brief" id="servicios"><div class="wrap">
<div class="brief-h"><h2>${t.services}</h2><p class="lead">${t.servicesP}</p></div>
<ul data-in="l">${t.serviceList.map(([a, b], i) => `<li><a href="${url(l, "services")}#s${i + 1}">${fa(icons[i])}<strong>${a}</strong><span>${b}</span></a></li>`).join("")}</ul>
</div></section>
${map(l)}

<section class="kj contact" id="contacto"><img class="end-bg" src="${A}fondos/cordillera.webp" alt="" width="1920" height="1080" loading="lazy" decoding="async"><div class="wrap">
<div><h2>${t.contact}</h2><p class="lead">${t.contactP}</p>${waBtn(l)}
<p class="direct"><a href="mailto:${LINKS.email}">${LINKS.email}</a><a href="${LINKS.linkedin}" ${ext}>LinkedIn</a><a href="${LINKS.instagram}" ${ext}>Instagram</a></p></div>
<form name="contacto-portafolio" method="POST" action="${homeUrl(l)}" data-netlify="true" netlify-honeypot="empresa-web" data-ok="${f.ok}" data-fail="${f.fail}" data-sending="${f.sending}">
<input type="hidden" name="form-name" value="contacto-portafolio">
<p hidden><label>No llenar <input name="empresa-web" tabindex="-1" autocomplete="off"></label></p>
<label>${f.name}<input name="name" autocomplete="name" required></label>
<label>${f.email}<input type="email" name="email" autocomplete="email" required></label>
<label class="full">${f.affair}<input name="affair" required></label>
<label class="full">${f.message}<textarea name="message" rows="5" required></textarea></label>
<button class="cta" type="submit">${f.send}</button><p class="form-st" role="status"></p>
</form></div></section>`;
  return page(l, { title: t.title, desc: t.desc, path: homeUrl(l), alt: homeUrl(other(l)), body, now: "home", ld: [person(l), web, { "@type": "ProfilePage", url: SITE + homeUrl(l), name: t.title, inLanguage: l, mainEntity: { "@id": `${SITE}/#kaar` }, isPartOf: { "@id": `${SITE}/#web` } }] });
}

const inner = (l, k, body, ld = []) => { const t = T[l], p = t.pages[k]; return page(l, { title: `${p.t} | Kaar Joseph`, desc: p.d, path: url(l, k), alt: url(other(l), k), body, now: k === "projects" ? "work" : k, ld: [person(l), crumbs(l, [k === "services" ? t.servicesN : t.projects, url(l, k)]), ...ld] }); };

const projects = (l) => {
  const t = T[l];
  const shot = (p) => { const s = p.screens; return `<div class="shot${s.phone2 ? " two" : ""}">${s.pc ? `<img class="pc" src="${A}pantallas/${s.pc}" alt="" width="1366" height="854" loading="lazy" decoding="async">` : s.logo ? `<img class="lg" src="${A}${p.logo}" alt="" loading="lazy">` : `<img class="mv" src="${A}pantallas/${s.phone2}" alt="" width="540" height="1170" loading="lazy" decoding="async">`}${s.phone ? `<img class="mv" src="${A}pantallas/${s.phone}" alt="" width="540" height="1170" loading="lazy" decoding="async">` : ""}</div>`; };
  return inner(l, "projects", `${phead(t.pages.projects.h, t.projectsP, `<div class="cats" role="group">${t.cats.map(([k, n], i) => `<button type="button" data-filter="${k}" aria-pressed="${!i}">${n}<span>${k === "*" ? PROJECTS.length + MORE.length : [...PROJECTS, ...MORE].filter((p) => p.cat.split(" ").includes(k)).length}</span></button>`).join("")}</div>`)}
<section class="kj works"><div class="wrap"><div class="grid">
${PROJECTS.map((p, i) => `<article class="work" data-in="r" id="${p.slug}" data-k="${p.cat}" style="--g:${p.glow}"><a href="${projUrl(l, p.slug)}">${shot(p)}<h2 class="n">${p.name}</h2><p class="kind">${p[l].kind}</p><p>${p[l].lead}</p></a></article>`).join("\n")}
${MORE.map((m) => `<article class="cell" data-in="r" id="${m.id}" data-k="${m.cat}"><h2 class="n">${loc(m.name, l)}</h2><p>${m[l]}</p>${chips(m.stack)}${m.url ? `<a class="repo" href="${m.url}" ${ext} aria-label="${t.repo}: ${loc(m.name, l)}">${fa("fab fa-github")}${t.repo}</a>` : ""}</article>`).join("\n")}
</div><p class="center"><a class="ghost" href="${LINKS.github}?tab=repositories" ${ext}>${t.allRepos}</a></p></div></section>${closing(l)}`,
  [{ "@type": "ItemList", itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: SITE + projUrl(l, p.slug) })) }]);
};

const EX = [["yusa", "bioshuar"], ["pandora", "conversa"], ["trazza", "ikiam"], ["bioshuar", "volk"]];
const services = (l) => {
  const t = T[l], link = (id) => { const p = PROJECTS.find((x) => x.slug === id), m = MORE.find((x) => x.id === id); return p ? `<a href="${projUrl(l, id)}">${p.name}</a>` : `<a href="${url(l, "projects")}#${id}">${loc(m.name, l)}</a>`; };
  return inner(l, "services", `${phead(t.services, t.servicesP)}
<section class="kj serv"><div class="wrap"><h2>${t.what}</h2>
${t.serviceList.map(([a, b], i) => `<article id="s${i + 1}" data-in="r">${fa(icons[i])}<h3>${a}</h3><div><p>${b}</p><p class="ex">${t.examples}: ${EX[i].map(link).join(", ")}</p></div><a class="ghost" href="${LINKS.whatsapp}?text=${encodeURIComponent(`${t.wa} ${a}.`)}" ${ext} aria-label="${t.ask}: ${a}">${t.ask}</a></article>`).join("\n")}
</div></section>${map(l)}${closing(l)}`,
  t.serviceList.map(([name, description]) => ({ "@type": "Service", name, description, provider: { "@id": `${SITE}/#kaar` }, areaServed: [...t.cityList.map(([c]) => ({ "@type": "City", name: c })), { "@type": "Country", name: "Ecuador" }] })));
};

function project(l, p, i) {
  const t = T[l], c = p[l], n = PROJECTS[(i + 1) % PROJECTS.length], u = projUrl(l, p.slug);
  const body = `
<section class="kj scene on solo" style="--g:${p.glow}">${back(p)}
<div class="wrap"><div class="scene-t"><h1>${p.name}</h1><p class="kind">${c.kind}</p><p class="lead">${c.lead}</p>
<p class="acts">${p.url ? `<a class="cta" href="${p.url}" ${ext}>${t.visit} ${new URL(p.url).host}</a>` : ""}<span class="status">${c.status}</span></p></div>
${devices(p).replaceAll('loading="lazy"', "")}</div></section>
<section class="kj detail"><div class="wrap">
<h2>${t.does}</h2><dl class="feats">${c.features.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
<div class="two"><div><h2>${t.role}</h2><p>${c.role}</p></div><div><h2>${t.stack}</h2>${chips(p.stack)}</div></div>
</div></section>
<nav class="kj pn" aria-label="${t.projects}"><div class="wrap"><a class="ghost" href="${url(l, "projects")}">${t.back}</a><a class="nx" href="${projUrl(l, n.slug)}"><span>${t.next}</span>${n.name}</a></div></nav>`;
  return page(l, {
    title: `${p.name}, ${t.pt}`, desc: c.lead, path: u, alt: projUrl(other(l), p.slug), body, now: "work",
    ld: [person(l), { "@type": "CreativeWork", name: p.name, description: c.lead, url: SITE + u, inLanguage: l, keywords: c.keys.split(" ").concat(p.stack).join(", "), contributor: { "@id": `${SITE}/#kaar` }, ...(p.url ? { sameAs: p.url } : {}) },
      crumbs(l, [t.projects, url(l, "projects")], [p.name, u])],
  });
}

const PAGES = { home, projects, services }, urls = [];
for (const l of ["es", "en"]) {
  for (const [k, f] of Object.entries(PAGES)) write(url(l, k).slice(1) + "index.html", f(l));
  PROJECTS.forEach((p, i) => write(projUrl(l, p.slug).slice(1) + "index.html", project(l, p, i)));
}
urls.push(...Object.keys(PAGES).map((k) => [url("es", k), url("en", k)]), ...PROJECTS.map((p) => [projUrl("es", p.slug), projUrl("en", p.slug)]));
const nf = T.es;
write("404.html", page("es", { title: nf.nf, desc: nf.nfP, path: "/404.html", alt: "/en/", noindex: true, body: phead(nf.nf, nf.nfP, `<p class="acts"><a class="cta" href="/">${nf.nfA}</a></p>`) }));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.flatMap(([a, b]) => [a, b].map((u) => `<url><loc>${SITE}${u}</loc><xhtml:link rel="alternate" hreflang="es" href="${SITE}${a}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE}${b}"/></url>`)).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
// Caché de Netlify: la segunda visita no vuelve a descargar nada
write("_headers", `/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/site/*\n  Cache-Control: public, max-age=604800, stale-while-revalidate=2592000\n/assets/images/*\n  Cache-Control: public, max-age=604800\n`);
console.log(`Listo: ${urls.length * 2} páginas`);
