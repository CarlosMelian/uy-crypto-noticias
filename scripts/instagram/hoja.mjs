// Hoja de contactos de un carrusel: todas las placas en una imagen, para revisarlas de un vistazo.
// Uso: node scripts/instagram/hoja.mjs <id> <lang> [salida.jpg]   (por defecto, en la carpeta temporal del sistema)
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { DIR_PLACAS } from "./cuentas.mjs";

const [id, lang = "es", salida = path.join(os.tmpdir(), `carrusel-${lang}-${id}.jpg`)] = process.argv.slice(2);
const dir = path.join(DIR_PLACAS, lang, id);
const placas = (await fs.readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();
const W = 360, H = 450, G = 16, COLS = Math.min(placas.length, 5);
const filas = Math.ceil(placas.length / COLS);
const piezas = await Promise.all(
  placas.map(async (f, i) => ({
    input: await sharp(path.join(dir, f)).resize(W, H).toBuffer(),
    left: G + (i % COLS) * (W + G),
    top: G + Math.floor(i / COLS) * (H + G),
  })),
);
await sharp({ create: { width: G + COLS * (W + G), height: G + filas * (H + G), channels: 3, background: "#888888" } })
  .composite(piezas).jpeg({ quality: 88 }).toFile(salida);
console.log(salida);
