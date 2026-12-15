---
titulo: "Ledger traces the Taproot key flaw to a bug in its random numbers"
resumen: "Ledger tied the theft of private keys from Taproot accounts to an operating-system function with biased random numbers. Eight apps were affected."
fecha: 2026-12-15T21:15:00.000Z
etiquetas: ["Ledger", "Security", "Bitcoin"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/ledger-traces-bitcoin-taproot-flaw"},{"nombre":"Decrypt","url":"https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps"}]
---

## What happened

Hardware wallet maker Ledger published a technical report on Tuesday on the flaw that let attackers recover private keys from Bitcoin Taproot signatures. According to the document, the cause was a Ledger OS function that returns random numbers and was biased: its six lowest bits were always the same. With enough signatures from the same address, an attacker could work out the private key.

Every Bitcoin signature needs a "nonce," a one-time number that must be fresh and secret: it works as a mask that hides the key inside the signature. In the affected apps, that number came from a function that needed 40 random bytes but worked with 64, so the last 24 stayed at zero and carried the bias forward. Ledger said its hardware random number generator was not affected, and neither were users' recovery phrases.

The problem reached eight apps: Bitcoin (version 2.5.1 or earlier on every device except the original Nano S, and 2.2.9 on the Nano S) plus Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar. Developer Robert Clarke reported it through Ledger's bug bounty program on Dec. 10; the cause was fixed and an update shipped on Dec. 11. On Friday, Ledger had already told anyone who sent bitcoin from a Taproot account (bc1p addresses) with an app older than 2.6.0 to treat the whole account as at risk and move their funds.

Ledger recommends updating the operating system, reinstalling the apps and moving funds from keys that have already signed transactions. Holders of Ordinals, Inscriptions or Runes should first move those to a new 24-word recovery phrase with a compatible wallet, and only then move the remaining bitcoin. The company says it is working with on-chain investigators to track and freeze affected funds, but it gives no updated figure for what was stolen, and the report does not mention compensation. It also promised regular statistical tests on its random-number functions with each release.

## Why it matters for Latin America

In countries with high inflation or capital controls, many people hold bitcoin as a store of value, and a hardware wallet is often where the "real" savings sit. This case could be a reminder that a self-custody device can also fail from the inside, and that an address that has already signed transactions may stay exposed even after the device is updated. Ledger owners in the region who used Taproot addresses may need to check their versions and move funds calmly, following the official instructions and ignoring any message that asks for their recovery phrase.

## What to watch

Whether Ledger updates the amount of stolen funds, whether it announces any compensation, and what results the new statistical tests show.
