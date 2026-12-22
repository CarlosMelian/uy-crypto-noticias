// Datos de la marca. Editar acá y se actualiza en todo el sitio.
export const SITIO = {
  nombre: "Uy Crypto Noticias",
  descripcion:
    "Noticias de criptomonedas explicadas para Latinoamérica: qué pasó y por qué te importa.",
  idioma: "es",
  telegram: "https://t.me/uycryptonoticias", // cambiar por el link real del canal
  // La empresa detrás del medio: se nombra en Acerca de y Contacto (src/paginas.mjs). La cuenta de Instagram
  // @uycryptomonedas sigue siendo aparte: la rutina no publica ahí.
  empresa: { nombre: "UyCryptomonedas", url: "https://uycryptomonedas.com/" },
  // Una cuenta de Instagram por idioma (las mismas que scripts/instagram/cuentas.mjs).
  instagram: {
    es: "https://www.instagram.com/uycryptonoticias/",
    en: "https://www.instagram.com/uycryptonews/",
    pt: "https://www.instagram.com/uycryptonewsbr/",
  },
};

/** Arma una URL interna respetando el base path (GitHub Pages sin dominio propio). */
export function ruta(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
