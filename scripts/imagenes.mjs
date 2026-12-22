// Genera las imágenes propias de cada nota (nunca se usan fotos de las fuentes), en cada idioma en que exista la nota.
// Los nombres de abajo son los de la versión en español; las de inglés y portugués llevan -en / -pt al final
// (<id>-en.png, <id>-grafico-pt.png…). La portada con ilustración es una sola para los tres idiomas.
//   public/notas/<id>.png          tarjeta de marca, para la web y la vista previa de los links
//   public/notas/<id>-grafico.png  gráfico de precio de 30 días, solo si la nota tiene `grafico: "<moneda>"`
//   public/marca.png               tarjeta de marca para compartir la portada y las páginas fijas (marca-en.png, marca-pt.png)
//   public/notas/<id>-portada.png  imagen de la nota en la portada de la web: la ilustración de ilustraciones/<id>.svg
//                                  (ver scripts/ilustraciones.mjs) o, si no hay, el tema en grande (y la línea de precio si hay gráfico)
//   public/notas/<id>-foto.jpg     si la nota tiene foto (fotos/<id>.jpg, ver scripts/instagram/foto.mjs): la foto a 1200×800,
//                                  para la portada de la web y la nota. Con foto, la tarjeta también lleva la foto de fondo.
// Solo crea las que faltan: una imagen ya generada no cambia más (las que llevan precio quedan "congeladas" al día de la nota).
//
// Uso: node scripts/imagenes.mjs
//      node scripts/imagenes.mjs --rehacer   vuelve a generar tarjetas y portadas (no las que llevan precio), p. ej. tras un cambio de diseño

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import opentype from "opentype.js";
import { DIR_NOTAS, RAIZ, leerFrontmatter } from "./lib.mjs";
import { leerIlustracion } from "./ilustraciones.mjs";
import { DIR_FOTOS } from "./instagram/cuentas.mjs";

const DIR_IMG = path.join(RAIZ, "public", "notas");

// Textos de las imágenes en cada idioma. `dir` es la carpeta de las notas; `sufijo`, el final del nombre del archivo.
const IDIOMAS = {
  es: {
    dir: DIR_NOTAS, sufijo: "", intl: "es", dolar: "USD ", nombre: "Uy Crypto Noticias",
    lema: "Noticias cripto explicadas para Latinoamérica", periodo: "últimos 30 días",
    maximo: "máx.", minimo: "mín.", datos: (f) => `Datos de CoinGecko al ${f}`,
    marca: { etiquetas: ["Qué pasó y por qué te importa"], titulo: "Noticias de bitcoin y criptomonedas para Latinoamérica" },
  },
  en: {
    dir: path.join(RAIZ, "src", "content", "en"), sufijo: "-en", intl: "en-US", dolar: "$", nombre: "Uy Crypto News",
    lema: "Latin American crypto news, explained", periodo: "last 30 days",
    maximo: "high", minimo: "low", datos: (f) => `Data: CoinGecko, as of ${f}`,
    marca: { etiquetas: ["What happened and why it matters"], titulo: "Bitcoin and crypto news from Latin America" },
  },
  pt: {
    dir: path.join(RAIZ, "src", "content", "pt"), sufijo: "-pt", intl: "pt-BR", dolar: "US$ ", nombre: "Uy Crypto Notícias",
    lema: "Notícias cripto explicadas para a América Latina", periodo: "últimos 30 dias",
    maximo: "máx.", minimo: "mín.", datos: (f) => `Dados da CoinGecko em ${f}`,
    marca: { etiquetas: ["O que aconteceu e por que importa"], titulo: "Notícias de bitcoin e criptomoedas na América Latina" },
  },
};
const W = 1200;
const H = 630;
// Los mismos colores que la web (src/layouts/Base.astro).
const C = {
  papel: "#F7F9FC", tinta: "#0F1F45", celeste: "#568BDE", azul: "#2A55A8", piedra: "#5B667D", linea: "#DFE6F2",
  subida: "#1E8A5A", bajada: "#C9362E",
};

// El texto se convierte en trazos con la misma fuente de la web, así la imagen sale igual
// en cualquier máquina (el runner de GitHub no tiene Schibsted Grotesk instalada).
const DIR_FUENTES = path.join(RAIZ, "node_modules", "@fontsource", "schibsted-grotesk", "files");
const fuentes = {};
async function fuente(peso) {
  if (!fuentes[peso]) {
    const buf = await fs.readFile(path.join(DIR_FUENTES, `schibsted-grotesk-latin-${peso}-normal.woff`));
    fuentes[peso] = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  }
  return fuentes[peso];
}
for (const peso of [400, 600, 800]) await fuente(peso);

/** Ancho de un texto en px. `tracking` en milésimas de em, como letter-spacing en CSS. */
/** Ubica cada letra con su kerning y el tracking, una por una, para poder redondear su posición (ver texto). */
function componer(t, { tam, peso = 400, tracking = 0 }) {
  const f = fuentes[peso];
  const escala = tam / f.unitsPerEm;
  const glifos = f.stringToGlyphs(t);
  const posiciones = [];
  let x = 0;
  glifos.forEach((g, i) => {
    posiciones.push(x);
    x += g.advanceWidth * escala + (tracking / 1000) * tam;
    // Para algunos pares, opentype.js devuelve un kerning no numérico: se toma como 0.
    const kern = glifos[i + 1] ? Number(f.getKerningValue(g, glifos[i + 1])) : 0;
    if (Number.isFinite(kern)) x += kern * escala;
  });
  return { glifos, posiciones, ancho: x - (glifos.length ? (tracking / 1000) * tam : 0) };
}

function ancho(t, estilo) {
  return componer(t, estilo).ancho;
}

/** Texto como <path>. `alinear: "fin"` lo alinea a la derecha de x. */
function texto(t, { x, y, tam, peso = 400, color = C.tinta, tracking = 0, alinear = "inicio" }) {
  const { glifos, posiciones, ancho: a } = componer(t, { tam, peso, tracking });
  const x0 = alinear === "fin" ? x - a : x;
  // Posiciones redondeadas: con algunos decimales largos, toPathData de opentype.js devuelve NaN.
  const r = (n) => Math.round(n * 100) / 100;
  const d = glifos.map((g, i) => g.getPath(r(x0 + posiciones[i]), r(y), tam).toPathData(1)).join("");
  if (d.includes("NaN")) throw new Error(`no se pudo dibujar el texto "${t}"`);
  return `<path d="${d}" fill="${color}"/>`;
}

/** Corta un texto en líneas que entren en `max` px, sin partir palabras.
 *  Si sobran palabras, la última línea termina en "…". */
function partir(t, max, maxLineas, estilo) {
  // Una sigla de moneda no se separa de su cifra ("USD 6.200" va siempre junto).
  const palabras = t.replace(/(?<=^|\s)(USD|US\$|BTC|ETH|R\$|\$)\s+(?=\d)/g, "$1\u00a0").split(/[ \t\n]+/);
  const lineas = [];
  while (palabras.length && lineas.length < maxLineas) {
    let linea = palabras.shift();
    while (palabras.length && ancho(`${linea} ${palabras[0]}`, estilo) <= max) linea += ` ${palabras.shift()}`;
    lineas.push(linea);
  }
  const cortado = palabras.length > 0;
  if (cortado) {
    let ultima = lineas.pop();
    while (ultima.includes(" ") && ancho(`${ultima}…`, estilo) > max) ultima = ultima.replace(/ [^ ]+$/, "");
    lineas.push(`${ultima}…`);
  }
  return { lineas, cortado };
}

// Monedas con gráfico: valor del campo `grafico` → id y nombre en CoinGecko
const MONEDAS = {
  bitcoin: { id: "bitcoin", nombre: "Bitcoin", simbolo: "BTC" },
  ethereum: { id: "ethereum", nombre: "Ethereum", simbolo: "ETH" },
  solana: { id: "solana", nombre: "Solana", simbolo: "SOL" },
  xrp: { id: "ripple", nombre: "XRP", simbolo: "XRP" },
};

/** Fondo, barra celeste y nombre del medio, como la cabecera de la web. */
function cabecera(nombre) {
  return `
    <rect width="${W}" height="${H}" fill="${C.papel}"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${C.celeste}"/>
    ${texto(nombre, { x: 64, y: 82, tam: 34, peso: 800, tracking: -20 })}`;
}

function svgTarjeta(nota, idioma) {
  const etiqueta = nota.etiquetas?.[0] || "Cripto";
  const max = W - 128;
  // Titular grande en hasta 3 líneas; si no entra, más chico en hasta 4 (y si tampoco, termina en "…").
  let estilo = { tam: 70, peso: 800, tracking: -30 };
  let { lineas, cortado } = partir(nota.titulo, max, 3, estilo);
  if (cortado) {
    estilo = { tam: 56, peso: 800, tracking: -25 };
    ({ lineas } = partir(nota.titulo, max, 4, estilo));
  }
  const paso = Math.round(estilo.tam * 1.06);
  // Bloque etiqueta + titular centrado en la franja 130–540 px.
  const alto = 44 + paso * lineas.length;
  const y0 = 130 + Math.round((410 - alto) / 2) + 28;
  const titular = lineas.map((l, i) => texto(l, { x: 64, y: y0 + 44 + estilo.tam * 0.8 + i * paso, ...estilo })).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    ${cabecera(idioma.nombre)}
    ${texto(etiqueta, { x: 64, y: y0, tam: 28, peso: 600, color: C.azul })}
    ${titular}
    <rect x="64" y="${H - 96}" width="${W - 128}" height="1" fill="${C.linea}"/>
    ${texto(idioma.lema, { x: 64, y: H - 50, tam: 24, color: C.piedra })}
  </svg>`;
}

/** Tarjeta con foto: la foto de fondo, oscurecida abajo, con la etiqueta y el titular en claro encima. */
async function tarjetaConFoto(foto, nota, idioma) {
  const etiqueta = nota.etiquetas?.[0] || "Cripto";
  const max = W - 128;
  let estilo = { tam: 62, peso: 800, tracking: -30 };
  let { lineas, cortado } = partir(nota.titulo, max, 3, estilo);
  if (cortado) {
    estilo = { tam: 50, peso: 800, tracking: -25 };
    ({ lineas } = partir(nota.titulo, max, 4, estilo));
  }
  const paso = Math.round(estilo.tam * 1.06);
  // El titular, pegado abajo; la etiqueta, en un recuadro amarillo justo encima.
  const ultima = H - 56;
  const primera = ultima - paso * (lineas.length - 1);
  const yEtiqueta = primera - estilo.tam * 0.8 - 40;
  const estiloEtiqueta = { tam: 26, peso: 600 };
  const anchoEtiqueta = ancho(etiqueta, estiloEtiqueta);
  const capa = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.tinta}" stop-opacity="0.35"/>
      <stop offset="0.3" stop-color="${C.tinta}" stop-opacity="0.1"/>
      <stop offset="0.55" stop-color="${C.tinta}" stop-opacity="0.6"/>
      <stop offset="1" stop-color="${C.tinta}" stop-opacity="0.95"/>
    </linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#v)"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${C.celeste}"/>
    ${texto(idioma.nombre, { x: 64, y: 82, tam: 34, peso: 800, tracking: -20, color: C.papel })}
    <rect x="64" y="${yEtiqueta - 32}" width="${Math.ceil(anchoEtiqueta) + 28}" height="44" rx="4" fill="#E8A900"/>
    ${texto(etiqueta, { x: 78, y: yEtiqueta, ...estiloEtiqueta, color: C.tinta })}
    ${lineas.map((l, i) => texto(l, { x: 64, y: primera + i * paso, ...estilo, color: C.papel })).join("")}
  </svg>`;
  return sharp(foto)
    .resize(W, H, { fit: "cover", position: "attention" })
    .composite([{ input: Buffer.from(capa) }])
    .png()
    .toBuffer();
}

/** Escribe un archivo solo si cambió; devuelve si lo escribió. */
async function guardarSiCambio(archivo, datos) {
  const anterior = await fs.readFile(archivo).catch(() => null);
  if (anterior && anterior.equals(datos)) return false;
  await fs.writeFile(archivo, datos);
  return true;
}

/** Precios diarios de los últimos 30 días (una sola consulta por moneda en cada corrida). */
const cachePrecios = {};
function preciosDe(moneda) {
  cachePrecios[moneda.id] ??= (async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${moneda.id}/market_chart?vs_currency=usd&days=30&interval=daily`;
    const r = await fetch(url, { headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error(`CoinGecko respondió ${r.status}`);
    const precios = (await r.json()).prices.map(([t, p]) => ({ t, p }));
    if (precios.length < 5) throw new Error("CoinGecko devolvió pocos datos");
    return precios;
  })();
  return cachePrecios[moneda.id];
}

// Portada: color de fondo por tema. Los temas que no están acá reciben siempre el mismo color según su nombre.
const PW = 1200;
const PH = 800;
const FONDOS = {
  tinta: { fondo: C.tinta, letra: C.papel },
  azul: { fondo: C.azul, letra: C.papel },
  celeste: { fondo: C.celeste, letra: C.tinta },
  sol: { fondo: "#E8A900", letra: C.tinta },
  claro: { fondo: "#DCE6F5", letra: C.tinta },
};
const TEMAS = { bitcoin: "sol", ethereum: "azul", stablecoins: "celeste", regulación: "tinta", etf: "claro" };
function fondoDe(tema) {
  const clave = TEMAS[tema.toLowerCase()];
  if (clave) return FONDOS[clave];
  const otros = ["tinta", "azul", "celeste", "claro"];
  const h = [...tema.toLowerCase()].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7);
  return FONDOS[otros[h % otros.length]];
}

/** Palabra de la portada: la moneda si la nota tiene gráfico; si no, la primera etiqueta que no sea
 *  genérica (así no salen varias portadas iguales que dicen "Bitcoin"). */
const GENERICAS = new Set(["bitcoin", "ethereum", "cripto", "criptomonedas", "criptomoedas", "crypto", "mercado", "market", "markets"]);
function temaDe(nota) {
  const etiquetas = nota.etiquetas ?? [];
  if (nota.grafico) return MONEDAS[String(nota.grafico).toLowerCase()]?.nombre ?? etiquetas[0] ?? "Cripto";
  return etiquetas.find((e) => !GENERICAS.has(e.toLowerCase())) ?? etiquetas[0] ?? "Cripto";
}

function svgPortada(nota, precios) {
  const tema = temaDe(nota);
  const { fondo, letra } = fondoDe(tema);
  // El tema ocupa el ancho disponible, con un tope para las palabras cortas.
  const base = { tam: 100, peso: 800, tracking: -40 };
  const tam = Math.min(260, Math.floor(((PW - 128) / ancho(tema, base)) * 100));
  let linea = "";
  if (precios) {
    // La línea de precio de 30 días, detrás de la palabra, en la mitad de arriba.
    const min = Math.min(...precios.map((d) => d.p));
    const max = Math.max(...precios.map((d) => d.p));
    const x = (i) => (i / (precios.length - 1)) * PW;
    const y = (p) => 90 + (1 - (p - min) / (max - min || 1)) * 330;
    const d = precios.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v.p).toFixed(1)}`).join(" ");
    linea = `<path d="${d} L${PW},${PH} L0,${PH} Z" fill="${letra}" fill-opacity="0.08"/>
      <path d="${d}" fill="none" stroke="${letra}" stroke-opacity="0.45" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}">
    <rect width="${PW}" height="${PH}" fill="${fondo}"/>
    ${linea}
    ${texto(tema, { x: 60, y: PH - 64 - Math.round(tam * 0.22), tam, peso: 800, tracking: -40, color: letra })}
  </svg>`;
}

async function svgGrafico(nota, moneda, idioma) {
  const precios = await preciosDe(moneda);

  const min = Math.min(...precios.map((d) => d.p));
  const max = Math.max(...precios.map((d) => d.p));
  const ultimo = precios.at(-1).p;
  const variacion = ((ultimo - precios[0].p) / precios[0].p) * 100;
  const color = variacion >= 0 ? C.subida : C.bajada;

  // área del gráfico
  const gx = 64, gy = 280, gw = W - 128, gh = 240;
  const x = (i) => gx + (i / (precios.length - 1)) * gw;
  const y = (p) => gy + gh - ((p - min) / (max - min || 1)) * gh;
  const linea = precios.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.p).toFixed(1)}`).join(" ");
  const area = `${linea} L${x(precios.length - 1)},${gy + gh} L${gx},${gy + gh} Z`;

  const usd = (n) => idioma.dolar + Math.round(n).toLocaleString(idioma.intl, { useGrouping: "always" });
  // Mismo formato que antes en español ("−22,2 %"); en inglés, "−22.2%".
  const cifra = Math.abs(variacion).toLocaleString(idioma.intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const pct = `${variacion >= 0 ? "+" : "−"}${cifra}${idioma.intl.startsWith("en") ? "" : " "}%`;
  const fecha = new Date(precios.at(-1).t).toLocaleDateString(idioma.intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const precio = { tam: 60, peso: 800, tracking: -30 };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}" stop-opacity="0.18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    ${cabecera(idioma.nombre)}
    ${texto(`${moneda.nombre} (${moneda.simbolo}), ${idioma.periodo}`, { x: 64, y: 170, tam: 28, peso: 600, color: C.azul })}
    ${texto(usd(ultimo), { x: 64, y: 236, ...precio })}
    ${texto(pct, { x: 64 + ancho(usd(ultimo), precio) + 20, y: 236, tam: 40, peso: 800, color })}
    ${texto(`${idioma.maximo} ${usd(max)}`, { x: W - 64, y: 200, tam: 24, color: C.piedra, alinear: "fin" })}
    ${texto(`${idioma.minimo} ${usd(min)}`, { x: W - 64, y: 234, tam: 24, color: C.piedra, alinear: "fin" })}
    <rect x="${gx}" y="${gy + gh}" width="${gw}" height="1" fill="${C.linea}"/>
    <path d="${area}" fill="url(#g)"/>
    <path d="${linea}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    ${texto(idioma.datos(fecha), { x: 64, y: H - 44, tam: 22, color: C.piedra })}
  </svg>`;
}

async function existe(f) {
  return fs.access(f).then(() => true, () => false);
}

await fs.mkdir(DIR_IMG, { recursive: true });
const notas = (await fs.readdir(DIR_NOTAS)).filter((f) => f.endsWith(".md"));
let creadas = 0;

const rehacer = process.argv.includes("--rehacer");

for (const archivo of notas) {
  const id = archivo.replace(/.md$/, "");
  const original = await leerFrontmatter(path.join(DIR_NOTAS, archivo));
  const moneda = original.grafico ? MONEDAS[String(original.grafico).toLowerCase()] : null;
  if (original.grafico && !moneda) console.warn(`✗ ${id}: grafico "${original.grafico}" no soportado (opciones: ${Object.keys(MONEDAS).join(", ")})`);
  const ilustracion = await leerIlustracion(id);
  const foto = await fs.readFile(path.join(DIR_FOTOS, `${id}.jpg`)).catch(() => null);

  // Con foto: la foto a 1200×800 para la portada de la web y la nota. Se rehace si la foto cambió.
  if (foto) {
    const jpg = await sharp(foto).resize(PW, PH, { fit: "cover", position: "attention" }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    if (await guardarSiCambio(path.join(DIR_IMG, `${id}-foto.jpg`), jpg)) {
      console.log(`✓ foto ${id}-foto.jpg`);
      creadas++;
    }
  }
  // Si se quitó la foto (foto.mjs quitar), se borra la suya y las tarjetas vuelven a ser sin foto.
  const fotoQuitada = !foto && (await existe(path.join(DIR_IMG, `${id}-foto.jpg`)));
  if (fotoQuitada) {
    await fs.rm(path.join(DIR_IMG, `${id}-foto.jpg`));
    console.log(`✓ ${id}: sin foto, se rehace su tarjeta`);
  }

  // La portada con ilustración es la misma para los tres idiomas. Se dibuja siempre y se guarda solo si cambió,
  // así una ilustración corregida reemplaza a la anterior.
  if (ilustracion) {
    const portada = path.join(DIR_IMG, `${id}-portada.png`);
    const png = await sharp(Buffer.from(ilustracion)).png().toBuffer();
    const anterior = await fs.readFile(portada).catch(() => null);
    if (!anterior || !anterior.equals(png)) {
      await fs.writeFile(portada, png);
      console.log(`✓ portada ${id}-portada.png (ilustración)`);
      creadas++;
    }
  }

  for (const [lang, idioma] of Object.entries(IDIOMAS)) {
    const md = path.join(idioma.dir, archivo);
    if (!(await existe(md))) continue; // la nota todavía no está en este idioma
    const nota = lang === "es" ? original : await leerFrontmatter(md);
    const nombre = (base) => `${base}${idioma.sufijo}.png`;

    const tarjeta = path.join(DIR_IMG, nombre(id));
    if (foto) {
      // La tarjeta con foto se dibuja siempre y se guarda si cambió: así una foto elegida después la reemplaza.
      if (await guardarSiCambio(tarjeta, await tarjetaConFoto(foto, nota, idioma))) {
        console.log(`✓ tarjeta ${nombre(id)} (con foto)`);
        creadas++;
      }
    } else if (rehacer || fotoQuitada || !(await existe(tarjeta))) {
      await sharp(Buffer.from(svgTarjeta(nota, idioma))).png().toFile(tarjeta);
      console.log(`✓ tarjeta ${nombre(id)}`);
      creadas++;
    }

    const grafico = path.join(DIR_IMG, nombre(`${id}-grafico`));
    if (moneda && !(await existe(grafico))) {
      try {
        await sharp(Buffer.from(await svgGrafico(nota, moneda, idioma))).png().toFile(grafico);
        console.log(`✓ gráfico ${nombre(`${id}-grafico`)}`);
        creadas++;
      } catch (e) {
        console.warn(`✗ ${id} (${lang}): no se pudo generar el gráfico (${e.message}); la nota sale sin gráfico`);
      }
    }

    // Sin ilustración, la portada tipográfica, con las etiquetas de cada idioma.
    // La que lleva línea de precio queda congelada como el gráfico.
    const portada = path.join(DIR_IMG, nombre(`${id}-portada`));
    if (!ilustracion && (!(await existe(portada)) || (rehacer && !moneda))) {
      let precios = null;
      if (moneda) precios = await preciosDe(moneda).catch((e) => (console.warn(`✗ ${id}: portada sin línea de precio (${e.message})`), null));
      await sharp(Buffer.from(svgPortada(nota, precios))).png().toFile(portada);
      console.log(`✓ portada ${nombre(`${id}-portada`)}`);
      creadas++;
    }
  }
}
// La tarjeta de marca de cada idioma (portada y páginas fijas, al compartir el link).
for (const idioma of Object.values(IDIOMAS)) {
  const marca = path.join(RAIZ, "public", `marca${idioma.sufijo}.png`);
  if (rehacer || !(await existe(marca))) {
    await sharp(Buffer.from(svgTarjeta(idioma.marca, idioma))).png().toFile(marca);
    console.log(`✓ marca marca${idioma.sufijo}.png`);
    creadas++;
  }
}
console.log(`${creadas} imagen(es) nueva(s).`);
