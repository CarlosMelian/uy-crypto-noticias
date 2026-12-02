// Avisa a los buscadores que usan IndexNow (Bing, Yandex, Seznam, Naver…) qué páginas cambiaron:
// las portadas y las notas de los últimos 2 días (las del sitemap de noticias). Lo corre el workflow tras publicar.
// Google no usa IndexNow: a Google le llegan los sitemaps (robots.txt y Search Console).
// Uso: node scripts/indexnow.mjs https://uycryptonews.com
import fs from "node:fs/promises";
import path from "node:path";
import { RAIZ } from "./lib.mjs";

const CLAVE = "6a72279933cfc6c38e30704174e7fa1b"; // la misma que public/<clave>.txt
const sitio = (process.argv[2] || "").replace(/\/$/, "");
if (!sitio.startsWith("https://")) throw new Error("Falta la URL del sitio (https://…)");

const noticias = await fs.readFile(path.join(RAIZ, "dist", "news-sitemap.xml"), "utf8");
const urls = [
  `${sitio}/`, `${sitio}/en/`, `${sitio}/pt/`,
  ...[...noticias.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
];
const respuesta = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(sitio).host, key: CLAVE, keyLocation: `${sitio}/${CLAVE}.txt`, urlList: urls }),
});
// 200 y 202 son éxito. Un error no frena la publicación: la web ya está arriba.
console.log(`IndexNow: ${respuesta.status} (${urls.length} URL)`);
