// Estructura de las placas de un carrusel (1080×1350). Este archivo define QUÉ dice cada placa;
// estilo.css, CÓMO se ve. El JSON del carrusel solo aporta texto: no puede meter estilos, clases ni HTML,
// y por eso todos los carruseles se ven iguales, en los tres idiomas.
import { pathToFileURL } from "node:url";
import path from "node:path";
import { RAIZ } from "../../scripts/instagram/cuentas.mjs";

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const archivo = (...p) => pathToFileURL(path.join(RAIZ, ...p)).href;

// Tipos de placa que puede usar un carrusel, con el máximo de caracteres de cada campo.
// Pasarse no rompe el diseño (el texto se achica), pero en un celular se lee peor: se avisa.
export const LIMITES = {
  portada: { titulo: 95, etiqueta: 24 },
  pasó: { texto: 300 },
  dato: { cifra: 16, pie: 130 },
  grafico: { texto: 150 },
  importa: { texto: 320 },
  mirar: { texto: 240 },
};
export const TIPOS = Object.keys(LIMITES);

const CUERPOS = {
  // Con foto (scripts/instagram/foto.mjs): la foto ocupa toda la placa y el titular va encima, sobre un degradado.
  portada: (s, ctx) => ctx.foto ? `
    <img class="foto" src="${ctx.foto}" alt="">
    <div class="velo"></div>
    <div class="cuerpo">
      ${s.etiqueta ? `<p class="etiqueta">${esc(s.etiqueta)}</p>` : ""}
      <h1 class="titular">${esc(s.titulo)}</h1>
    </div>
    <div class="pie-portada">
      <p class="marca">${esc(ctx.nombre)}</p>
      ${ctx.credito ? `<p class="credito">${esc(ctx.textos.foto)}: ${esc(ctx.credito)}</p>` : ""}
    </div>` : `
    <div class="imagen">${ctx.portada ? `<img src="${ctx.portada}" alt="">` : ""}</div>
    <div class="cuerpo">
      ${s.etiqueta ? `<p class="etiqueta">${esc(s.etiqueta)}</p>` : ""}
      <h1 class="titular">${esc(s.titulo)}</h1>
    </div>
    <p class="marca">${esc(ctx.nombre)}</p>`,

  // Si la sección sigue en la placa siguiente, el título no se repite.
  pasó: (s, ctx) => seccion(!ctx.sigue && ctx.textos.pasó, `<p class="texto">${esc(s.texto)}</p>`, ctx),
  mirar: (s, ctx) => seccion(!ctx.sigue && ctx.textos.mirar, `<p class="texto">${esc(s.texto)}</p>`, ctx),
  importa: (s, ctx) => seccion(!ctx.sigue && ctx.textos.importa, `<p class="texto">${esc(s.texto)}</p>`, ctx),

  // El dato, sobre la misma foto de la portada oscurecida: el carrusel se siente una sola pieza.
  dato: (s, ctx) => `${ctx.foto ? `<img class="foto" src="${ctx.foto}" alt=""><div class="velo"></div>` : ""}
    <div class="cuerpo centrado">
      <p class="cifra">${esc(s.cifra)}</p>
      <p class="pie">${esc(s.pie)}</p>
    </div>${firma(ctx)}`,

  grafico: (s, ctx) => `
    <div class="cuerpo centrado">
      ${s.texto ? `<p class="texto">${esc(s.texto)}</p>` : ""}
      ${ctx.grafico ? `<img class="grafico" src="${ctx.grafico}" alt="">` : ""}
    </div>${firma(ctx)}`,

  cierre: (_s, ctx) => `
    <div class="cuerpo">
      <p class="invitacion">${esc(ctx.textos.cierre)}</p>
      <p class="dominio">${esc(ctx.dominio)}</p>
      <p class="bio">${esc(ctx.textos.bio)}</p>
    </div>
    <div class="pie-cierre">
      <p class="fuentes">${esc(ctx.fuentes.length === 1 ? ctx.textos.fuente : ctx.textos.fuentes)}: ${esc(ctx.fuentes.join(", "))}</p>
      <p class="aviso">${esc(ctx.textos.sinConsejo)}</p>
      <p class="marca">${esc(ctx.nombre)}</p>
    </div>`,
};

function seccion(titulo, contenido, ctx) {
  return `
    <div class="cuerpo">
      ${titulo ? `<h2 class="seccion">${esc(titulo)}</h2>` : ""}
      ${contenido}
    </div>${firma(ctx)}`;
}

// El nombre del medio, chico, al pie: una placa que circula suelta sigue diciendo de dónde salió.
const firma = (ctx) => `<p class="firma">${esc(ctx.nombre)}</p>`;

/** Documento con todas las placas del carrusel; el cierre se agrega siempre al final. */
export function documentoHTML(carrusel, ctx) {
  const placas = [...carrusel.slides, { tipo: "cierre" }]
    .map((s, i, todas) => {
      const sigue = i > 0 && todas[i - 1].tipo === s.tipo;
      const conFoto = ctx.foto && (s.tipo === "portada" || s.tipo === "dato") ? " con-foto" : "";
      return `<section class="slide tipo-${s.tipo === "pasó" ? "paso" : s.tipo}${conFoto}">${CUERPOS[s.tipo](s, { ...ctx, sigue })}</section>`;
    })
    .join("\n");
  return `<!doctype html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${archivo("node_modules/@fontsource-variable/schibsted-grotesk/index.css")}">
<link rel="stylesheet" href="${archivo("node_modules/@fontsource-variable/literata/index.css")}">
<link rel="stylesheet" href="${archivo("instagram/plantilla/estilo.css")}">
</head>
<body>
${placas}
</body>
</html>`;
}

/** La historia que acompaña al carrusel (1080×1920): la foto o la ilustración, la etiqueta, el titular y
 *  el aviso de que hay post nuevo. Todo el texto queda entre los 250 px de arriba y de abajo, que en
 *  Instagram tapan la barra de progreso y la caja de respuesta. */
export function historiaHTML(carrusel, ctx) {
  const portada = carrusel.slides[0];
  const imagen = ctx.historia
    ? `<img class="foto" src="${ctx.historia}" alt=""><div class="velo"></div>`
    : `<div class="ilustracion">${ctx.portada ? `<img src="${ctx.portada}" alt="">` : ""}</div>`;
  return `<!doctype html>
<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${archivo("node_modules/@fontsource-variable/schibsted-grotesk/index.css")}">
<link rel="stylesheet" href="${archivo("node_modules/@fontsource-variable/literata/index.css")}">
<link rel="stylesheet" href="${archivo("instagram/plantilla/estilo.css")}">
</head>
<body>
<section class="slide historia${ctx.historia ? " con-foto" : ""}">
  ${imagen}
  <p class="marca">${esc(ctx.nombre)}</p>
  <div class="cuerpo">
    ${portada.etiqueta ? `<p class="etiqueta">${esc(portada.etiqueta)}</p>` : ""}
    <h1 class="titular">${esc(portada.titulo)}</h1>
    <p class="nuevo">${esc(ctx.textos.historia)}</p>
    ${ctx.credito ? `<p class="credito">${esc(ctx.textos.foto)}: ${esc(ctx.credito)}</p>` : ""}
  </div>
</section>
</body>
</html>`;
}

/** Revisa un carrusel antes de renderizarlo. Devuelve { errores, avisos }. */
export function revisar(carrusel, { tieneGrafico }) {
  const errores = [];
  const avisos = [];
  const slides = carrusel.slides ?? [];
  if (slides[0]?.tipo !== "portada") errores.push("La primera placa tiene que ser la portada");
  // Instagram acepta de 2 a 10 imágenes; el cierre suma una.
  if (slides.length + 1 > 10) errores.push(`${slides.length + 1} placas con el cierre: Instagram acepta 10 como máximo`);
  if (slides.length < 2) errores.push("Hacen falta al menos la portada y una placa más");
  if (!slides.some((s) => s.tipo === "importa")) errores.push('Falta la placa "importa" (el ángulo latinoamericano)');
  if (slides.some((s) => s.tipo === "grafico") && !tieneGrafico) errores.push('Placa "grafico" en una nota sin gráfico');
  if (![1, 2, 3].includes(carrusel.prioridad)) errores.push("prioridad tiene que ser 1, 2 o 3");
  slides.forEach((s, i) => {
    const lim = LIMITES[s.tipo];
    if (!lim) return errores.push(`Placa ${i + 1}: tipo "${s.tipo}" desconocido (válidos: ${TIPOS.join(", ")})`);
    for (const [campo, max] of Object.entries(lim)) {
      if (typeof s[campo] === "string" && s[campo].length > max) avisos.push(`placa ${i + 1} (${s.tipo}) · ${campo}: ${s[campo].length}/${max} caracteres`);
    }
    for (const campo of Object.keys(s)) {
      if (campo !== "tipo" && !(campo in lim)) errores.push(`Placa ${i + 1}: campo "${campo}" no permitido`);
    }
  });
  const hashtags = carrusel.hashtags ?? [];
  if (!carrusel.caption?.trim()) errores.push("Falta el caption");
  if (hashtags.length > 8) errores.push(`${hashtags.length} hashtags: el máximo de la casa es 8`);
  if (captionFinal(carrusel).length > 2200) errores.push("El caption con hashtags pasa los 2200 caracteres de Instagram");
  return { errores, avisos };
}

export function captionFinal(carrusel) {
  const h = carrusel.hashtags ?? [];
  return `${carrusel.caption.trim()}${h.length ? `\n\n${h.join(" ")}` : ""}`;
}
