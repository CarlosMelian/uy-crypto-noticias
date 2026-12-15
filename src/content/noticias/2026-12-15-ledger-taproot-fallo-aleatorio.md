---
titulo: "Ledger explica el fallo que expuso claves de Bitcoin Taproot: un error en sus números aleatorios"
resumen: "Ledger rastreó el robo de claves privadas en cuentas Taproot hasta una función de su sistema operativo con números aleatorios sesgados. Afectó a ocho aplicaciones."
fecha: 2026-12-15T21:15:00.000Z
etiquetas: ["Ledger", "Seguridad", "Bitcoin"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/ledger-traces-bitcoin-taproot-flaw"},{"nombre":"Decrypt","url":"https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps"}]
telegram: "🔐 Ledger publicó el informe técnico del fallo que permitió recuperar claves privadas de cuentas Taproot: una función de su sistema operativo generaba números aleatorios con sesgo. Si firmaste transacciones desde una dirección bc1p con una app anterior a la 2.6.0, Ledger pide mover los fondos."
---

## Qué pasó

El fabricante de billeteras de hardware Ledger publicó este martes un informe técnico sobre el fallo que permitió a atacantes recuperar claves privadas a partir de firmas de Bitcoin Taproot. Según el documento, la causa fue una función de Ledger OS que devuelve números aleatorios y tenía un sesgo: sus seis bits más bajos eran siempre iguales. Con suficientes firmas de la misma dirección, un atacante podía deducir la clave privada.

Cada firma de Bitcoin necesita un "nonce", un número de un solo uso que debe ser fresco y secreto: funciona como una máscara que esconde la clave dentro de la firma. En las aplicaciones afectadas, ese número salía de una función que necesitaba 40 bytes aleatorios pero trabajaba con 64, así que los últimos 24 quedaban en cero y arrastraban el sesgo. Ledger aclaró que su generador de números aleatorios por hardware no se vio afectado, ni tampoco las frases de recuperación de los usuarios.

El problema alcanzó a ocho aplicaciones: la de Bitcoin (versión 2.5.1 o anterior en todos los dispositivos salvo el Nano S original, y 2.2.9 en el Nano S) y las de Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi y Solar. Un desarrollador, Robert Clarke, avisó a Ledger por su programa de recompensas el 10 de diciembre; la causa se corrigió y se lanzó la actualización el 11 de diciembre. El viernes, Ledger ya había pedido a quienes enviaron bitcoin desde una cuenta Taproot (direcciones bc1p) con una aplicación anterior a la 2.6.0 que consideren toda la cuenta en riesgo y muevan sus fondos.

Ledger recomienda actualizar el sistema, reinstalar las aplicaciones y mover los fondos de las claves que ya firmaron transacciones. Quien tenga Ordinals, Inscriptions o Runes debe primero pasarlos a una nueva frase de 24 palabras con una billetera compatible, y recién después mover el resto del bitcoin. La empresa dice que trabaja con investigadores en cadena para rastrear y congelar fondos afectados, pero no da una cifra actualizada de lo robado y el informe no menciona compensaciones. También prometió pruebas estadísticas periódicas sobre sus funciones aleatorias en cada versión.

## Por qué importa en Latinoamérica

Para quien ahorra en bitcoin como refugio frente a la inflación o el control de cambios, la billetera de hardware suele ser el lugar donde se guarda el ahorro "de verdad". Este caso podría recordar que un dispositivo de custodia propia también puede fallar por dentro, y que una dirección que ya firmó transacciones podría seguir expuesta aunque el aparato se haya actualizado. Quien tenga un Ledger y haya usado direcciones Taproot desde la región podría necesitar revisar sus versiones y mover sus fondos con calma, siguiendo las instrucciones oficiales y desconfiando de mensajes que pidan la frase de recuperación.

## Qué mirar ahora

Si Ledger actualiza la cifra de fondos robados, si anuncia algún tipo de compensación y qué resultados publican las nuevas pruebas estadísticas.
