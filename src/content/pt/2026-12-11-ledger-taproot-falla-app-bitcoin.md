---
titulo: "Ledger confirma falha em seu app de bitcoin que expõe chaves de endereços Taproot"
resumen: "Afeta versões anteriores à 2.6.0. A Galaxy estima cerca de 1.211 BTC expostos e encontrou 22 endereços esvaziados entre 1º e 10 de dezembro."
fecha: 2026-12-11T12:10:00.000Z
etiquetas: ["Ledger", "Segurança", "Bitcoin"]
fuentes: [{"nombre":"Decrypt","url":"https://decrypt.co/384994/ledger-users-urged-to-move-taproot-bitcoin-after-researcher-flags-key-exposure-flaw"},{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/ledger-alerta-robos-bitcoin-direcciones-taproot/"},{"nombre":"The Block","url":"https://www.theblock.co/news/web3/2026-12-10-bitcoin-developer-security-warning-ledger-devices-454668"}]
---

## O que aconteceu

A Ledger, fabricante de carteiras físicas, confirmou que algumas versões antigas de seu aplicativo de bitcoin abrem uma brecha para atacar endereços Taproot, aqueles que começam com "bc1p". O alerta partiu de Robert Clarke, cofundador da Qbit e da Satflow, depois de ajudar pessoas cujos endereços Taproot haviam sido esvaziados. Segundo ele, dispositivos com software anterior ao Ledger OS 2.6.0 podem comprometer a chave privada Taproot "sob certas condições".

A Galaxy Research analisou o caso. Calcula uma exposição de cerca de 1.211 BTC, aproximadamente 0,006% de todos os bitcoin, distribuídos em cerca de 52 mil endereços. Ressalta que não é um total de perdas, pois a conta inclui endereços assinados por qualquer dispositivo ou software. Ela encontrou 22 endereços Taproot esvaziados entre 1º e 10 de dezembro, com cerca de 1,1 BTC que não se moveram desde então.

A falha parece afetar endereços que assinaram cerca de 55 entradas de transação ou mais; os esvaziados tinham assinado pelo menos 61. A Ledger explica que o risco atinge contas que enviaram bitcoin com um app antigo, e que as contas que apenas receberam fundos não correm perigo. As frases de recuperação não são afetadas, e os endereços Native SegWit, SegWit aninhado e legacy também não. A versão 2.6.0 do app, lançada em 12 de novembro, mudou a forma como os nonces de assinatura (números aleatórios de uso único) são gerados.

## Por que importa para a América Latina

Muitos latino-americanos guardam bitcoin em carteiras físicas para proteger a poupança da inflação ou de restrições bancárias, e a Ledger é uma das marcas mais conhecidas. Quem usa uma versão antiga e fez muitos envios a partir de um endereço Taproot poderia estar no grupo de risco. Para brasileiros que guardam ou recebem em bitcoin, conferir a versão do app pode ser uma tarefa pendente.

## O que observar

A Ledger recomenda atualizar para a versão 2.6.0 antes de mover os fundos, e depois levá-los a uma nova frase-semente gerada no dispositivo atualizado ou, no mínimo, a outra conta ou a um endereço Native SegWit (bc1q). Donos do Nano S, modelo mais antigo, devem mover os fundos de imediato para uma conta Native SegWit e não voltar a usar Taproot nela. A empresa lembra que nunca pede, por telefone ou mensagem direta, as 24 palavras de recuperação. A Galaxy diz que nenhum outro assinador aparece envolvido.
