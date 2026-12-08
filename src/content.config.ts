import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// La misma nota existe en tres idiomas, con el mismo nombre de archivo (id) en cada carpeta:
//   src/content/noticias/  español (la original; la única que va a Telegram)
//   src/content/en/        inglés
//   src/content/pt/        portugués de Brasil
const esquema = z.object({
  titulo: z.string(),
  resumen: z.string(),
  fecha: z.coerce.date(),
  // Si la nota se corrige o se amplía después de publicada: la fecha de ese cambio (dateModified para Google).
  actualizada: z.coerce.date().optional(),
  etiquetas: z.array(z.string()).default([]),
  // moneda para el gráfico de precio (bitcoin, ethereum, solana, xrp); ver scripts/imagenes.mjs
  grafico: z.enum(["bitcoin", "ethereum", "solana", "xrp"]).optional(),
  fuentes: z.array(z.object({ nombre: z.string(), url: z.string() })).min(1),
  telegram: z.string().optional(), // texto del aviso en el canal (solo en español)
});

const coleccion = (carpeta: string) =>
  defineCollection({ loader: glob({ pattern: "**/*.md", base: `./src/content/${carpeta}` }), schema: esquema });

export const collections = {
  noticias: coleccion("noticias"),
  noticiasEn: coleccion("en"),
  noticiasPt: coleccion("pt"),
};
