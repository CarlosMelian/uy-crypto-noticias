---
titulo: "Ledger rastreia falha de chaves Taproot até um erro em seus números aleatórios"
resumen: "A Ledger ligou o roubo de chaves privadas em contas Taproot a uma função do sistema operacional com números aleatórios enviesados. Oito aplicativos foram afetados."
fecha: 2026-12-15T21:15:00.000Z
etiquetas: ["Ledger", "Segurança", "Bitcoin"]
fuentes: [{"nombre":"Bitcoin Magazine","url":"https://bitcoinmagazine.com/news/ledger-traces-bitcoin-taproot-flaw"},{"nombre":"Decrypt","url":"https://decrypt.co/385155/ledger-traces-bitcoin-taproot-key-flaw-to-randomness-bug-affecting-eight-apps"}]
---

## O que aconteceu

A fabricante de carteiras de hardware Ledger publicou nesta terça-feira um relatório técnico sobre a falha que permitiu a atacantes recuperar chaves privadas a partir de assinaturas Taproot do Bitcoin. Segundo o documento, a causa foi uma função do Ledger OS que devolve números aleatórios e tinha um viés: seus seis bits mais baixos eram sempre iguais. Com assinaturas suficientes do mesmo endereço, um atacante podia deduzir a chave privada.

Toda assinatura de Bitcoin precisa de um "nonce", um número de uso único que deve ser novo e secreto: funciona como uma máscara que esconde a chave dentro da assinatura. Nos aplicativos afetados, esse número vinha de uma função que precisava de 40 bytes aleatórios, mas trabalhava com 64, de modo que os últimos 24 ficavam em zero e carregavam o viés. A Ledger esclareceu que seu gerador de números aleatórios por hardware não foi afetado, nem as frases de recuperação dos usuários.

O problema atingiu oito aplicativos: o de Bitcoin (versão 2.5.1 ou anterior em todos os dispositivos, exceto o Nano S original, e 2.2.9 no Nano S), além de Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi e Solar. O desenvolvedor Robert Clarke avisou a Ledger pelo programa de recompensas em 10 de dezembro; a causa foi corrigida e a atualização saiu em 11 de dezembro. Na sexta-feira, a Ledger já tinha pedido a quem enviou bitcoin de uma conta Taproot (endereços bc1p) com um aplicativo anterior à versão 2.6.0 que considere toda a conta em risco e mova seus fundos.

A Ledger recomenda atualizar o sistema, reinstalar os aplicativos e mover os fundos das chaves que já assinaram transações. Quem tem Ordinals, Inscriptions ou Runes deve primeiro passá-los para uma nova frase de 24 palavras com uma carteira compatível e só depois mover o restante do bitcoin. A empresa diz que trabalha com investigadores on-chain para rastrear e congelar fundos afetados, mas não divulga um valor atualizado do que foi roubado, e o relatório não menciona compensação. Também prometeu testes estatísticos periódicos nas funções aleatórias a cada versão.

## Por que importa para a América Latina

Em países com inflação alta ou controle de capitais, muita gente guarda bitcoin como reserva de valor, e a carteira de hardware costuma ser onde fica a poupança "de verdade". Este caso poderia lembrar que um dispositivo de autocustódia também pode falhar por dentro, e que um endereço que já assinou transações pode continuar exposto mesmo com o aparelho atualizado. Quem tem Ledger e usou endereços Taproot, no Brasil ou em outros países da região, poderia precisar conferir as versões e mover os fundos com calma, seguindo as instruções oficiais e desconfiando de qualquer mensagem que peça a frase de recuperação.

## O que observar

Se a Ledger atualizar o valor dos fundos roubados, se anunciar alguma compensação e que resultados os novos testes estatísticos vão mostrar.
