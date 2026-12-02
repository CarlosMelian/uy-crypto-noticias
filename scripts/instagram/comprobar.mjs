// Comprueba las credenciales de las cuentas sin publicar nada.
// Uso: IG_USER_ID_ES=… IG_TOKEN=… node scripts/instagram/comprobar.mjs   (o con un .env.local: npm run ig:comprobar)
import { CUENTAS } from "./cuentas.mjs";
import { credenciales, quienSoy } from "./api.mjs";

let mal = 0;
for (const cuenta of CUENTAS) {
  const lang = cuenta.lang;
  const cred = credenciales(cuenta);
  if (!cred) {
    console.log(`· @${cuenta.usuario} (${lang}): sin credenciales (${cuenta.envUsuario}, ${cuenta.envToken} o IG_TOKEN)`);
    continue;
  }
  try {
    const usuario = await quienSoy(cred);
    const ok = usuario === cuenta.usuario;
    if (!ok) mal++;
    console.log(`${ok ? "✓" : "✗"} ${lang}: el ID ${cred.usuario} es @${usuario}${ok ? "" : ` y debería ser @${cuenta.usuario}`}`);
  } catch (e) {
    mal++;
    console.log(`✗ @${cuenta.usuario} (${lang}): ${e.message}`);
  }
}
process.exit(mal ? 1 : 0);
