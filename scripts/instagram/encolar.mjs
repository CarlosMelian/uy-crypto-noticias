// Pasa a la cola de cada cuenta el carrusel ya renderizado de una nota.
// Uso: node scripts/instagram/encolar.mjs <id> [<id>…]
// Volver a encolar una nota pendiente la reemplaza (p. ej. tras corregir el texto); una ya publicada no se toca.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { leerFrontmatter } from "../lib.mjs";
import { CUENTAS, DIR_CARRUSELES, DIR_PLACAS, RAIZ, SITIO } from "./cuentas.mjs";
import { leerCola, escribirCola } from "./cola.mjs";
import { captionFinal } from "../../instagram/plantilla/slides.mjs";

const ids = process.argv.slice(2).map((a) => a.replace(/\.(md|json)$/, ""));
if (!ids.length) {
  console.error("Uso: node scripts/instagram/encolar.mjs <id-de-la-nota> […]");
  process.exit(1);
}
const cola = await leerCola();

for (const id of ids) {
  for (const [lang, cuenta] of Object.entries(CUENTAS)) {
    const json = path.join(DIR_CARRUSELES, lang, `${id}.json`);
    const dir = path.join(DIR_PLACAS, lang, id);
    if (!existsSync(json)) continue;
    if (!existsSync(dir)) throw new Error(`${id} (${lang}): falta renderizar (node scripts/instagram/render.mjs ${id})`);
    const q = cola[lang];
    if (q.publicados.some((p) => p.id === id)) {
      console.log(`· ${id} (${lang}): ya publicado, no se encola`);
      continue;
    }
    const carrusel = JSON.parse(await fs.readFile(json, "utf8"));
    const nota = await leerFrontmatter(path.join(RAIZ, "src", "content", cuenta.carpetaNotas, `${id}.md`));
    const placas = (await fs.readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();
    const entrada = {
      id,
      prioridad: carrusel.prioridad,
      fechaNota: new Date(nota.fecha).toISOString(),
      encolado: new Date().toISOString(),
      imagenes: placas.map((f) => `${SITIO}/instagram/${lang}/${id}/${f}`),
      caption: captionFinal(carrusel),
    };
    q.pendientes = q.pendientes.filter((p) => p.id !== id);
    q.pendientes.push(entrada);
    console.log(`✓ ${id} (${lang}) → cola de @${cuenta.usuario} (${placas.length} placas, prioridad ${entrada.prioridad})`);
  }
}
await escribirCola(cola);
