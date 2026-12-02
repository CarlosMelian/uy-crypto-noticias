// Renderiza el carrusel de una nota en cada idioma que tenga JSON (instagram/carruseles/<lang>/<id>.json).
// Usa el Chrome instalado (puppeteer-core): no descarga un navegador ni paga una API de imágenes.
//
// Uso: node scripts/instagram/render.mjs <id> [<id>…]
// Salida: public/instagram/<lang>/<id>/01.jpg… (JPEG: la API de Instagram no acepta PNG).
// La web las sirve, y de ahí las baja Instagram al publicar.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { pathToFileURL } from "node:url";
import { leerFrontmatter } from "../lib.mjs";
import { IDIOMAS_IG, DIR_CARRUSELES, DIR_PLACAS, RAIZ } from "./cuentas.mjs";
import { documentoHTML, revisar } from "../../instagram/plantilla/slides.mjs";

const CHROMES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const ids = process.argv.slice(2).map((a) => a.replace(/\.(md|json)$/, ""));
if (!ids.length) {
  console.error("Uso: node scripts/instagram/render.mjs <id-de-la-nota> […]");
  process.exit(1);
}
const chrome = CHROMES.find((c) => existsSync(c));
if (!chrome) throw new Error("No encontré Chrome. Pasa la ruta con CHROME_PATH=…");

// La imagen del idioma si existe; si no, la compartida (ver scripts/imagenes.mjs).
const imagen = (base, lang) => {
  for (const a of [`${base}-${lang}.png`, `${base}.png`]) {
    const p = path.join(RAIZ, "public", "notas", a);
    if (existsSync(p)) return pathToFileURL(p).href;
  }
  return null;
};

const navegador = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--allow-file-access-from-files"] });
let fallas = 0;

for (const id of ids) {
  for (const [lang, cuenta] of Object.entries(IDIOMAS_IG)) {
    const json = path.join(DIR_CARRUSELES, lang, `${id}.json`);
    if (!existsSync(json)) {
      console.warn(`· ${id} (${lang}): sin carrusel`);
      continue;
    }
    try {
      const carrusel = JSON.parse(await fs.readFile(json, "utf8"));
      const md = path.join(RAIZ, "src", "content", cuenta.carpetaNotas, `${id}.md`);
      if (!existsSync(md)) throw new Error(`no existe la nota ${path.relative(RAIZ, md)}`);
      const nota = await leerFrontmatter(md);
      const portada = imagen(`${id}-portada`, lang);
      const grafico = nota.grafico ? imagen(`${id}-grafico`, lang) : null;

      const { errores, avisos } = revisar(carrusel, { tieneGrafico: Boolean(grafico) });
      if (errores.length) throw new Error(`\n  · ${errores.join("\n  · ")}`);

      const ctx = {
        lang,
        nombre: cuenta.nombre,
        textos: cuenta.textos,
        dominio: cuenta.web.replace(/^https:\/\//, "").replace(/\/$/, ""),
        fuentes: [...new Set(nota.fuentes.map((f) => f.nombre))],
        portada,
        grafico,
      };

      const pagina = await navegador.newPage();
      await pagina.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
      // Se abre como archivo para que carguen las fuentes y las imágenes locales; queda como vista previa.
      const vista = path.join(RAIZ, "instagram", "plantilla", `.vista-${lang}.html`);
      await fs.writeFile(vista, documentoHTML(carrusel, ctx), "utf8");
      await pagina.goto(pathToFileURL(vista).href, { waitUntil: "networkidle0" });
      await pagina.evaluate(() => document.fonts.ready);

      // Red de seguridad: si un texto no entra, se achica. Por debajo de 0,85 hay que acortarlo.
      const ajustes = await pagina.evaluate(() => {
        const r = [];
        document.querySelectorAll(".slide").forEach((placa, i) => {
          const cuerpo = placa.querySelector(".cuerpo");
          let escala = 1;
          while (cuerpo && cuerpo.scrollHeight > cuerpo.clientHeight + 1 && escala > 0.7) {
            escala = Math.round((escala - 0.02) * 100) / 100;
            placa.style.setProperty("--escala", String(escala));
          }
          if (escala < 1) r.push({ placa: i + 1, escala });
        });
        return r;
      });

      const destino = path.join(DIR_PLACAS, lang, id);
      await fs.rm(destino, { recursive: true, force: true });
      await fs.mkdir(destino, { recursive: true });
      const placas = await pagina.$$(".slide");
      for (const [i, placa] of placas.entries()) {
        await placa.screenshot({ path: path.join(destino, `${String(i + 1).padStart(2, "0")}.jpg`), type: "jpeg", quality: 90 });
      }
      await pagina.close();

      console.log(`✓ ${id} (${lang}): ${placas.length} placas → ${path.relative(RAIZ, destino)}`);
      for (const a of avisos) console.log(`  ⚠ ${a}`);
      for (const a of ajustes) console.log(`  ⚠ placa ${a.placa} achicada a ${a.escala}${a.escala < 0.85 ? " ← acorta el texto" : ""}`);
    } catch (e) {
      fallas++;
      console.error(`✗ ${id} (${lang}): ${e.message}`);
    }
  }
}
await navegador.close();
if (fallas) process.exit(1);
