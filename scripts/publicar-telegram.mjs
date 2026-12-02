// Publica en el canal de Telegram las notas encoladas en data/pendientes-telegram.json,
// con link a la nota en nuestra web. Se corre DESPUÉS de que la web se publicó.
//
// Uso:
//   node scripts/publicar-telegram.mjs           publica y vacía la cola
//   node scripts/publicar-telegram.mjs --prueba  muestra los mensajes sin enviarlos
//
// Variables de entorno:
//   TELEGRAM_BOT_TOKEN   token que da @BotFather
//   TELEGRAM_CHANNEL_ID  @nombre_del_canal o el id numérico (-100...)
//   SITE_URL             URL pública de la web, ej. https://uycryptonoticias.com
//   BASE_PATH            default "/" (en GitHub Pages sin dominio: "/nombre-del-repo/")

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARCHIVO_PENDIENTES = path.join(RAIZ, "data", "pendientes-telegram.json");
const ARCHIVO_ENVIADOS = path.join(RAIZ, "data", "enviados-telegram.json");
const PRUEBA = process.argv.includes("--prueba");

const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHANNEL_ID } = process.env;
const SITE_URL = (process.env.SITE_URL || "http://localhost:4321").replace(/\/$/, "");
const BASE_PATH = ("/" + (process.env.BASE_PATH || "/").replace(/^\/|\/$/g, "") + "/").replace("//", "/");

const escapar = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

function armarMensaje(nota, url) {
  return (
    `<b>${escapar(nota.titulo)}</b>\n\n` +
    `${escapar(nota.texto)}\n\n` +
    `👉 <a href="${url}">Lee la nota completa</a>\n` +
    `<i>Fuente: ${escapar(nota.fuente.nombre)}</i>`
  );
}

/** Espera a que la página de la nota responda 200 (el deploy puede tardar unos segundos en propagarse). */
async function esperarPagina(url, intentos = 12) {
  for (let i = 0; i < intentos; i++) {
    try {
      const r = await fetch(url, { method: "HEAD" });
      if (r.ok) return true;
    } catch {}
    await esperar(10000);
  }
  return false;
}

/** Imagen para el mensaje: el gráfico si la nota lo tiene, si no la tarjeta (las genera scripts/imagenes.mjs). */
async function imagenDe(id) {
  for (const nombre of [`${id}-grafico.png`, `${id}.png`]) {
    const f = path.join(RAIZ, "public", "notas", nombre);
    if (await fs.access(f).then(() => true, () => false)) return f;
  }
  return null;
}

async function enviar(texto, url, imagen) {
  let r;
  if (imagen) {
    // Va como foto (gráfico o tarjeta), con el texto como epígrafe (máx. 1024 caracteres)
    const form = new FormData();
    form.append("chat_id", TELEGRAM_CHANNEL_ID);
    form.append("caption", texto);
    form.append("parse_mode", "HTML");
    form.append("photo", new Blob([await fs.readFile(imagen)], { type: "image/png" }), path.basename(imagen));
    r = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendPhoto`, { method: "POST", body: form });
  } else {
    // Sin imagen (no debería pasar): mensaje de texto con vista previa del link
    r = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHANNEL_ID,
        text: texto,
        parse_mode: "HTML",
        link_preview_options: { url, prefer_large_media: true },
      }),
    });
  }
  const datos = await r.json();
  if (!datos.ok) {
    const err = new Error(`Telegram respondió ${datos.error_code}: ${datos.description}`);
    err.reintentarEn = datos.parameters?.retry_after;
    throw err;
  }
  return datos.result.message_id;
}

async function main() {
  let pendientes;
  try {
    pendientes = JSON.parse(await fs.readFile(ARCHIVO_PENDIENTES, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") pendientes = [];
    else throw e;
  }
  if (pendientes.length === 0) {
    console.log("No hay notas pendientes para Telegram.");
    return;
  }
  if (!PRUEBA && (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHANNEL_ID)) {
    throw new Error("Faltan TELEGRAM_BOT_TOKEN y/o TELEGRAM_CHANNEL_ID.");
  }

  const restantes = [];
  // Registro de lo enviado (id del mensaje en el canal), para poder borrarlo o editarlo después
  const enviados = JSON.parse(await fs.readFile(ARCHIVO_ENVIADOS, "utf8").catch(() => "[]"));
  for (const nota of pendientes) {
    const url = `${SITE_URL}${BASE_PATH}noticias/${nota.id}/`;
    const mensaje = armarMensaje(nota, url);
    const imagen = await imagenDe(nota.id);
    if (PRUEBA) {
      console.log(`--- ${url}  [imagen: ${imagen ? path.basename(imagen) : "ninguna"}]\n${mensaje}\n`);
      restantes.push(nota);
      continue;
    }
    if (!(await esperarPagina(url))) {
      console.warn(`La página todavía no responde, queda para la próxima corrida: ${url}`);
      restantes.push(nota);
      continue;
    }
    try {
      const messageId = await enviar(mensaje, url, imagen);
      enviados.push({ id: nota.id, message_id: messageId, fecha: new Date().toISOString(), url });
      console.log(`✓ Publicada en Telegram (mensaje ${messageId}): ${nota.titulo}`);
      await esperar(3000); // no saturar el canal
    } catch (e) {
      console.error(`✗ ${nota.titulo}: ${e.message}`);
      if (e.reintentarEn) await esperar(e.reintentarEn * 1000);
      restantes.push(nota);
    }
  }

  if (!PRUEBA) {
    await fs.writeFile(ARCHIVO_PENDIENTES, JSON.stringify(restantes, null, 2) + "\n", "utf8");
    await fs.writeFile(ARCHIVO_ENVIADOS, JSON.stringify(enviados, null, 2) + "\n", "utf8");
    // Si algo quedó sin enviar, el job termina en rojo para que se note en GitHub.
    if (restantes.length > 0) process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e.message || e);
  process.exitCode = 1;
});
