// Datos de la marca. Editar acá y se actualiza en todo el sitio.
export const SITIO = {
  nombre: "Uy Crypto Noticias",
  descripcion:
    "Noticias de criptomonedas explicadas para Latinoamérica: qué pasó y por qué te importa.",
  idioma: "es",
  telegram: "https://t.me/uycryptonoticias", // cambiar por el link real del canal
  // Instagram: una cuenta por idioma (ver scripts/instagram/cuentas.mjs). Se enlazan cuando existan.
  // @uycryptomonedas es un proyecto independiente: no se enlaza desde acá.
  instagram: null,
};

/** Arma una URL interna respetando el base path (GitHub Pages sin dominio propio). */
export function ruta(path = "") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
