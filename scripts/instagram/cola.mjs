// La cola de Instagram: una por cuenta (clave: el usuario), en instagram/cola.json.
//   pendientes   carruseles listos para salir (las imágenes ya están en la web)
//   publicados   lo que salió; es la memoria que impide publicar dos veces lo mismo
//   descartados  lo que venció sin salir (una noticia de hace dos días ya no se publica)
import fs from "node:fs/promises";
import { CUENTAS, RUTA_COLA } from "./cuentas.mjs";

export async function leerCola() {
  const cola = await fs.readFile(RUTA_COLA, "utf8").then(JSON.parse, () => ({}));
  for (const { usuario } of CUENTAS) {
    cola[usuario] ??= {};
    for (const lista of ["pendientes", "publicados", "descartados"]) cola[usuario][lista] ??= [];
  }
  return cola;
}

export async function escribirCola(cola) {
  await fs.writeFile(RUTA_COLA, `${JSON.stringify(cola, null, 2)}\n`, "utf8");
}
