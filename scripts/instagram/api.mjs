// Cliente de la Graph API de Instagram, para varias cuentas. Adaptado de la plantilla de la fábrica de contenido.
// Solo usa fetch: corre en GitHub Actions sin instalar dependencias.
//
// Un carrusel se publica en tres pasos: un contenedor por imagen (is_carousel_item), un contenedor CAROUSEL
// con el caption, y media_publish. Instagram baja cada imagen de una URL pública, en JPEG.
//
// Credenciales, por cuenta (secrets del repo):
//   IG_USER_ID_ES / _EN / _PT              el ID de cada cuenta de Instagram (ver CUENTAS en cuentas.mjs)
//   IG_TOKEN_ES / _EN / _PT                el token de cada una; si están en el mismo Business Manager,
//   IG_TOKEN                               alcanza con este, compartido
//   IG_GRAPH_BASE                          opcional; por defecto, graph.facebook.com (System User)

// `||` y no `??`: un secret que no existe llega a Actions como string vacío.
const GRAPH = process.env.IG_GRAPH_BASE || "https://graph.facebook.com/v25.0";
const esInstagramLogin = () => GRAPH.includes("graph.instagram.com");

/** Las credenciales de una cuenta (ver CUENTAS en cuentas.mjs), o null si falta alguna. */
export function credenciales(c) {
  const usuario = process.env[c.envUsuario];
  const token = process.env[c.envToken] || process.env.IG_TOKEN;
  return usuario && token ? { usuario, token } : null;
}

async function graph({ token }, ruta, params = {}, metodo = "GET") {
  const cuerpo = new URLSearchParams({ ...params, access_token: token });
  const url = `${GRAPH}${ruta}`;
  const r = metodo === "GET" ? await fetch(`${url}?${cuerpo}`) : await fetch(url, { method: "POST", body: cuerpo });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Graph API ${r.status}: ${json?.error?.message ?? r.statusText}`);
  return json;
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/** Instagram tarda unos segundos en bajar y procesar cada imagen. */
async function esperar(cred, id, intentos = 30, ms = 3000) {
  for (let i = 0; i < intentos; i++) {
    const { status_code, status } = await graph(cred, `/${id}`, { fields: "status_code,status" });
    if (status_code === "FINISHED") return;
    if (status_code === "ERROR") throw new Error(`Instagram no pudo procesar el contenedor ${id}: ${status ?? ""}`);
    await dormir(ms);
  }
  throw new Error(`El contenedor ${id} tardó demasiado en procesarse`);
}

/** Publica un carrusel. Devuelve { ok, mediaId } o { ok: false, error }. */
export async function publicarCarrusel(cred, { imagenes, caption }) {
  if (imagenes.length < 2 || imagenes.length > 10) return { ok: false, error: `Un carrusel lleva de 2 a 10 imágenes (hay ${imagenes.length})` };
  try {
    const hijos = [];
    for (const image_url of imagenes) {
      // En serie: en paralelo la API limita.
      hijos.push((await graph(cred, `/${cred.usuario}/media`, { image_url, is_carousel_item: "true" }, "POST")).id);
    }
    for (const id of hijos) await esperar(cred, id);
    const padre = await graph(cred, `/${cred.usuario}/media`, { media_type: "CAROUSEL", children: hijos.join(","), caption }, "POST");
    await esperar(cred, padre.id);
    const publicado = await graph(cred, `/${cred.usuario}/media_publish`, { creation_id: padre.id }, "POST");
    return { ok: true, mediaId: publicado.id };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

/** Publica una historia de una imagen (JPEG, idealmente 1080×1920). Devuelve { ok, mediaId } o { ok: false, error }.
 *  Por la API no se pueden poner stickers ni links: la historia solo avisa que hay post nuevo. */
export async function publicarHistoria(cred, image_url) {
  try {
    const contenedor = await graph(cred, `/${cred.usuario}/media`, { image_url, media_type: "STORIES" }, "POST");
    await esperar(cred, contenedor.id);
    const publicado = await graph(cred, `/${cred.usuario}/media_publish`, { creation_id: contenedor.id }, "POST");
    return { ok: true, mediaId: publicado.id };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

/** Los tokens de Instagram Login duran 60 días: se refrescan en cada corrida. Los de System User no vencen. */
export async function renovarToken(cred) {
  if (!esInstagramLogin()) return;
  await graph(cred, "/refresh_access_token", { grant_type: "ig_refresh_token" }).catch(() => {});
}

/** El @usuario de la cuenta (para comprobar credenciales sin publicar). Por ID, no /me: con System User, /me es otro. */
export async function quienSoy(cred) {
  return (await graph(cred, `/${cred.usuario}`, { fields: "username" })).username ?? null;
}
