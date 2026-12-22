// Foto real de una nota, de Openverse (https://openverse.org): fotos con licencia libre de Wikimedia Commons,
// Flickr y otros. Nunca se usan fotos de las fuentes de la nota.
// Solo licencias que permiten uso comercial y modificación sin compartir igual: CC0, dominio público y CC BY
// (esta última exige crédito: la web y el carrusel lo muestran junto a la foto).
//
// Uso:
//   node scripts/instagram/foto.mjs buscar <id> "<búsqueda en inglés>"   hoja con hasta 9 candidatas numeradas
//   node scripts/instagram/foto.mjs elegir <id> <número>                  guarda la elegida en fotos/<id>.jpg
//   node scripts/instagram/foto.mjs quitar <id>                           la nota vuelve a llevar la ilustración
//
// La foto es una por nota y sirve para todo: la web (portada, nota y tarjeta para compartir, ver scripts/imagenes.mjs)
// y el carrusel de Instagram (render.mjs). Se guarda entera, sin recortar: cada uso la recorta a su medida.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { DIR_FOTOS } from "./cuentas.mjs";

const DIR_CANDIDATAS = path.join(os.tmpdir(), "uy-fotos");
// Mínimos para que no se vea borrosa: recortada a 4:5 (el carrusel, 1080 px de ancho) y a lo ancho (la web, 1200 px).
const MIN_ANCHO_RECORTE = 640;
const MIN_ANCHO = 900;
const LADO_MAXIMO = 2000; // la que se guarda
const AGENTE = { "User-Agent": "uy-crypto-noticias/1.0 (carruseles de noticias)" };

const [accion, id, arg] = process.argv.slice(2);
const uso = () => {
  console.error('Uso: foto.mjs buscar <id> "<búsqueda>" | elegir <id> <número> | quitar <id>');
  process.exit(1);
};
if (!accion || !id) uso();
const idLimpio = id.replace(/\.(md|json)$/, "");
const archivoCandidatas = path.join(DIR_CANDIDATAS, `${idLimpio}.json`);

async function bajar(url) {
  const r = await fetch(url, { headers: AGENTE, redirect: "follow" });
  if (!r.ok) throw new Error(`No se pudo bajar ${url} (${r.status})`);
  return Buffer.from(await r.arrayBuffer());
}

const LICENCIAS = { cc0: "CC0", pdm: "dominio público", by: "CC BY" };

if (accion === "buscar") {
  if (!arg) uso();
  // Sin registrarse, Openverse da 20 por página y pocas consultas por día: una sola consulta por búsqueda.
  // Con OPENVERSE_CLIENT_ID y OPENVERSE_CLIENT_SECRET (registro gratis, ver api.openverse.org) el límite es mucho mayor.
  const cabeceras = { ...AGENTE };
  let porPagina = "20";
  if (process.env.OPENVERSE_CLIENT_ID && process.env.OPENVERSE_CLIENT_SECRET) {
    const t = await fetch("https://api.openverse.org/v1/auth_tokens/token/", {
      method: "POST",
      headers: { ...AGENTE, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: process.env.OPENVERSE_CLIENT_ID,
        client_secret: process.env.OPENVERSE_CLIENT_SECRET,
      }),
    });
    if (!t.ok) throw new Error(`Openverse no dio el token (${t.status}): revisa OPENVERSE_CLIENT_ID y OPENVERSE_CLIENT_SECRET`);
    cabeceras.Authorization = `Bearer ${(await t.json()).access_token}`;
    porPagina = "50";
  }
  const q = new URLSearchParams({ q: arg, license: "cc0,pdm,by", category: "photograph", mature: "false", page_size: porPagina });
  const r = await fetch(`https://api.openverse.org/v1/images/?${q}`, { headers: cabeceras });
  if (r.status === 429) {
    console.log("Openverse: se agotó la cuota de búsquedas por hoy. Sigue sin foto: la portada lleva la ilustración.");
    process.exit(0);
  }
  if (!r.ok) throw new Error(`Openverse respondió ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const { results = [] } = await r.json();
  // Solo las que aguantan el recorte a 4:5 sin verse borrosas.
  const utiles = results.filter((f) => f.width >= MIN_ANCHO && f.height && Math.min(f.width, f.height * 0.8) >= MIN_ANCHO_RECORTE);

  const W = 360, H = 450, G = 12;
  const candidatas = [];
  const piezas = [];
  for (const f of utiles) {
    if (candidatas.length === 9) break;
    let mini;
    try {
      mini = await sharp(await bajar(f.thumbnail || f.url)).resize(W, H, { fit: "cover", position: "attention" }).toBuffer();
    } catch {
      continue; // la foto ya no está en su sitio: se salta
    }
    const n = candidatas.length + 1;
    const num = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <rect x="10" y="10" width="64" height="64" rx="8" fill="#0f1f45"/>
      <text x="42" y="57" font-family="Arial" font-weight="700" font-size="40" fill="#fff" text-anchor="middle">${n}</text></svg>`);
    piezas.push({ input: await sharp(mini).composite([{ input: num }]).toBuffer(), left: G + ((n - 1) % 3) * (W + G), top: G + Math.floor((n - 1) / 3) * (H + G) });
    candidatas.push({
      n,
      titulo: f.title,
      autor: f.creator || null,
      licencia: `${LICENCIAS[f.license] ?? f.license.toUpperCase()}${f.license === "by" && f.license_version ? ` ${f.license_version}` : ""}`,
      urlLicencia: f.license_url,
      origen: f.foreign_landing_url,
      proveedor: f.source || f.provider,
      archivo: f.url,
      busqueda: arg,
    });
  }
  if (!candidatas.length) {
    console.log(`Sin fotos útiles para "${arg}" (${results.length} resultados, ninguno con resolución suficiente). Prueba otra búsqueda, en inglés: más simple o más concreta.`);
    process.exit(0);
  }
  await fs.mkdir(DIR_CANDIDATAS, { recursive: true });
  await fs.writeFile(archivoCandidatas, JSON.stringify(candidatas, null, 2));
  const filas = Math.ceil(piezas.length / 3);
  const hoja = path.join(DIR_CANDIDATAS, `${idLimpio}.jpg`);
  await sharp({ create: { width: G + 3 * (W + G), height: G + filas * (H + G), channels: 3, background: "#888" } })
    .composite(piezas)
    .jpeg({ quality: 85 })
    .toFile(hoja);
  for (const c of candidatas) console.log(`${c.n}. ${c.titulo || "(sin título)"} — ${c.autor ?? "autor desconocido"}, ${c.licencia} (${c.proveedor})`);
  console.log(`\nHoja: ${hoja}\nMírala y elige con: node scripts/instagram/foto.mjs elegir ${idLimpio} <número>`);
} else if (accion === "elegir") {
  const n = Number(arg);
  if (!existsSync(archivoCandidatas)) throw new Error(`Primero busca: foto.mjs buscar ${idLimpio} "<búsqueda>"`);
  const c = JSON.parse(await fs.readFile(archivoCandidatas, "utf8")).find((x) => x.n === n);
  if (!c) throw new Error(`No hay candidata ${arg}`);
  if (c.licencia.startsWith("CC BY") && !c.autor) throw new Error("Esa foto es CC BY y no tiene autor para el crédito: elige otra");
  await fs.mkdir(DIR_FOTOS, { recursive: true });
  await sharp(await bajar(c.archivo))
    .rotate()
    .resize(LADO_MAXIMO, LADO_MAXIMO, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(DIR_FOTOS, `${idLimpio}.jpg`));
  const { n: _n, ...credito } = c;
  await fs.writeFile(path.join(DIR_FOTOS, `${idLimpio}.json`), JSON.stringify(credito, null, 2) + "\n");
  console.log(`✓ fotos/${idLimpio}.jpg — ${c.autor ?? "sin autor"}, ${c.licencia}. La usan la web y el carrusel.`);
} else if (accion === "quitar") {
  for (const ext of ["jpg", "json"]) await fs.rm(path.join(DIR_FOTOS, `${idLimpio}.${ext}`), { force: true });
  console.log(`✓ ${idLimpio}: sin foto; la nota lleva la ilustración.`);
} else uso();
