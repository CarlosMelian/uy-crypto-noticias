import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const noticias = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/noticias" }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    etiquetas: z.array(z.string()).default([]),
    // moneda para el gráfico de precio (bitcoin, ethereum, solana, xrp); ver scripts/imagenes.mjs
    grafico: z.enum(["bitcoin", "ethereum", "solana", "xrp"]).optional(),
    fuentes: z.array(z.object({ nombre: z.string(), url: z.string() })).min(1),
    telegram: z.string().optional(), // texto del aviso en el canal

  }),
});

export const collections = { noticias };
