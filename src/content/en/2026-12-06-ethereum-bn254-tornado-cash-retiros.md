---
titulo: "Ethereum Foundation says BN254, the cryptography behind Tornado Cash, is no longer secure"
resumen: "It urges Tornado Cash users to withdraw funds over the coming weeks; holders of ETH in ordinary wallets need to do nothing."
fecha: 2026-12-06T21:15:00.000Z
etiquetas: ["Ethereum", "Tornado Cash", "Cryptography"]
fuentes: [{"nombre":"Decrypt","url":"https://decrypt.co/384656/tornado-cash-users-told-to-calmly-withdraw-as-ethereum-foundation-flags-bn254-flaw"},{"nombre":"The Block","url":"https://www.theblock.co/news/ecosystems/2026-12-06-ethereum-foundation-says-widely-used-cryptography-is-weak-urges-tornado-cash-users-to-withdraw-funds-450811"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/tecnologia/fundacion-ethereum-tornado-cash-protocolos-criptografia/"}]
---

## What happened

The Ethereum Foundation published a warning on Sunday: BN254, an elliptic curve that Tornado Cash and other systems use to verify zero-knowledge proofs, "should now be treated as insecure, including against classical, non-quantum attackers." It was written by researchers Justin Drake and Antonio Sanso. The post does not say how the weakness was found or by whom.

The Foundation asks Tornado Cash users to "calmly" withdraw their funds over the coming weeks; each deposit can be withdrawn in a single transaction. It recommends withdrawing to wallets you control, using a fresh address for each withdrawal, never sharing your deposit note and watching for fake recovery sites. Railgun and Privacy Pools, which also rely on BN254, should follow their own guidance. According to The Block, Tornado Cash held about 306,483 ETH (roughly $444 million) in its four pools and cannot change its cryptography because BN254 is hardcoded into its contracts; Railgun, with about $100 million, can pass an upgrade within seven days. Tornado Cash withdrawals picked up after the notice.

The Ethereum blockchain and ordinary wallets do not rely on BN254, so regular ETH is not at risk and needs no action. Drake said the layer-2 networks he reviewed have backups, such as security councils, and urged upgrades "in due course." The warning followed a week of cryptography alarms: the NSA urged a move to post-quantum cryptography, and Anthropic and OpenAI reported weaknesses in some internet cryptography.

## Why it matters for Latin America

Most users in the region keep their ETH on exchanges or in ordinary wallets, which the Foundation says are not affected. For people who use privacy tools, for example to keep their balances from public view, it might be time to check whether their funds still sit in these protocols. Scams posing as "rescue" services could also appear, so sticking to official channels would be wise.

## What to watch

Whether Railgun and Privacy Pools publish upgrades, how much leaves Tornado Cash, and whether it becomes known who discovered the weakness.
