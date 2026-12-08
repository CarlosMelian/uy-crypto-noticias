// Datos de la marca. Editar acá y se actualiza en todo el sitio.
export const SITIO = {
  nombre: "Uy Crypto Noticias",
  descripcion:
    "Noticias de criptomonedas explicadas para Latinoamérica: qué pasó y por qué te importa.",
  idioma: "es",
  telegram: "https://t.me/uycryptonoticias", // cambiar por el link real del canal
  // Instagram en español (las cuentas en/pt están en standby: se enlazan cuando existan).
  // La empresa detrás del medio: se nombra en Acerca de y Contacto (src/paginas.mjs). La cuenta de Instagram
  // @uycryptomonedas sigue siendo aparte: la rutina no publica ahí.
  empresa: { nombre: "UyCryptomonedas", url: "https://uycryptomonedas.com/" },
  instagram: "https://www.instagram.com/uycryptonoticias/",
};

/** Arma una URL interna respetando el base path (GitHub Pages sin dominio propio). */
export function ruta(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
