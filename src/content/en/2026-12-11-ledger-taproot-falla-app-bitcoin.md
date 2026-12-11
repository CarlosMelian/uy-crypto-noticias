---
titulo: "Ledger confirms a flaw in its bitcoin app that exposes keys of Taproot addresses"
resumen: "It affects versions older than 2.6.0. Galaxy estimates about 1,211 BTC exposed and found 22 addresses drained between Dec. 1 and 10."
fecha: 2026-12-11T12:10:00.000Z
etiquetas: ["Ledger", "Security", "Bitcoin"]
fuentes: [{"nombre":"Decrypt","url":"https://decrypt.co/384994/ledger-users-urged-to-move-taproot-bitcoin-after-researcher-flags-key-exposure-flaw"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/ledger-alerta-robos-bitcoin-direcciones-taproot/"},{"nombre":"The Block","url":"https://www.theblock.co/news/web3/2026-12-10-bitcoin-developer-security-warning-ledger-devices-454668"}]
---

## What happened

Ledger, the hardware wallet maker, confirmed that some older versions of its bitcoin app open a path to attack Taproot addresses, the ones that start with "bc1p." The alert came from Robert Clarke, co-founder of Qbit and Satflow, after he helped people whose Taproot addresses had been emptied. He said devices running software older than Ledger OS 2.6.0 can compromise the Taproot private key "under certain conditions."

Galaxy Research analyzed the case. It puts the exposure at about 1,211 BTC, roughly 0.006% of all bitcoin, spread across about 52,000 addresses. It stresses this is not a loss total, because the count includes addresses signed by any device or software. It did find 22 Taproot addresses drained between Dec. 1 and 10, holding about 1.1 BTC that has not moved since.

The flaw appears to affect addresses that have signed around 55 or more transaction inputs; the drained ones had signed at least 61. Ledger says the risk applies to accounts that sent bitcoin using an older app, and that accounts that only received funds are not at risk. Recovery phrases are not affected, and neither are Native SegWit, nested SegWit or legacy addresses. App version 2.6.0, released Nov. 12, changed how signature nonces (one-time random numbers) are generated.

## Why it matters for Latin America

Many Latin Americans keep bitcoin in hardware wallets to protect savings from inflation or banking restrictions, and Ledger is one of the best-known brands. Someone running an old version who has sent many payments from a Taproot address could be in the at-risk group. For people who save or get paid in bitcoin, checking the app version might be a pending task.

## What to watch

Ledger recommends updating to version 2.6.0 before moving funds, then moving them to a new seed phrase generated on the updated device or, at minimum, to a different account or a Native SegWit (bc1q) address. Owners of the older Nano S are told to move funds to a Native SegWit account right away and not use Taproot on it again. Ledger reminds users it never asks for the 24-word recovery phrase by phone or direct message. Galaxy says no other signer has been implicated.
