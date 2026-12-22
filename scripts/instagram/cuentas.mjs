// Las cuentas de Instagram y los idiomas en que publican. Los carruseles se escriben y se dibujan por IDIOMA;
// cada CUENTA publica los de su idioma, con su propia cola y sus propias credenciales.
// Este archivo solo usa módulos de Node: lo importa el publicador, que corre en GitHub Actions sin `npm ci`.
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DIR_CARRUSELES = path.join(RAIZ, "instagram", "carruseles"); // <lang>/<id>.json
export const DIR_PLACAS = path.join(RAIZ, "public", "instagram"); // <lang>/<id>/01.jpg… (las sirve la web)
export const DIR_FOTOS = path.join(RAIZ, "fotos"); // <id>.jpg y <id>.json: foto con licencia libre de la nota, entera (foto.mjs)
export const RUTA_COLA = path.join(RAIZ, "instagram", "cola.json");
export const DOMINIO = "uycryptonews.com";
export const SITIO = `https://${DOMINIO}`;

// Horas de publicación en UTC−3 (Cono Sur): una franja a la mañana y otra a la tarde. Una publicación por franja y por cuenta.
// "Etc/GMT+3" es UTC−3 fijo, sin horario de verano (el signo de las zonas Etc/ va al revés).
export const ZONA = "Etc/GMT+3";
export const HORAS = [10, 19];

// Un carrusel es una noticia: si no salió en 36 horas, ya no se publica.
export const VIGENCIA_HORAS = 36;

// Lo que cambia entre idiomas: el nombre del medio, dónde están las notas, la web y los textos de las placas.
export const IDIOMAS_IG = {
  es: {
    nombre: "Uy Crypto Noticias",
    carpetaNotas: "noticias",
    web: `${SITIO}/`,
    textos: {
      pasó: "Qué pasó",
      importa: "Por qué importa en Latinoamérica",
      mirar: "Qué mirar ahora",
      fuente: "Fuente",
      fuentes: "Fuentes",
      cierre: "La nota completa, con sus fuentes, en",
      bio: "Link en la bio",
      grafico: "últimos 30 días",
      sinConsejo: "Información, no consejo financiero.",
      foto: "Foto",
      historia: "Nuevo post: míralo en el perfil",
    },
  },
  en: {
    nombre: "Uy Crypto News",
    carpetaNotas: "en",
    web: `${SITIO}/en/`,
    textos: {
      pasó: "What happened",
      importa: "Why it matters for Latin America",
      mirar: "What to watch",
      fuente: "Source",
      fuentes: "Sources",
      cierre: "The full story, with its sources, at",
      bio: "Link in bio",
      grafico: "last 30 days",
      sinConsejo: "News, not financial advice.",
      foto: "Photo",
      historia: "New post: see it on our profile",
    },
  },
  pt: {
    nombre: "Uy Crypto Notícias",
    carpetaNotas: "pt",
    web: `${SITIO}/pt/`,
    textos: {
      pasó: "O que aconteceu",
      importa: "Por que importa para a América Latina",
      mirar: "O que observar",
      fuente: "Fonte",
      fuentes: "Fontes",
      cierre: "A notícia completa, com as fontes, em",
      bio: "Link na bio",
      grafico: "últimos 30 dias",
      sinConsejo: "Informação, não recomendação de investimento.",
      foto: "Foto",
      historia: "Novo post: veja no perfil",
    },
  },
};

export const IDIOMAS = Object.keys(IDIOMAS_IG);

// Las cuentas. Cada una publica en su idioma. Credenciales: secrets del repo en GitHub
// (Settings → Secrets and variables → Actions); si falta el token propio, se usa IG_TOKEN, el compartido.
// @uycryptomonedas NO va acá: es un proyecto independiente, sin relación con Uy Crypto News.
export const CUENTAS = [
  { usuario: "uycryptonoticias", lang: "es", envUsuario: "IG_USER_ID_ES", envToken: "IG_TOKEN_ES" },
  { usuario: "uycryptonews", lang: "en", envUsuario: "IG_USER_ID_EN", envToken: "IG_TOKEN_EN" },
  { usuario: "uycryptonewsbr", lang: "pt", envUsuario: "IG_USER_ID_PT", envToken: "IG_TOKEN_PT" },
];

/** Fecha (AAAA-MM-DD) y hora en la zona de publicación. */
export function ahoraLocal(fecha = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false,
  }).formatToParts(fecha);
  const v = (t) => p.find((x) => x.type === t).value;
  return { fecha: `${v("year")}-${v("month")}-${v("day")}`, hora: Number(v("hour")) % 24 };
}
