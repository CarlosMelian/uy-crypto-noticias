// Genera las imágenes propias de cada nota (nunca se usan fotos de las fuentes):
//   public/notas/<id>.png          tarjeta de marca, para la web y la vista previa de los links
//   public/notas/<id>-grafico.png  gráfico de precio de 30 días, solo si la nota tiene `grafico: "<moneda>"`
// Solo crea las que faltan: una imagen ya generada no cambia más (el gráfico queda "congelado" al día de la nota).
//
// Uso: node scripts/imagenes.mjs

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { DIR_NOTAS, RAIZ, leerFrontmatter } from "./lib.mjs";

const DIR_IMG = path.join(RAIZ, "public", "notas");
const W = 1200;
const H = 630;
const C = { celeste: "#568BDE", azul: "#2F5FB0", noche: "#0B0F1A", papel: "#F2F5FA", gris: "#9AA6BC" };
const FUENTE = "DejaVu Sans, Segoe UI, Arial, sans-serif";

// Monedas con gráfico: valor del campo `grafico` → id y nombre en CoinGecko
const MONEDAS = {
  bitcoin: { id: "bitcoin", nombre: "Bitcoin", simbolo: "BTC" },
  ethereum: { id: "ethereum", nombre: "Ethereum", simbolo: "ETH" },
  solana: { id: "solana", nombre: "Solana", simbolo: "SOL" },
  xrp: { id: "ripple", nombre: "XRP", simbolo: "XRP" },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Corta un texto en líneas de ~max caracteres sin partir palabras. */
function partir(texto, max, maxLineas) {
  const lineas = [];
  let actual = "";
  for (const palabra of texto.split(/\s+/)) {
    if ((actual + " " + palabra).trim().length > max && actual) {
      lineas.push(actual);
      actual = palabra;
    } else actual = (actual + " " + palabra).trim();
  }
  if (actual) lineas.push(actual);
  if (lineas.length > maxLineas) {
    lineas.length = maxLineas;
    lineas[maxLineas - 1] = lineas[maxLineas - 1].replace(/\s+\S*$/, "") + "…";
  }
  return lineas;
}

function cabecera() {
  return `
    <rect width="${W}" height="${H}" fill="${C.noche}"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${C.celeste}"/>
    <rect x="64" y="56" width="52" height="52" rx="12" fill="${C.celeste}"/>
    <text x="90" y="95" text-anchor="middle" font-family="${FUENTE}" font-size="32" font-weight="700" fill="${C.noche}">₿</text>
    <text x="134" y="92" font-family="${FUENTE}" font-size="28" fill="${C.papel}">Uy Crypto <tspan font-weight="700" fill="${C.celeste}">Noticias</tspan></text>`;
}

function svgTarjeta(nota) {
  const etiqueta = (nota.etiquetas?.[0] || "Cripto").toUpperCase();
  // Título en la zona 230–540 px; con 4 líneas se achica la letra.
  let lineas = partir(nota.titulo, 28, 3);
  let tam = 60;
  if (lineas.at(-1).endsWith("…")) {
    lineas = partir(nota.titulo, 34, 4);
    tam = 50;
  }
  const paso = Math.round(tam * 1.22);
  const y0 = 230 + tam + Math.round((310 - paso * lineas.length) / 2);
  const titulo = lineas
    .map((l, i) => `<text x="64" y="${y0 + i * paso}" font-family="${FUENTE}" font-size="${tam}" font-weight="700" fill="${C.papel}">${esc(l)}</text>`)
    .join("");
  const anchoChip = 32 + etiqueta.length * 14;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    ${cabecera()}
    <circle cx="${W + 40}" cy="${H / 2 + 40}" r="300" fill="none" stroke="${C.celeste}" stroke-opacity="0.12" stroke-width="60"/>
    <circle cx="${W + 40}" cy="${H / 2 + 40}" r="170" fill="${C.celeste}" fill-opacity="0.08"/>
    <rect x="64" y="160" width="${anchoChip}" height="40" rx="20" fill="${C.azul}"/>
    <text x="${64 + anchoChip / 2}" y="188" text-anchor="middle" font-family="${FUENTE}" font-size="20" font-weight="700" letter-spacing="1" fill="${C.papel}">${esc(etiqueta)}</text>
    ${titulo}
    <text x="64" y="${H - 48}" font-family="${FUENTE}" font-size="22" fill="${C.gris}">Noticias cripto para Latinoamérica</text>
  </svg>`;
}

async function svgGrafico(nota, moneda) {
  const url = `https://api.coingecko.com/api/v3/coins/${moneda.id}/market_chart?vs_currency=usd&days=30&interval=daily`;
  const r = await fetch(url, { headers: { Accept: "application/json" } });
  if (!r.ok) throw new Error(`CoinGecko respondió ${r.status}`);
  const precios = (await r.json()).prices.map(([t, p]) => ({ t, p }));
  if (precios.length < 5) throw new Error("CoinGecko devolvió pocos datos");

  const min = Math.min(...precios.map((d) => d.p));
  const max = Math.max(...precios.map((d) => d.p));
  const ultimo = precios.at(-1).p;
  const variacion = ((ultimo - precios[0].p) / precios[0].p) * 100;
  const color = variacion >= 0 ? "#3FB68B" : "#E5534B";

  // área del gráfico
  const gx = 64, gy = 250, gw = W - 128, gh = 300;
  const x = (i) => gx + (i / (precios.length - 1)) * gw;
  const y = (p) => gy + gh - ((p - min) / (max - min || 1)) * gh;
  const linea = precios.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.p).toFixed(1)}`).join(" ");
  const area = `${linea} L${x(precios.length - 1)},${gy + gh} L${gx},${gy + gh} Z`;

  const usd = (n) => "USD " + Math.round(n).toLocaleString("es-UY");
  const pct = `${variacion >= 0 ? "+" : ""}${variacion.toFixed(1).replace(".", ",")}%`;
  const fecha = new Date(precios.at(-1).t).toLocaleDateString("es-UY", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}" stop-opacity="0.35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    ${cabecera()}
    <text x="64" y="176" font-family="${FUENTE}" font-size="30" fill="${C.gris}">${esc(moneda.nombre)} (${moneda.simbolo}) · últimos 30 días</text>
    <text x="64" y="226" font-family="${FUENTE}" font-size="46" font-weight="700" fill="${C.papel}">${usd(ultimo)} <tspan font-size="36" fill="${color}">${pct}</tspan></text>
    <text x="${W - 64}" y="176" text-anchor="end" font-family="${FUENTE}" font-size="22" fill="${C.gris}">máx. ${usd(max)}</text>
    <text x="${W - 64}" y="206" text-anchor="end" font-family="${FUENTE}" font-size="22" fill="${C.gris}">mín. ${usd(min)}</text>
    <path d="${area}" fill="url(#g)"/>
    <path d="${linea}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <text x="64" y="${H - 36}" font-family="${FUENTE}" font-size="20" fill="${C.gris}">Datos: CoinGecko · al ${esc(fecha)}</text>
  </svg>`;
}

async function existe(f) {
  return fs.access(f).then(() => true, () => false);
}

await fs.mkdir(DIR_IMG, { recursive: true });
const notas = (await fs.readdir(DIR_NOTAS)).filter((f) => f.endsWith(".md"));
let creadas = 0;

for (const archivo of notas) {
  const id = archivo.replace(/\.md$/, "");
  const nota = await leerFrontmatter(path.join(DIR_NOTAS, archivo));

  const tarjeta = path.join(DIR_IMG, `${id}.png`);
  if (!(await existe(tarjeta))) {
    await sharp(Buffer.from(svgTarjeta(nota))).png().toFile(tarjeta);
    console.log(`✓ tarjeta ${id}.png`);
    creadas++;
  }

  if (nota.grafico) {
    const moneda = MONEDAS[String(nota.grafico).toLowerCase()];
    const grafico = path.join(DIR_IMG, `${id}-grafico.png`);
    if (!moneda) console.warn(`✗ ${id}: grafico "${nota.grafico}" no soportado (opciones: ${Object.keys(MONEDAS).join(", ")})`);
    else if (!(await existe(grafico))) {
      try {
        await sharp(Buffer.from(await svgGrafico(nota, moneda))).png().toFile(grafico);
        console.log(`✓ gráfico ${id}-grafico.png`);
        creadas++;
      } catch (e) {
        console.warn(`✗ ${id}: no se pudo generar el gráfico (${e.message}); la nota sale sin gráfico`);
      }
    }
  }
}
console.log(`${creadas} imagen(es) nueva(s).`);
