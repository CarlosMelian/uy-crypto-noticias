// La foto de una nota, si tiene (la elige la rutina con scripts/instagram/foto.mjs y la recorta scripts/imagenes.mjs).
// Es una sola para los tres idiomas. Devuelve null si la nota va con su ilustración.
import fs from "node:fs";

export function fotoDe(id) {
  if (!fs.existsSync(`public/notas/${id}-foto.jpg`)) return null;
  let credito = {};
  try {
    credito = JSON.parse(fs.readFileSync(`fotos/${id}.json`, "utf8").replace(/^﻿/, ""));
  } catch {
    // sin crédito: la foto se muestra igual (CC0 o dominio público no lo exigen)
  }
  return {
    archivo: `notas/${id}-foto.jpg`,
    autor: credito.autor ?? null,
    licencia: credito.licencia ?? null,
    urlLicencia: credito.urlLicencia ?? null,
    origen: credito.origen ?? null,
    titulo: credito.titulo ?? "",
  };
}
