---
titulo: "Binance Wallet suspende a ponte Relay após ataque de US$ 10,9 milhões"
resumen: "Uma falha no registro de depósitos do Relay Protocol permitiu ao atacante liberar fundos com depósitos fictícios. A Binance diz que seus usuários não perderam dinheiro."
fecha: 2027-01-01T21:20:00.000Z
etiquetas: ["Binance", "Hackeamentos", "Pontes"]
fuentes: [{"nombre":"CriptoNoticias","url":"https://www.criptonoticias.com/seguridad-bitcoin/binance-wallet-suspende-puente-relay-tras-incidente-seguridad/"}]
---

## O que aconteceu

A Binance Wallet suspendeu em caráter de emergência sua rota de troca entre blockchains operada pelo Relay Protocol, um provedor externo, após um ataque hacker em 1º de janeiro de 2027. Segundo o CriptoNoticias, o roubo é estimado em cerca de US$ 10,9 milhões.

O atacante não usou capital próprio. Ele explorou uma falha no registro de depósitos do Relay e enviou instruções assinadas com uma chave que o sistema reconhecia. Com elas, transferiu fundos do contrato para si mesmo em 208 operações de cerca de 30 ETH cada. O contrato custodiava apenas 53 ETH antes da manobra, mas o código chegou a contabilizar cerca de 6.200 ETH em depósitos fictícios. Com esse lastro falso, o sistema autorizou a liberação de ativos em outras redes em favor do atacante.

A empresa de análise PeckShield rastreou os fundos e informou que ficaram consolidados em 6.662,8 ETH em dois endereços da Ethereum. O incidente foi detectado primeiro pelo investigador ZachXBT e depois detalhado tecnicamente por Vadim, ex-desenvolvedor da NEAR Protocol.

A Binance Wallet desativou a integração com o Relay e colocou em lista negra os contratos comprometidos para evitar novas interações. Afirmou que não houve perdas diretas entre seus usuários, porque os fundos roubados pertenciam aos contratos de custódia do protocolo afetado. Pediu a quem usou essa rota que revogue permissões anteriores no gerenciador de aprovações e lembrou que mantém um fundo de proteção de US$ 1 milhão para pontes parceiras. O Relay disse que a investigação continua e que seus serviços «permanecem pausados temporariamente em todas as redes compatíveis», sem data para retomada.

## Por que importa para a América Latina

Muitos usuários da região movem dinheiro entre redes para trocar recursos por stablecoins ou enviar remessas a menor custo, muitas vezes de carteiras dentro de grandes corretoras, sem saber quais provedores externos estão por trás. Um caso assim poderia mostrar que uma rota de troca dentro de um app conhecido depende de contratos de terceiros e que a proteção prometida pela plataforma pode não cobrir todos os cenários.

Para quem usou essa função nos últimos dias, revisar e revogar permissões de contratos inteligentes poderia ser uma higiene básica. E para quem guarda economias em dólares digitais, o episódio poderia reforçar a ideia de limitar quantos intermediários tocam seus fundos.

## O que observar

Se o Relay divulgar a causa técnica completa e uma data de retomada, e se a Binance Wallet reativar a rota. Também se os fundos consolidados nos dois endereços da Ethereum começarem a se mover.
