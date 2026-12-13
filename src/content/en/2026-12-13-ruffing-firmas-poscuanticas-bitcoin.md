---
titulo: "Bitcoin cryptographer urges a move to new signatures: it \"has to be the top priority\""
resumen: "Tim Ruffing warns that an attack found by OpenAI and Anthropic could make breaking keys cheap, and says 2027 is not an impossible date."
fecha: 2026-12-13T12:15:00.000Z
etiquetas: ["Bitcoin", "Cryptography", "Security"]
fuentes: [{"nombre":"The Block","url":"https://www.theblock.co/news/ecosystems/2026-12-12-bitcoin-cryptographer-says-moving-to-new-signature-cryptography-has-to-be-bitcoins-top-priority-455046"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/editorial/guerra-poscuantica-bitcoin-como-ganarla/"}]
---

## What happened

Tim Ruffing, co-author of the proposal that brought Schnorr signatures to Bitcoin (BIP 340), wrote on the Delving Bitcoin forum that moving to a new signature cryptography "has to be Bitcoin's top priority," according to The Block. His warning follows a joint statement from Anthropic and OpenAI: researchers at each company separately found weaknesses in part of the cryptography that protects the internet while testing unreleased AI models. The companies did not say which systems are affected.

According to The New York Times, the weakness involves elliptic curves, the math behind Bitcoin's signatures. Anthropic estimated that breaking that cryptography with conventional computers would cost between hundreds of millions and billions of dollars, though it is unclear whether that figure is per key or a one-time cost. Ruffing fears the latter: a very expensive precomputation, after which breaking each key would be cheap, as happened with Logjam in 2015. Neither company said whether the finding reaches secp256k1, Bitcoin's curve; Ruffing considers it a plausible risk and suggests someone could start breaking keys as early as 2027.

The debate is already moving. On December 2 the NSA asked national security system operators to speed up the move to post-quantum cryptography, and on December 7 Ruffing and others proposed a new address type built on the P-521 curve. Ruffing notes that a migration requires proposing a soft fork (a rule change compatible with the current network), reaching consensus and activating it, after which wallets and users must adapt, steps that cannot be shortened much once an attack is viable. Michael Saylor, for his part, said Bitcoin's elliptic-curve cryptography "is secure." CriptoNoticias describes it as a new internal war already splitting the community into eight fronts.

## Why it matters for Latin America

For people in Latin America who save in bitcoin as a hedge against inflation or capital controls, the security of their keys is the foundation of those savings. If a migration became necessary, users, wallets and exchanges in the region might have to move funds to new address types. Those who rely on local custodians may want to ask what upgrade plans they have. For now the risk is a hypothesis under debate, not a proven fact.

## What to watch

Watch whether OpenAI and Anthropic detail if the finding affects secp256k1, and whether the P-521 address proposal gains traction among Bitcoin developers.
