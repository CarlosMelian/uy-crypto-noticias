// Sitemap de Google News: solo las notas de los últimos 2 días, en los tres idiomas.
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
import { getCollection } from "astro:content";
import { IDIOMAS, TEXTOS, rutaNota } from "../i18n.mjs";

const escapar = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Idioma en el formato de Google News (ISO 639): es, en, pt.
const IDIOMA_NEWS = { es: "es", en: "en", pt: "pt" };

export async function GET({ site }) {
  const desde = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const urls = [];
  for (const lang of IDIOMAS) {
    const t = TEXTOS[lang];
    const notas = (await getCollection(t.coleccion)).filter((n) => n.data.fecha.getTime() >= desde);
    for (const n of notas) {
      urls.push(`<url><loc>${new URL(rutaNota(lang, n.id), site).href}</loc><news:news><news:publication><news:name>${escapar(t.nombre)}</news:name><news:language>${IDIOMA_NEWS[lang]}</news:language></news:publication><news:publication_date>${n.data.fecha.toISOString()}</news:publication_date><news:title>${escapar(n.data.titulo)}</news:title></news:news></url>`);
    }
  }
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
