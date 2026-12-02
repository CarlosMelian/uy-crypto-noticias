// Paso 1 de la rutina: lee los feeds y deja en data/candidatos.json las noticias nuevas
// (no evaluadas en los últimos 14 días), más los títulos de las últimas notas publicadas.
//
// Uso: node scripts/candidatos.mjs [horas]   (default: 24 horas)

import { ARCHIVO_CANDIDATOS, cargarVistas, escribirJson, leerFeeds, titulosRecientes } from "./lib.mjs";

const horas = Number(process.argv[2] || 24);

const yaVistas = new Set((await cargarVistas()).map((v) => v.url));
const items = await leerFeeds(horas);
const vistosEnEsta = new Set();
const candidatos = items
  .filter((c) => !yaVistas.has(c.url) && !vistosEnEsta.has(c.url) && vistosEnEsta.add(c.url))
  .sort((a, b) => b.fecha - a.fecha)
  .map((c, i) => ({ n: i, ...c, fecha: c.fecha.toISOString() }));

const recientes = await titulosRecientes(20);
await escribirJson(ARCHIVO_CANDIDATOS, { generado: new Date().toISOString(), horas, recientes, candidatos });

console.log(`\n${candidatos.length} candidatos nuevos de las últimas ${horas} h → data/candidatos.json`);
for (const c of candidatos) {
  console.log(`[${c.n}] (${c.fuente}) ${c.titulo}  · ${c.texto.length} caracteres`);
}
