---
titulo: "Binance Wallet suspends Relay bridge after $10.9 million exploit"
resumen: "A flaw in Relay Protocol's deposit registry let an attacker release funds against fake deposits. Binance says its users lost no money."
fecha: 2027-01-01T21:20:00.000Z
etiquetas: ["Binance", "Hacks", "Bridges"]
fuentes: [{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/binance-wallet-suspende-puente-relay-tras-incidente-seguridad/"}]
---

## What happened

Binance Wallet suspended, as an emergency measure, its cross-chain swap route run by Relay Protocol, a third-party provider, after a hack on January 1, 2027. According to CriptoNoticias, the theft is estimated at about $10.9 million.

The attacker used no capital of their own. They exploited a flaw in Relay's deposit registry, submitting instructions signed with a key the system recognized. With them, they moved funds out of the contract to themselves in 208 transactions of about 30 ETH each. The contract held only 53 ETH before the attack, but its code had recorded about 6,200 ETH in fictitious deposits. On that false backing, the system authorized the release of assets on other chains to the attacker.

Analytics firm PeckShield traced the stolen funds and reported they ended up consolidated as 6,662.8 ETH in two Ethereum addresses. The incident was first spotted by investigator ZachXBT and later explained in technical detail by Vadim, a former NEAR Protocol developer.

Binance Wallet disabled the Relay integration and blacklisted the compromised contracts to prevent further interactions. It said users suffered no direct losses, because the stolen funds belonged to the custody contracts of the affected protocol. It asked anyone who used that route to revoke earlier permissions in their approvals manager, and noted it keeps a $1 million protection fund for partner bridges. Relay said its investigation is ongoing and that its services "remain temporarily paused on all supported chains," with no date to resume.

## Why it matters for Latin America

Many users in the region move money between blockchains to swap local-currency funds into stablecoins or to send remittances more cheaply, often from wallets inside large exchange apps without knowing which third-party providers sit behind them. A case like this could show that a swap route inside a familiar app depends on outside contracts, and that a platform's promised protection may not cover every scenario.

For anyone who used that feature in recent days, reviewing and revoking smart-contract permissions could be basic hygiene. And for people who keep dollar savings in digital form, the episode could reinforce the idea of limiting how many intermediaries touch their funds.

## What to watch

Whether Relay publishes the full technical cause and a restart date, and whether Binance Wallet re-enables the route. Also whether the funds consolidated in the two Ethereum addresses begin to move.
