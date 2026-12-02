// Genera el logo del medio: public/favicon.svg, public/logo.png (512 px, el que usa Google como logo del editor)
// y public/apple-touch-icon.png (180 px). Se corre a mano solo si cambia el diseño: node scripts/logo.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import opentype from "opentype.js";
import { RAIZ } from "./lib.mjs";

const fuente = opentype.parse(
  (await fs.readFile(path.join(RAIZ, "node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-800-normal.woff"))).buffer,
);
const r = (n) => Math.round(n * 100) / 100;

// "Uy" en blanco sobre azul marino, con la barra celeste arriba (la misma de la web y de las imágenes).
const tam = 300;
const glifos = fuente.stringToGlyphs("Uy");
let ancho = 0;
glifos.forEach((g, i) => {
  ancho += g.advanceWidth * (tam / fuente.unitsPerEm);
  if (i < glifos.length - 1) ancho += fuente.getKerningValue(g, glifos[i + 1]) * (tam / fuente.unitsPerEm) - tam * 0.03;
});
let x = (512 - ancho) / 2;
const trazos = glifos.map((g, i) => {
  const d = g.getPath(r(x), 352, tam).toPathData(2);
  x += g.advanceWidth * (tam / fuente.unitsPerEm);
  if (i < glifos.length - 1) x += fuente.getKerningValue(g, glifos[i + 1]) * (tam / fuente.unitsPerEm) - tam * 0.03;
  return d;
});
if (trazos.some((d) => d.includes("NaN"))) throw new Error("trazo inválido");

const svg = (redondeo) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" rx="${redondeo}" fill="#0F1F45"/>
<path d="M${redondeo} 0H${512 - redondeo}A${redondeo} ${redondeo} 0 0 1 512 ${redondeo}V56H0V${redondeo}A${redondeo} ${redondeo} 0 0 1 ${redondeo} 0Z" fill="#568BDE"/>
<path d="${trazos.join("")}" fill="#F7F9FC"/>
</svg>`;

await fs.writeFile(path.join(RAIZ, "public/favicon.svg"), svg(96));
await sharp(Buffer.from(svg(0))).png().toFile(path.join(RAIZ, "public/logo.png"));
await sharp(Buffer.from(svg(0))).resize(180, 180).png().toFile(path.join(RAIZ, "public/apple-touch-icon.png"));
await sharp(Buffer.from(svg(96))).resize(48, 48).png().toFile(path.join(RAIZ, "public/favicon-48.png"));
console.log("✓ favicon.svg, logo.png, apple-touch-icon.png, favicon-48.png");
