---
titulo: "NSA pede acelerar a migração pós-quântica e sua lista inclui a curva do Bitcoin"
resumen: "Cinco agências dos EUA querem que as empresas troquem certos algoritmos já. Entre eles, curvas elípticas como a secp256k1, embora o aviso não cite o Bitcoin."
fecha: 2026-12-31T12:20:00.000Z
etiquetas: ["Bitcoin", "Segurança", "Criptografia"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/nsa-urges-faster-post-quantum-migration"},{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/waystone-compromise-bitcoin-post-quantum-upgrade"},{"nombre":"The Block","url":"https://www.theblock.co/news/defi/2026-12-31-nsa-follow-up-notice-post-quantum-migration-458072"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/tecnologia/nsa-abandonar-criptografia-bitcoin-desarrolladores-tienen-plan/"}]
---

## O que aconteceu

A Agência de Segurança Nacional dos EUA (NSA) e outros quatro órgãos do governo, entre eles a CISA e o NIST, pediram nesta quarta-feira que as empresas privadas acelerem a migração para a criptografia pós-quântica, isto é, aquela projetada para resistir a ataques de computadores quânticos. É um desdobramento do alerta de 2 de dezembro. As agências dizem que sua avaliação "não mudou" desde então, mas pedem que as organizações ajam "com maior senso de urgência e prioridade".

O texto cita quatro categorias de algoritmos. Três devem ser mitigadas imediatamente: o antigo algoritmo de assinatura DSA, certos grupos Diffie-Hellman em desuso e a criptografia de emparelhamentos sobre curvas elípticas. A quarta abrange as curvas elípticas de corpo primo diferentes de P-384 e P-521, como P-256 e Ed25519, que devem ser migradas rapidamente, começando pelos ativos de maior valor.

O Bitcoin autoriza transações com ECDSA e com as assinaturas Schnorr do upgrade Taproot, ambas sobre a curva secp256k1, que se enquadra nessa quarta categoria. O aviso não menciona o Bitcoin nem descreve um ataque específico contra essa curva. As agências recomendam os padrões pós-quânticos do NIST e não fixam um novo prazo; as datas já em vigor para o governo americano são o fim de 2030 e de 2031, conforme a função.

Em paralelo, os desenvolvedores do Bitcoin se aproximaram de um acordo. A equipe da proposta Waystone aceitou que as carteiras possam usar a curva atual sozinha, algo que uma proposta rival chamada Hashstone pedia, embora continue recomendando fortemente assinaturas mais robustas. Matt Corallo disse que "não há necessidade de pânico", que os algoritmos conhecidos não têm impacto prático sobre a secp256k1 e que o plano não congelaria moedas. A ativação será definida mais adiante.

## Por que importa para a América Latina

Para quem guarda bitcoin como poupança em países com inflação ou controle de câmbio, um alerta como esse poderia gerar dúvidas sobre a segurança no longo prazo. Por ora não há ataque conhecido, e qualquer mudança exigiria amplo consenso e tempo. O mais provável é que afete primeiro corretoras, custodiantes e desenvolvedores de carteiras da região, que teriam de acompanhar de perto que tipo de endereço a rede vai adotar.

## O que observar

Se as propostas Waystone e Hashstone acabarão convergindo, como avança a revisão delas no GitHub e se as agências americanas fixarão prazos mais firmes para as curvas que o Bitcoin usa.
