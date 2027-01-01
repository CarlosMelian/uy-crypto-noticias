---
titulo: "Binance Wallet suspende el puente Relay tras un ataque de USD 10,9 millones"
resumen: "Una falla en el registro de depósitos de Relay Protocol permitió al atacante liberar fondos con depósitos ficticios. Binance dice que sus usuarios no perdieron dinero."
fecha: 2027-01-01T21:20:00.000Z
etiquetas: ["Binance", "Hackeos", "Puentes"]
fuentes: [{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/binance-wallet-suspende-puente-relay-tras-incidente-seguridad/"}]
telegram: "🚨 Binance Wallet suspendió su ruta de intercambio multicadena operada por Relay tras un ataque que, según CriptoNoticias, habría dejado un robo de unos USD 10,9 millones. Binance asegura que sus usuarios no sufrieron pérdidas directas y pide revocar permisos."
---

## Qué pasó

Binance Wallet suspendió de emergencia su ruta de intercambio entre cadenas operada por Relay Protocol, un proveedor externo, después de un ataque informático el 1 de enero de 2027. Según CriptoNoticias, el robo se estima en unos USD 10,9 millones.

El atacante no usó capital propio. Aprovechó una falla en el registro de depósitos de Relay e introdujo instrucciones firmadas con una clave que el sistema reconocía. Con ellas reenvió fondos del contrato hacia sí mismo en 208 operaciones de unos 30 ETH cada una. El contrato custodiaba apenas 53 ETH antes de la maniobra, pero el código llegó a contabilizar cerca de 6.200 ETH en depósitos ficticios. Con ese respaldo falso, el sistema autorizó la liberación de activos en otras cadenas a favor del atacante.

La firma de análisis PeckShield rastreó lo sustraído y reportó que quedó consolidado en 6.662,8 ETH en dos direcciones de Ethereum. El incidente fue detectado primero por el investigador ZachXBT y luego detallado técnicamente por Vadim, exdesarrollador de NEAR Protocol.

Binance Wallet deshabilitó la integración con Relay y puso en lista negra los contratos comprometidos para evitar nuevas interacciones. Afirmó que no hubo pérdidas directas entre sus usuarios, porque los fondos robados pertenecían a los contratos de custodia del protocolo afectado. Pidió a quienes usaron esa vía revocar permisos previos desde su gestor de aprobaciones y recordó que mantiene un fondo de protección de USD 1 millón para puentes asociados. Relay, por su parte, dijo que la investigación sigue abierta y que sus servicios «permanecen pausados temporalmente en todas las cadenas compatibles», sin fecha de reanudación.

## Por qué importa en Latinoamérica

Muchos usuarios de la región mueven dinero entre cadenas para cambiar pesos por stablecoins o enviar remesas a menor costo, y lo hacen desde billeteras de grandes exchanges sin saber qué proveedores externos hay detrás. Un caso como este podría recordar que una ruta de intercambio dentro de una app conocida depende de contratos de terceros, y que la protección prometida por la plataforma puede no cubrir todos los escenarios.

Para quien usó esa función en los últimos días, revisar y revocar los permisos otorgados a contratos inteligentes podría ser una medida de higiene básica. Y para quien mantiene sus ahorros en dólares digitales, el episodio podría reforzar la idea de limitar cuántos intermediarios tocan sus fondos.

## Qué mirar ahora

Si Relay da a conocer la causa técnica completa y una fecha para reactivar sus servicios, y si Binance Wallet vuelve a habilitar la ruta. También si los fondos consolidados en las dos direcciones de Ethereum empiezan a moverse.
