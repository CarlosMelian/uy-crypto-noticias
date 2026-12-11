---
titulo: "Ledger confirma una falla en su app de bitcoin que expone claves de direcciones Taproot"
resumen: "Afecta a versiones anteriores a la 2.6.0. Galaxy estima unos 1.211 BTC expuestos y detectó 22 direcciones vaciadas entre el 1 y el 10 de diciembre."
fecha: 2026-12-11T12:10:00.000Z
etiquetas: ["Ledger", "Seguridad", "Bitcoin"]
fuentes: [{"nombre":"Decrypt","url":"https://decrypt.co/384994/ledger-users-urged-to-move-taproot-bitcoin-after-researcher-flags-key-exposure-flaw"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/ledger-alerta-robos-bitcoin-direcciones-taproot/"},{"nombre":"The Block","url":"https://www.theblock.co/news/web3/2026-12-10-bitcoin-developer-security-warning-ledger-devices-454668"}]
telegram: "🔐 Ledger confirmó una falla en versiones antiguas de su app de bitcoin: las direcciones Taproot (bc1p) que ya enviaron muchos pagos podrían exponer su clave privada. Galaxy estima unos 1.211 BTC en riesgo. La corrección llegó con la versión 2.6.0."
---

## Qué pasó

Ledger, la fabricante de billeteras físicas, confirmó que algunas versiones antiguas de su aplicación de bitcoin abren una vía para atacar direcciones Taproot, las que empiezan con «bc1p». La alerta la dio Robert Clarke, cofundador de Qbit y de Satflow, tras ayudar a personas cuyas direcciones Taproot habían sido vaciadas. Según él, los dispositivos con software anterior a Ledger OS 2.6.0 pueden comprometer la clave privada Taproot «bajo ciertas condiciones».

Galaxy Research analizó el caso. Calcula una exposición de unos 1.211 BTC, cerca del 0,006 % de todos los bitcoin, repartidos en unas 52.000 direcciones. Aclara que no es una cifra de pérdidas, porque cuenta direcciones firmadas por cualquier dispositivo o software. Sí detectó 22 direcciones Taproot vaciadas entre el 1 y el 10 de diciembre, con unos 1,1 BTC que no se han movido desde entonces.

El problema parece afectar a direcciones que firmaron unas 55 entradas de transacción o más; las vaciadas habían firmado al menos 61. Ledger precisa que el riesgo alcanza a cuentas desde las que se enviaron bitcoin con una app antigua, y que las cuentas que solo recibieron fondos no corren peligro. Las frases de recuperación no están afectadas, y las direcciones Native SegWit, SegWit anidado y legacy tampoco. La versión 2.6.0 de la app, publicada el 12 de noviembre, cambió cómo se generan los nonces de firma (números aleatorios de un solo uso).

## Por qué importa en Latinoamérica

Muchos latinoamericanos guardan bitcoin en billeteras físicas para protegerse de la inflación o de restricciones bancarias, y Ledger es una de las marcas más conocidas. Quien use una versión antigua y haya hecho muchos envíos desde una dirección Taproot podría estar en el grupo de riesgo. Para quien cobra o ahorra en bitcoin, revisar la versión de la app podría ser una tarea pendiente.

## Qué mirar ahora

Ledger recomienda actualizar a la versión 2.6.0 antes de mover fondos, y pasarlos a una nueva frase semilla generada en el dispositivo actualizado o, como mínimo, a otra cuenta o a una dirección Native SegWit (bc1q). Para quienes tienen un Nano S, la empresa pide moverlos de inmediato a una cuenta Native SegWit y no volver a usar Taproot en ella. Ledger recuerda que nunca pide por teléfono ni por mensaje directo las 24 palabras de recuperación. Galaxy indica que ningún otro firmante aparece implicado.
