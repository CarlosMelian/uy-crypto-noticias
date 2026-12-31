---
titulo: "NSA urges faster post-quantum migration, and its list covers Bitcoin's curve"
resumen: "Five U.S. agencies want companies to replace certain algorithms now. They include elliptic curves like secp256k1, though the notice never mentions Bitcoin."
fecha: 2026-12-31T12:20:00.000Z
etiquetas: ["Bitcoin", "Security", "Cryptography"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/nsa-urges-faster-post-quantum-migration"},{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/waystone-compromise-bitcoin-post-quantum-upgrade"},{"nombre":"The Block","url":"https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/tecnologia/nsa-abandonar-criptografia-bitcoin-desarrolladores-tienen-plan/"}]
---

## What happened

The U.S. National Security Agency (NSA) and four other government offices, including CISA and NIST, urged private companies on Wednesday to speed up their move to post-quantum cryptography, meaning cryptography designed to resist attacks from quantum computers. It follows up on a Dec. 2 warning. The agencies say their assessment "has not changed" since then, but they ask organizations to act with "an increased sense of urgency and prioritization."

The statement names four categories of algorithms. Three should be mitigated immediately: the older Digital Signature Algorithm (DSA), deprecated Diffie-Hellman groups, and elliptic curve pairing-based cryptography. The fourth covers prime-field elliptic curves other than P-384 and P-521, such as P-256 and Ed25519, which should be moved quickly, starting with the highest-value assets.

Bitcoin authorizes transactions with ECDSA and with the Schnorr signatures from the Taproot upgrade, both on the secp256k1 curve, which falls into that fourth category. The notice does not mention Bitcoin or describe a specific attack on that curve. The agencies recommend NIST's post-quantum standards and set no new deadline; the existing dates for the U.S. government are the end of 2030 and 2031, depending on the function.

Meanwhile, Bitcoin developers moved closer to agreement. The team behind the Waystone proposal agreed that wallets can use the current curve on its own, something a rival proposal called Hashstone had asked for, although it still strongly recommends stronger signatures. Matt Corallo said there is "no need to panic," that known algorithms have no practical impact on secp256k1, and that the plan would not freeze coins. Activation will be decided later.

## Why it matters for Latin America

In countries with high inflation or capital controls, many people hold bitcoin as savings in place of a weak local currency. A warning like this could raise questions about long-term security. For now there is no known attack, and any change would need broad consensus and time. It would most likely affect the region's exchanges, custodians and wallet developers first, since they would have to follow closely which address types the network adopts.

## What to watch

Whether the Waystone and Hashstone proposals end up converging, how their review on GitHub progresses, and whether U.S. agencies set firmer deadlines for the curves Bitcoin uses.
