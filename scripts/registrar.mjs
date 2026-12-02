// Paso final de la rutina: marca como vistos todos los candidatos de data/candidatos.json
// y encola para Telegram las notas que se escribieron.
//
// Uso: node scripts/registrar.mjs [id-nota-1 id-nota-2 ...]
//   (sin ids = no se escribió ninguna nota, solo se marcan los candidatos como vistos)

import fs from "node:fs/promises";
import { ARCHIVO_CANDIDATOS, ARCHIVO_VISTAS, cargarVistas, encolarTelegram, escribirJson, leerJson } from "./lib.mjs";

const ids = process.argv.slice(2).map((s) => s.replace(/\.md$/, "").replace(/^.*[\\/]/, ""));

const pendientes = await encolarTelegram(ids); // valida las notas antes de tocar nada más
const { candidatos = [] } = await leerJson(ARCHIVO_CANDIDATOS, {});
const vistas = await cargarVistas();
const ahora = new Date().toISOString();
const ya = new Set(vistas.map((v) => v.url));
for (const c of candidatos) if (!ya.has(c.url)) vistas.push({ url: c.url, fecha: ahora });
await escribirJson(ARCHIVO_VISTAS, vistas);
await fs.rm(ARCHIVO_CANDIDATOS, { force: true });

console.log(`✓ ${candidatos.length} candidatos marcados como vistos.`);
console.log(`✓ Cola de Telegram: ${pendientes.length} nota(s) pendiente(s).`);
