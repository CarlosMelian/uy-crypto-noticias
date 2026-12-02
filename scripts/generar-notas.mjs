// OPCIÓN A (API de Claude, se paga aparte): hace la rutina completa sin intervención,
// pensado para correr en GitHub Actions. Hoy la rutina la hace Claude Code con la skill
// /noticias (opción B, usa el plan Pro). Este script queda para cuando quieras pasar a la API.
//
// Uso:
//   node scripts/generar-notas.mjs           corrida real (escribe notas y estado)
//   node scripts/generar-notas.mjs --prueba  llama a Claude pero no escribe nada
//
// Variables: ANTHROPIC_API_KEY, MODELO (default claude-opus-5-5),
//            NOTAS_POR_CORRIDA (default 2), HORAS_VENTANA (default 12)

import fs from "node:fs/promises";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import {
  ARCHIVO_VISTAS,
  DIR_NOTAS,
  cargarVistas,
  encolarTelegram,
  escribirJson,
  leerFeeds,
  slugificar,
  titulosRecientes,
} from "./lib.mjs";

const PRUEBA = process.argv.includes("--prueba");
const MODELO = process.env.MODELO || "claude-opus-5-5";
const NOTAS_POR_CORRIDA = Number(process.env.NOTAS_POR_CORRIDA || 2);
const HORAS_VENTANA = Number(process.env.HORAS_VENTANA || 12);

const ESQUEMA_SELECCION = z.object({
  notas: z.array(
    z.object({
      ids: z.array(z.number()).describe("ids de los candidatos que cuentan esta misma noticia"),
      motivo: z.string().describe("por qué le importa a un lector latinoamericano, en una frase"),
    }),
  ),
});

const ESQUEMA_NOTA = z.object({
  titulo: z.string().describe("título propio, claro, sin clickbait, máx. 90 caracteres"),
  resumen: z.string().describe("bajada de 1 o 2 oraciones"),
  etiquetas: z.array(z.string()).describe("1 a 4 etiquetas cortas, ej: Bitcoin, Regulación, Argentina, Stablecoins"),
  cuerpo: z.string().describe("cuerpo de la nota en Markdown, sin título principal"),
  telegram: z.string().describe("texto para el canal de Telegram, 2 a 4 líneas, puede llevar 1 o 2 emojis"),
});

const SISTEMA_REDACTOR =
  "Sos redactor de Uy Crypto Noticias, un medio de criptomonedas para toda Latinoamérica. " +
  "Escribís en español neutro latinoamericano (tuteo, sin voseo ni modismos de un solo país), claro y sin jerga innecesaria. " +
  "Reglas: 1) Usá solo hechos que estén en el material de las fuentes; no inventes cifras, fechas, citas ni nombres. " +
  "2) No copies frases de las fuentes: redactá con tus palabras. " +
  "3) El valor propio de la nota es explicar por qué le importa a alguien en Latinoamérica " +
  "(ahorro en dólares, inflación, remesas, regulación local, exchanges de la región), presentado como análisis. " +
  "4) Nunca des consejo de inversión.";

async function elegir(client, candidatos, recientes) {
  const lista = candidatos
    .map((c, i) => `[${i}] (${c.fuente}) ${c.titulo}\n    ${c.texto.slice(0, 280).replace(/\s+/g, " ")}`)
    .join("\n");
  const res = await client.messages.parse({
    model: MODELO,
    max_tokens: 4000,
    output_config: { effort: "low", format: zodOutputFormat(ESQUEMA_SELECCION) },
    system: "Sos el editor de Uy Crypto Noticias, un medio de criptomonedas para lectores de toda Latinoamérica.",
    messages: [
      {
        role: "user",
        content:
          `Candidatos:\n\n${lista}\n\nYa publicadas (no repetir tema sin un hecho nuevo):\n` +
          (recientes.map((r) => `- ${r.titulo}`).join("\n") || "- (ninguna)") +
          `\n\nElegí hasta ${NOTAS_POR_CORRIDA} noticias, de más a menos importante. Priorizá regulación y adopción en LatAm, ` +
          "stablecoins, remesas, movimientos fuertes de BTC/ETH, exchanges de la región, hackeos que afecten a usuarios comunes. " +
          "Descartá lo promocional, predicciones de precio sin hechos y lo que no sea cripto. Agrupá candidatos que cuenten lo mismo. " +
          "Si nada vale la pena, devolvé una lista vacía.",
      },
    ],
  });
  if (res.stop_reason === "refusal") return [];
  return res.parsed_output?.notas ?? [];
}

async function redactar(client, items, motivo) {
  const material = items
    .map((c) => `### Fuente: ${c.fuente}\nURL: ${c.url}\nTítulo original: ${c.titulo}\n\n${c.texto}`)
    .join("\n\n---\n\n");
  const res = await client.messages.parse({
    model: MODELO,
    max_tokens: 8000,
    output_config: { effort: "medium", format: zodOutputFormat(ESQUEMA_NOTA) },
    system: SISTEMA_REDACTOR,
    messages: [
      {
        role: "user",
        content:
          `Material:\n\n${material}\n\nMotivo editorial: ${motivo}\n\n` +
          "Escribí la nota: cuerpo de 250 a 450 palabras con secciones '## Qué pasó', '## Por qué importa en Latinoamérica' " +
          "y, si aplica, '## Qué mirar ahora'. Sin lista de fuentes en el cuerpo.",
      },
    ],
  });
  if (res.stop_reason === "refusal" || res.stop_reason === "max_tokens") return null;
  return res.parsed_output;
}

async function main() {
  const vistas = await cargarVistas();
  const ya = new Set(vistas.map((v) => v.url));
  const candidatos = (await leerFeeds(HORAS_VENTANA)).filter((c) => !ya.has(c.url));
  console.log(`${candidatos.length} candidatos nuevos.`);
  if (candidatos.length === 0) return;

  const client = new Anthropic();
  const seleccion = await elegir(client, candidatos, await titulosRecientes());
  const ahora = new Date();
  const escritas = [];

  for (const sel of seleccion.slice(0, NOTAS_POR_CORRIDA)) {
    const items = sel.ids.map((i) => candidatos[i]).filter(Boolean);
    if (items.length === 0) continue;
    const nota = await redactar(client, items, sel.motivo);
    if (!nota) {
      console.warn(`Nota descartada: ${items[0].titulo}`);
      continue;
    }
    const id = `${ahora.toISOString().slice(0, 10)}-${slugificar(nota.titulo)}`;
    const md =
      "---\n" +
      `titulo: ${JSON.stringify(nota.titulo)}\n` +
      `resumen: ${JSON.stringify(nota.resumen)}\n` +
      `fecha: ${ahora.toISOString()}\n` +
      `etiquetas: ${JSON.stringify(nota.etiquetas.slice(0, 4))}\n` +
      `fuentes: ${JSON.stringify(items.map((c) => ({ nombre: c.fuente, url: c.url })))}\n` +
      `telegram: ${JSON.stringify(nota.telegram)}\n` +
      "---\n\n" +
      nota.cuerpo.trim() +
      "\n";
    if (PRUEBA) {
      console.log(`\n===== ${id}.md =====\n${md}`);
      continue;
    }
    await fs.mkdir(DIR_NOTAS, { recursive: true });
    await fs.writeFile(path.join(DIR_NOTAS, `${id}.md`), md, "utf8");
    escritas.push(id);
    console.log(`✓ ${id}.md`);
  }
  if (PRUEBA) return;

  await encolarTelegram(escritas);
  for (const c of candidatos) vistas.push({ url: c.url, fecha: ahora.toISOString() });
  await escribirJson(ARCHIVO_VISTAS, vistas);
}

main().catch((e) => {
  if (e instanceof Anthropic.AuthenticationError) console.error("Credencial de Anthropic inválida o ausente.");
  else if (e instanceof Anthropic.APIError) console.error(`Error de la API de Claude (${e.status}): ${e.message}`);
  else console.error(e);
  process.exitCode = 1;
});
