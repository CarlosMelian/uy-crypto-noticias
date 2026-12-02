// Ilustraciones de las notas: SVG dibujados por Claude en la rutina /noticias, guardados en ilustraciones/<id>.svg.
// scripts/imagenes.mjs las convierte en la imagen de portada de cada nota; si una falta o no pasa la validación,
// la nota sale con la imagen tipográfica.
//
// Uso (en la rutina, para revisar el dibujo antes de publicar):
//   node scripts/ilustraciones.mjs <id> [<id> ...]
// Valida cada ilustración y genera una vista previa en PNG; imprime la ruta para mirarla.

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { RAIZ } from "./lib.mjs";

export const DIR_ILUSTRACIONES = path.join(RAIZ, "ilustraciones");

// Los únicos colores permitidos: la paleta de la web.
export const PALETA = {
  "#0F1F45": "tinta (azul marino)",
  "#2A55A8": "azul",
  "#568BDE": "celeste",
  "#DCE6F5": "celeste claro",
  "#F7F9FC": "papel (casi blanco)",
  "#E8A900": "dorado",
  "#C98F00": "dorado oscuro (aro de las monedas)",
};

/** Devuelve la lista de problemas de una ilustración (vacía si está bien). */
export function validarIlustracion(svg) {
  const problemas = [];
  if (!/^\s*<svg\b/.test(svg)) problemas.push("tiene que empezar con <svg");
  if (!/viewBox="0 0 1200 800"/.test(svg)) problemas.push('falta viewBox="0 0 1200 800"');
  if (Buffer.byteLength(svg) > 40_000) problemas.push("pesa más de 40 KB: simplifica el dibujo");
  for (const [patron, motivo] of [
    [/<text\b/i, "no puede tener texto (<text>)"],
    [/<image\b/i, "no puede tener imágenes (<image>)"],
    [/<foreignObject\b/i, "no puede tener <foreignObject>"],
    [/<script\b/i, "no puede tener <script>"],
    [/<style\b/i, "no puede tener <style>: usa atributos fill y stroke"],
    [/\bon\w+\s*=/i, "no puede tener atributos de eventos (onload, onclick…)"],
    [/href\s*=\s*"(?!#)/i, "no puede enlazar archivos externos (href)"],
    [/url\(\s*['"]?(?!#)/i, "no puede usar url() externas"],
    [/Gradient\b/, "sin degradados: el estilo es de colores planos"],
    [/<filter\b/i, "sin filtros (sombras, desenfoques)"],
  ]) {
    if (patron.test(svg)) problemas.push(motivo);
  }
  const colores = new Set((svg.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).map((c) => c.toUpperCase()));
  const fuera = [...colores].filter((c) => !PALETA[c]);
  if (fuera.length) problemas.push(`colores fuera de la paleta: ${fuera.join(", ")}`);
  const nombrados = [...svg.matchAll(/(?:fill|stroke)="([a-z]+)"/gi)].map((m) => m[1]).filter((v) => v !== "none");
  if (nombrados.length) problemas.push(`colores por nombre no permitidos: ${[...new Set(nombrados)].join(", ")}`);
  return problemas;
}

/** Lee y valida la ilustración de una nota. Devuelve el SVG, o null si no hay o no es válida. */
export async function leerIlustracion(id) {
  const archivo = path.join(DIR_ILUSTRACIONES, `${id}.svg`);
  const svg = await fs.readFile(archivo, "utf8").catch(() => null);
  if (svg === null) return null;
  const problemas = validarIlustracion(svg);
  if (problemas.length) {
    console.warn(`✗ ${id}: ilustración descartada (${problemas.join("; ")}); sale con la imagen tipográfica`);
    return null;
  }
  return svg;
}

// Uso por línea de comandos: validar y generar vistas previas.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const ids = process.argv.slice(2).map((a) => a.replace(/\.svg$/, "").replace(/^.*[\\/]/, ""));
  if (!ids.length) {
    console.error("Uso: node scripts/ilustraciones.mjs <id> [<id> ...]");
    process.exit(1);
  }
  let errores = 0;
  for (const id of ids) {
    const archivo = path.join(DIR_ILUSTRACIONES, `${id}.svg`);
    const svg = await fs.readFile(archivo, "utf8").catch(() => null);
    if (svg === null) {
      console.error(`✗ ${id}: no existe ${path.relative(RAIZ, archivo)}`);
      errores++;
      continue;
    }
    const problemas = validarIlustracion(svg);
    if (problemas.length) {
      console.error(`✗ ${id}:\n  - ${problemas.join("\n  - ")}`);
      errores++;
      continue;
    }
    const vista = path.join(os.tmpdir(), `ilustracion-${id}.png`);
    try {
      await sharp(Buffer.from(svg)).png().toFile(vista);
      console.log(`✓ ${id}: vista previa en ${vista}`);
    } catch (e) {
      console.error(`✗ ${id}: el SVG no se pudo dibujar (${e.message})`);
      errores++;
    }
  }
  process.exit(errores ? 1 : 0);
}
