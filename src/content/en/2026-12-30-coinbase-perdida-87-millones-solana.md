---
titulo: "Coinbase puts the loss from its Solana deposit bug at $87.5 million"
resumen: "The company says only its own funds were lost and no customer was affected. A bug in how it checked Solana token deposits let fake deposits be withdrawn."
fecha: 2026-12-30T21:20:00.000Z
etiquetas: ["Coinbase", "Security", "Solana"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/coinbase-coin-puts-christmas-exploit-loss"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/corrigio-coinbase-sigue-expuesto-tras-agujero-usd-87/"}]
---

## What happened

Coinbase published an incident report and estimated that an attacker took $87.5 million on Christmas Day. The company says it was corporate money, equal to 1% of the $8.6 billion in cash it reported as of September 30. Chief Security Officer Jeff Lunglhofer wrote on X that no customer funds were affected, and the company says it holds customer assets one to one.

The flaw was in how Coinbase processed Solana deposits. Each token account has an address and an owner. Coinbase's system checked balances by address but did not check whether the owner had changed within the same transaction. That let the attacker make transactions look like deposits without handing over the tokens.

Between 2:45 and 3:19 a.m. Eastern time on Dec. 25, the platform credited deposits it never received, and the attacker withdrew funds. Coinbase says the attacker tried 298 fake deposits across 54 accounts. Its monitoring spotted the gap at 2:53, an incident was opened at 3:05 and a fix went live at 4:09. It stopped 42 fake deposits worth $16.2 million from being credited and reversed about $11 million before withdrawal. After Solana deposits resumed, the fix rejected another 162.

CriptoNoticias notes it is still an open question whether other exchanges share the same flaw.

## Why it matters for Latin America

Coinbase is one of the platforms many people in the region could use to buy, hold or send crypto. That the loss was the company's own money, not customers', could reassure account holders, though the episode could also be a reminder that exchanges concentrate technical risks users cannot see. For people who save in dollars through stablecoins, it matters to know which platform holds their funds and how it reports incidents.

## What to watch

Whether other platforms review how they process token deposits on Solana, and whether Coinbase publishes more detail on its investigation of the attacker.
