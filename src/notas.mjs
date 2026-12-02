// Rutas de las páginas de notas de un idioma, con sus relacionadas y la misma nota en los otros idiomas.
import { getCollection } from "astro:content";
import { IDIOMAS, TEXTOS, rutaNota } from "./i18n.mjs";

export async function rutasDeNotas(lang) {
  const notas = await getCollection(TEXTOS[lang].coleccion);
  const idsPorIdioma = Object.fromEntries(
    await Promise.all(IDIOMAS.map(async (l) => [l, new Set((await getCollection(TEXTOS[l].coleccion)).map((n) => n.id))])),
  );
  // Hasta 3 notas relacionadas: primero las que comparten más etiquetas, después las más recientes.
  const relacionadasDe = (nota) => {
    const propias = new Set(nota.data.etiquetas.map((e) => e.toLowerCase()));
    return notas
      .filter((n) => n.id !== nota.id)
      .map((n) => ({ n, comunes: n.data.etiquetas.filter((e) => propias.has(e.toLowerCase())).length }))
      .sort((a, b) => b.comunes - a.comunes || b.n.data.fecha.getTime() - a.n.data.fecha.getTime())
      .slice(0, 3)
      .map(({ n }) => n);
  };
  return notas.map((nota) => ({
    params: { id: nota.id },
    props: {
      lang,
      nota,
      relacionadas: relacionadasDe(nota),
      alternativas: Object.fromEntries(IDIOMAS.filter((l) => idsPorIdioma[l].has(nota.id)).map((l) => [l, rutaNota(l, nota.id)])),
    },
  }));
}
