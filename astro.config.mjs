import fs from "node:fs";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL y BASE_PATH los completa el workflow de GitHub Pages.
// Con dominio propio: SITE_URL=https://uycryptonews.com y BASE_PATH=/
const site = process.env.SITE_URL || "http://localhost:4321";

// Para el sitemap: la fecha de cada nota y en qué idiomas existe (mismo id en las tres carpetas).
const CARPETAS = { es: "noticias", en: "en", pt: "pt" };
const URL_NOTA = { es: "noticias", en: "en/news", pt: "pt/noticias" };
const HREFLANG = { es: "es", en: "en", pt: "pt-BR" };
const notas = {}; // id -> { fecha, idiomas: Set }
for (const [lang, carpeta] of Object.entries(CARPETAS)) {
  const dir = `./src/content/${carpeta}`;
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const id = f.slice(0, -3);
    const fecha = fs.readFileSync(`${dir}/${f}`, "utf8").match(/^fecha:\s*"?([^"\r\n]+)"?/m)?.[1];
    notas[id] ??= { fecha: fecha ? new Date(fecha) : undefined, idiomas: new Set() };
    notas[id].idiomas.add(lang);
  }
}
// Páginas fijas: el mismo slug que en src/i18n.mjs (TEXTOS[lang].paginas), por idioma.
const PAGINAS = [
  { es: "acerca", en: "about", pt: "sobre" },
  { es: "politica-editorial", en: "editorial-policy", pt: "politica-editorial" },
  { es: "contacto", en: "contact", pt: "contato" },
  { es: "archivo", en: "archive", pt: "arquivo" },
];
const urlPagina = (lang, slug) => new URL(lang === "es" ? `/${slug}/` : `/${lang}/${slug}/`, site).href;
const ultima = Object.values(notas).reduce((max, n) => (n.fecha > max ? n.fecha : max), new Date(0));

function serializar(item) {
  const camino = new URL(item.url).pathname;
  const nota = camino.match(/^\/(?:en\/news|pt\/noticias|noticias)\/([^/]+)\/?$/);
  if (nota && notas[nota[1]]) {
    const { fecha, idiomas } = notas[nota[1]];
    if (fecha) item.lastmod = fecha.toISOString();
    item.links = [...idiomas].map((l) => ({ lang: HREFLANG[l], url: new URL(`/${URL_NOTA[l]}/${nota[1]}/`, site).href }));
  } else if (/^\/(en\/|pt\/)?$/.test(camino)) {
    // Las portadas cambian con cada nota nueva.
    item.lastmod = ultima.toISOString();
    item.links = Object.entries(HREFLANG).map(([l, h]) => ({ lang: h, url: new URL(l === "es" ? "/" : `/${l}/`, site).href }));
  }
  const fija = camino.match(/^\/(?:(en|pt)\/)?([^/]+)\/?$/);
  const pagina = fija && PAGINAS.find((p) => p[fija[1] ?? "es"] === fija[2]);
  if (pagina) item.links = Object.entries(HREFLANG).map(([l, h]) => ({ lang: h, url: urlPagina(l, pagina[l]) }));
  return item;
}

export default defineConfig({
  site,
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  integrations: [sitemap({ serialize: serializar, filter: (url) => !url.includes("/404") })],
});
