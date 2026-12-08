// Idiomas del sitio. El español vive en la raíz (las URLs que ya circulan no cambian);
// inglés y portugués, bajo /en/ y /pt/. Cada nota tiene el mismo id en los tres idiomas.
import { ruta } from "./config.mjs";

export const IDIOMAS = ["es", "en", "pt"];

export const TEXTOS = {
  es: {
    html: "es",
    og: "es_LA",
    intl: "es",
    nombre: "Uy Crypto Noticias",
    descripcion: "Noticias de criptomonedas explicadas para Latinoamérica: qué pasó y por qué te importa.",
    selector: "Español",
    coleccion: "noticias",
    carpeta: "noticias", // segmento de la URL de cada nota
    saltar: "Ir al contenido",
    redes: "Redes",
    idiomas: "Idioma",
    pie: "Cada nota cita y enlaza su fuente original. Nada de lo publicado es consejo financiero.",
    vacio: "Todavía no hay notas publicadas.",
    fuente: "Fuente",
    fuentes: "Fuentes",
    sigue: "Sigue leyendo",
    grafico: (moneda) => `Gráfico de precio de ${moneda} en los últimos 30 días`,
    aviso: { texto: "Recibe cada noticia en Telegram apenas sale, y los resúmenes en Instagram.", boton: "Unirme al canal", enlace: "telegram", instagram: "Seguir en Instagram" },
  },
  en: {
    html: "en",
    og: "en_US",
    intl: "en",
    nombre: "Uy Crypto News",
    descripcion: "Crypto news from Latin America, explained: what happened and why it matters for the region.",
    selector: "English",
    coleccion: "noticiasEn",
    carpeta: "news",
    saltar: "Skip to content",
    redes: "Social",
    idiomas: "Language",
    pie: "Every story cites and links its original source. Nothing published here is financial advice.",
    vacio: "No stories published yet.",
    fuente: "Source",
    fuentes: "Sources",
    sigue: "Keep reading",
    grafico: (moneda) => `${moneda} price chart, last 30 days`,
    aviso: { texto: "Get every story as soon as it's out, by RSS.", boton: "Subscribe by RSS", enlace: "rss" },
  },
  pt: {
    html: "pt-BR",
    og: "pt_BR",
    intl: "pt-BR",
    nombre: "Uy Crypto Notícias",
    descripcion: "Notícias de criptomoedas explicadas para a América Latina: o que aconteceu e por que importa para você.",
    selector: "Português",
    coleccion: "noticiasPt",
    carpeta: "noticias",
    saltar: "Ir para o conteúdo",
    redes: "Redes",
    idiomas: "Idioma",
    pie: "Cada notícia cita e linka sua fonte original. Nada do que publicamos é recomendação de investimento.",
    vacio: "Ainda não há notícias publicadas.",
    fuente: "Fonte",
    fuentes: "Fontes",
    sigue: "Continue lendo",
    grafico: (moneda) => `Gráfico de preço do ${moneda} nos últimos 30 dias`,
    aviso: { texto: "Receba cada notícia assim que sair, por RSS.", boton: "Assinar o RSS", enlace: "rss" },
  },
};

/** URL de la portada de un idioma. */
export function rutaInicio(lang) {
  return ruta(lang === "es" ? "" : `${lang}/`);
}

/** URL de una nota en un idioma. */
export function rutaNota(lang, id) {
  const prefijo = lang === "es" ? "" : `${lang}/`;
  return ruta(`${prefijo}${TEXTOS[lang].carpeta}/${id}/`);
}

/** URL del RSS de un idioma. */
export function rutaRss(lang) {
  return ruta(lang === "es" ? "rss.xml" : `${lang}/rss.xml`);
}

/** Sufijo de los archivos de imagen por idioma: la versión en español no lleva sufijo. */
export function sufijo(lang) {
  return lang === "es" ? "" : `-${lang}`;
}
