// Utilidades compartidas por los scripts.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Parser from "rss-parser";
import { FUENTES } from "./fuentes.mjs";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DIR_NOTAS = path.join(RAIZ, "src", "content", "noticias");
export const ARCHIVO_VISTAS = path.join(RAIZ, "data", "vistas.json");
export const ARCHIVO_PENDIENTES = path.join(RAIZ, "data", "pendientes-telegram.json");
export const ARCHIVO_CANDIDATOS = path.join(RAIZ, "data", "candidatos.json");
export const DIAS_MEMORIA = 14;

export async function leerJson(archivo, porDefecto) {
  try {
    return JSON.parse(await fs.readFile(archivo, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return porDefecto;
    throw e;
  }
}

export async function escribirJson(archivo, datos) {
  await fs.mkdir(path.dirname(archivo), { recursive: true });
  await fs.writeFile(archivo, JSON.stringify(datos, null, 2) + "\n", "utf8");
}

export function aTexto(html = "") {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<\/(p|div|h\d|li|br)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

export function normalizarUrl(url) {
  try {
    const u = new URL(url);
    u.hash = "";
    for (const k of [...u.searchParams.keys()]) if (k.startsWith("utm_")) u.searchParams.delete(k);
    return u.href;
  } catch {
    return url;
  }
}

export function slugificar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 50)
    .replace(/-$/, "");
}

/** URLs evaluadas en los últimos DIAS_MEMORIA días. */
export async function cargarVistas() {
  const vistas = await leerJson(ARCHIVO_VISTAS, []);
  const limite = Date.now() - DIAS_MEMORIA * 86400 * 1000;
  return vistas.filter((v) => new Date(v.fecha).getTime() >= limite);
}

/** Lee todos los feeds y devuelve los items publicados en las últimas `horas` horas. */
export async function leerFeeds(horas) {
  const parser = new Parser({
    timeout: 20000,
    headers: { "User-Agent": "Mozilla/5.0 (compatible; NewsReader/1.0)" },
  });
  const desde = Date.now() - horas * 3600 * 1000;
  const resultados = await Promise.allSettled(
    FUENTES.map(async (fuente) => {
      const feed = await parser.parseURL(fuente.url);
      return feed.items.map((item) => ({
        fuente: fuente.nombre,
        titulo: (item.title || "").trim(),
        url: normalizarUrl(item.link || ""),
        fecha: new Date(item.isoDate || item.pubDate || 0),
        texto: aTexto(item["content:encoded"] || item.content || item.contentSnippet || item.summary || ""),
      }));
    }),
  );
  const items = [];
  resultados.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(`✓ ${FUENTES[i].nombre}: ${r.value.length} items`);
      items.push(...r.value);
    } else {
      console.warn(`✗ ${FUENTES[i].nombre}: ${r.reason?.message || r.reason}`);
    }
  });
  return items.filter((it) => it.url && it.titulo && it.fecha.getTime() >= desde);
}

/** Lee el frontmatter (JSON por línea) de una nota. */
export async function leerFrontmatter(archivo) {
  const txt = await fs.readFile(archivo, "utf8");
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) throw new Error(`Sin frontmatter: ${archivo}`);
  const datos = {};
  for (const linea of m[1].split(/\r?\n/)) {
    const i = linea.indexOf(":");
    if (i < 0) continue;
    const clave = linea.slice(0, i).trim();
    const valor = linea.slice(i + 1).trim();
    try {
      datos[clave] = JSON.parse(valor);
    } catch {
      datos[clave] = valor;
    }
  }
  return datos;
}

/** Títulos de las últimas `n` notas publicadas, para no repetir temas. */
export async function titulosRecientes(n = 20) {
  const archivos = (await fs.readdir(DIR_NOTAS).catch(() => [])).filter((f) => f.endsWith(".md")).sort().slice(-n);
  const titulos = [];
  for (const f of archivos) {
    const fm = await leerFrontmatter(path.join(DIR_NOTAS, f));
    if (fm.titulo) titulos.push({ id: f.replace(/\.md$/, ""), titulo: fm.titulo });
  }
  return titulos;
}

/** Pasa las notas indicadas a la cola de Telegram (usa el campo `telegram` del frontmatter). */
export async function encolarTelegram(ids) {
  const pendientes = await leerJson(ARCHIVO_PENDIENTES, []);
  for (const id of ids) {
    if (pendientes.some((p) => p.id === id)) continue;
    const fm = await leerFrontmatter(path.join(DIR_NOTAS, `${id}.md`));
    for (const campo of ["titulo", "resumen", "telegram", "fuentes"]) {
      if (!fm[campo]) throw new Error(`La nota ${id} no tiene el campo "${campo}"`);
    }
    pendientes.push({ id, titulo: fm.titulo, texto: fm.telegram, fuente: fm.fuentes[0] });
  }
  await escribirJson(ARCHIVO_PENDIENTES, pendientes);
  return pendientes;
}
