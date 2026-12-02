import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITIO } from "../config.mjs";

export async function GET(context) {
  const notas = (await getCollection("noticias"))
    .sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime())
    .slice(0, 50);
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return rss({
    title: SITIO.nombre,
    description: SITIO.descripcion,
    site: context.site,
    items: notas.map((n) => ({
      title: n.data.titulo,
      description: n.data.resumen,
      pubDate: n.data.fecha,
      link: `${base}/noticias/${n.id}/`,
      categories: n.data.etiquetas,
    })),
    customData: `<language>es</language>`,
  });
}
