---
titulo: "La NSA pide acelerar la migración poscuántica y su lista incluye la curva de Bitcoin"
resumen: "Cinco agencias de EE. UU. insisten en que las empresas cambien ya ciertos algoritmos. Entre ellos, las curvas elípticas como la secp256k1, aunque el aviso no menciona a Bitcoin."
fecha: 2026-12-31T12:20:00.000Z
etiquetas: ["Bitcoin", "Seguridad", "Criptografía"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/nsa-urges-faster-post-quantum-migration"},{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/waystone-compromise-bitcoin-post-quantum-upgrade"},{"nombre":"The Block","url":"https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/tecnologia/nsa-abandonar-criptografia-bitcoin-desarrolladores-tienen-plan/"}]
telegram: "🔐 La NSA y otras cuatro agencias de EE. UU. pidieron a las empresas acelerar el paso a la criptografía poscuántica. Su lista incluye la curva elíptica que usa Bitcoin, aunque el aviso no nombra a la red. Los desarrolladores de Bitcoin ya discuten una propuesta de actualización."
---

## Qué pasó

La Agencia de Seguridad Nacional de EE. UU. (NSA) y otras cuatro oficinas del gobierno —entre ellas la CISA y el NIST— pidieron este miércoles a las empresas privadas que aceleren su migración a la criptografía poscuántica, es decir, la diseñada para resistir ataques de computadoras cuánticas. Es un seguimiento de la advertencia del 2 de diciembre. Las agencias dicen que su evaluación "no ha cambiado" respecto de entonces, pero piden actuar "con una mayor sensación de urgencia y prioridad".

El texto nombra cuatro categorías de algoritmos. Tres deben mitigarse de inmediato: el antiguo algoritmo de firma DSA, ciertos grupos Diffie-Hellman en desuso y la criptografía de emparejamientos sobre curvas elípticas. La cuarta abarca las curvas elípticas de campo primo distintas de P-384 y P-521, como P-256 y Ed25519, que deben migrarse pronto, empezando por los activos de más valor.

Bitcoin firma sus transacciones con ECDSA y con las firmas Schnorr del upgrade Taproot, ambas sobre la curva secp256k1, que cae en esa cuarta categoría. El aviso no menciona a Bitcoin ni describe un ataque concreto contra esa curva. Las agencias recomiendan los estándares poscuánticos del NIST y no fijan un plazo nuevo; las fechas ya vigentes para el gobierno estadounidense son fines de 2030 y de 2031 según el tipo de función.

En paralelo, los desarrolladores de Bitcoin se acercaron a un acuerdo. El equipo de la propuesta Waystone aceptó que las billeteras puedan usar la curva actual por sí sola, algo que pedía una propuesta rival llamada Hashstone, aunque sigue recomendando firmas más fuertes. Matt Corallo dijo que "no hay necesidad de pánico", que los algoritmos conocidos no tienen impacto práctico sobre secp256k1 y que el plan no congelaría monedas. La activación se definirá más adelante.

## Por qué importa en Latinoamérica

Para quien guarda bitcoin como ahorro en países con inflación o controles de cambio, una advertencia así podría generar dudas sobre la seguridad a largo plazo. Por ahora no hay un ataque conocido y el cambio, si llega, requeriría un consenso amplio y tiempo. Lo más probable es que afecte primero a exchanges, custodios y desarrolladores de billeteras de la región, que tendrían que seguir de cerca qué tipo de direcciones adoptará la red.

## Qué mirar ahora

Si las propuestas de Waystone y Hashstone terminan convergiendo, cómo avanza su revisión en GitHub y si las agencias estadounidenses fijan plazos más concretos para las curvas que usa Bitcoin.
