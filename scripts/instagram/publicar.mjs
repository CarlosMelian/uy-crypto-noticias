// El publicador de Instagram. Lo corre GitHub Actions varias veces por la noche (.github/workflows/instagram.yml).
//   node scripts/instagram/publicar.mjs              publica lo que toque en cada cuenta
//   node scripts/instagram/publicar.mjs --simulacro  muestra qué publicaría, sin publicar ni tocar la cola
//   node scripts/instagram/publicar.mjs --ya         publica sin esperar a la hora de la franja (respeta el máximo diario)
//
// Reglas, por cuenta:
//   · Cada cuenta publica en su idioma (ver CUENTAS en cuentas.mjs).
//   · Dos publicaciones por día: una desde las 10:00 y otra desde las 19:00 (UTC−3; HORAS en cuentas.mjs).
//     Decide por "¿cuántas llevo hoy y cuántas franjas ya empezaron?" y no por la hora exacta: se lo puede
//     correr de más sin duplicar nada, y una corrida perdida la recupera la siguiente.
//   · Sale el carrusel de mayor prioridad y, a igual prioridad, el de la nota más nueva.
//   · Con cada carrusel sale su historia (render.mjs la dibuja); si la historia falla, el carrusel no se toca.
//   · Un carrusel cuya nota tiene más de 36 horas se descarta: ya no es noticia.
//   · Si las imágenes todavía no están en la web (el deploy no terminó), espera a la corrida siguiente.
//   · Sin credenciales, simula: registra en el resumen qué habría publicado y no toca la cola.
// La publicación la hace solo este script: publicar a mano desincroniza la cola y duplica posts.
import { CUENTAS, HORAS, VIGENCIA_HORAS, ahoraLocal } from "./cuentas.mjs";
import { leerCola, escribirCola } from "./cola.mjs";
import { credenciales, publicarCarrusel, publicarHistoria, renovarToken } from "./api.mjs";

const simulacro = process.argv.includes("--simulacro");
const ya = process.argv.includes("--ya");
const ahora = new Date();
const { fecha, hora } = ahoraLocal(ahora);
const cola = await leerCola();
let cambio = false;
let error = false;
const resumen = { fecha, hora, cuentas: {} };

for (const cuenta of CUENTAS) {
  const q = cola[cuenta.usuario];
  const anotar = (datos) => (resumen.cuentas[`@${cuenta.usuario}`] = { idioma: cuenta.lang, ...datos });
  const cred = credenciales(cuenta);
  if (cred && !simulacro) await renovarToken(cred);

  // Descartar lo vencido.
  const vigentes = [];
  for (const p of q.pendientes) {
    if (ahora - new Date(p.fechaNota) > VIGENCIA_HORAS * 3600e3) {
      if (!simulacro) {
        q.descartados.push({ id: p.id, motivo: `más de ${VIGENCIA_HORAS} h sin publicarse`, fecha });
        cambio = true;
      }
    } else vigentes.push(p);
  }
  if (!simulacro) q.pendientes = vigentes;

  const hechas = q.publicados.filter((p) => p.fecha === fecha).length;
  if (hechas >= HORAS.length) {
    anotar({ accion: "nada", motivo: `ya hizo las ${HORAS.length} publicaciones de hoy` });
    continue;
  }
  const franjas = ya ? HORAS.length : HORAS.filter((h) => hora >= h).length;
  if (hechas >= franjas && !simulacro) {
    anotar({ accion: "nada", motivo: `la próxima franja es a las ${HORAS[hechas]}:00 (UTC−3)` });
    continue;
  }
  const siguiente = [...vigentes].sort((a, b) => b.prioridad - a.prioridad || new Date(b.fechaNota) - new Date(a.fechaNota))[0];
  if (!siguiente) {
    anotar({ accion: "nada", motivo: "no hay carruseles vigentes en la cola" });
    continue;
  }
  // Las imágenes las sirve la web: si el deploy todavía no terminó, se espera.
  const enLinea = await fetch(siguiente.imagenes[0], { method: "HEAD" }).then((r) => r.ok, () => false);
  if (!enLinea) {
    anotar({ accion: "esperar", id: siguiente.id, motivo: "las imágenes todavía no están en la web" });
    continue;
  }
  if (simulacro || !cred) {
    anotar({
      accion: simulacro ? "simulacro" : "simulado",
      ...(cred ? {} : { motivo: `faltan ${cuenta.envUsuario} y ${cuenta.envToken} (o IG_TOKEN)` }),
      id: siguiente.id,
      imagenes: siguiente.imagenes.length,
      historia: Boolean(siguiente.historia),
      caption: siguiente.caption.slice(0, 120),
    });
    continue;
  }
  const r = await publicarCarrusel(cred, siguiente);
  if (!r.ok) {
    // No se marca nada: la corrida siguiente reintenta.
    error = true;
    anotar({ accion: "error", id: siguiente.id, error: r.error });
    continue;
  }
  q.pendientes = q.pendientes.filter((p) => p.id !== siguiente.id);
  const publicado = { id: siguiente.id, fecha, mediaId: r.mediaId, publicadoEn: new Date().toISOString() };
  q.publicados.push(publicado);
  cambio = true;

  // La historia, justo después del carrusel. Si falla, el carrusel queda publicado igual y no se reintenta
  // (reintentar arriesga duplicar la historia); el error queda en la cola y en el resumen.
  let historia = { accion: "sin historia" };
  if (siguiente.historia) {
    const h = await publicarHistoria(cred, siguiente.historia);
    if (h.ok) publicado.historiaId = h.mediaId;
    else publicado.historiaError = h.error;
    historia = h.ok ? { accion: "publicada", mediaId: h.mediaId } : { accion: "error", error: h.error };
  }
  anotar({ accion: "publicado", id: siguiente.id, mediaId: r.mediaId, historia });
}

// Cuántos carruseles vigentes le quedan a cada cuenta: con menos de los que faltan publicar, alguna franja va a quedar vacía.
for (const cuenta of CUENTAS) {
  const r = resumen.cuentas[`@${cuenta.usuario}`];
  if (!r) continue;
  r.quedan = cola[cuenta.usuario].pendientes.filter((p) => ahora - new Date(p.fechaNota) <= VIGENCIA_HORAS * 3600e3 && !(p.id === r.id && r.accion !== "esperar" && r.accion !== "error")).length;
  if (r.quedan === 0) r.aviso = "la cola quedó vacía: la próxima franja no tiene qué publicar hasta que la rutina encole otro carrusel";
}

if (cambio) await escribirCola(cola);
console.log(JSON.stringify(resumen, null, 2));
if (error) process.exit(1);
