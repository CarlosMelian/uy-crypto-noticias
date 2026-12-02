// RSS de un idioma: /rss.xml (español), /en/rss.xml y /pt/rss.xml.
import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { TEXTOS, rutaNota } from "./i18n.mjs";

export async function rssDe(lang, context) {
  const t = TEXTOS[lang];
  const notas = (await getCollection(t.coleccion))
    .sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime())
    .slice(0, 50);
  return rss({
    title: t.nombre,
    description: t.descripcion,
    site: context.site,
    items: notas.map((n) => ({
      title: n.data.titulo,
      description: n.data.resumen,
      pubDate: n.data.fecha,
      link: rutaNota(lang, n.id),
      categories: n.data.etiquetas,
    })),
    customData: `<language>${t.html}</language>`,
  });
}
