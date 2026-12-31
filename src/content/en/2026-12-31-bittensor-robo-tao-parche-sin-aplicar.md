---
titulo: "Bittensor lost 229,000 TAO because a security fix had not been applied"
resumen: "The Opentensor Foundation says attackers exploited a flaw in the post-quantum wallet migration. The fix had been available since Dec. 10."
fecha: 2026-12-31T21:10:00.000Z
etiquetas: ["Bittensor", "Hack", "Security"]
fuentes: [{"nombre":"The Block","url":"https://www.theblock.co/news/ecosystems/2026-12-31-bittensor-developers-failed-to-apply-security-fix-before-229000-tao-theft-foundation-says-458084"}]
---

## What happened

The Opentensor Foundation said attackers drained about 229,000 TAO, Bittensor's token, on Dec. 30. According to the foundation, they exploited a flaw in RISC Zero, a third-party library the protocol used to verify wallet ownership during its post-quantum migration (a switch to signatures meant to withstand quantum computers). The bug let the library accept fraudulent proofs. The flaw had been disclosed earlier and a fix shipped on Dec. 10, but Bittensor developers had not applied it when the attack happened.

The attacker took control of six accounts and moved TAO out of five. About 159,000 TAO left the network through bridges (services that move tokens between chains), and developers secured another 70,000. The response, in UTC on Wednesday: at 06:22 block producers paused the network; at 10:18 the affected migration mechanism was disabled; at 11:05 the attacker's key was removed from all six accounts; and at 17:32 normal activity resumed.

The migration had been announced a week earlier and was voluntary for individual holders. Co-founder Jacob Steeves said the plan included an emergency tool to freeze transfers authorized with legacy signatures, and he committed to restitution, in TAO terms, for remaining affected users over the coming weeks. Developers are working with security partners to extend audits to the third-party software the network depends on, and promise more technical details this week.

## Why it matters for Latin America

For people in the region who hold crypto outside exchanges, the case could be a reminder that a protocol is only as safe as the last outside library it uses, and that updating on time matters as much as a good key. Latin American users betting on AI-focused crypto projects might look at what backing their teams offer after an incident. And since compensation has been promised but without details, TAO holders could wait for official announcements before moving funds across bridges.

## What to watch

The technical details the foundation promised, the concrete compensation plan, and whether other projects using the same library review their own updates.
