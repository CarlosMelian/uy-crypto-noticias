// Textos de las páginas fijas (Acerca de, Política editorial, Contacto) en cada idioma.
// Cada página es un título, una bajada y bloques { h2?, p: [párrafos en HTML] }.
// Las rutas las arman src/pages/[pagina].astro, src/pages/en/[pagina].astro y src/pages/pt/[pagina].astro.
import { SITIO } from "./config.mjs";
import { rutaPagina } from "./i18n.mjs";

const empresa = `<a href="${SITIO.empresa.url}" target="_blank" rel="noopener">${SITIO.empresa.nombre}</a>`;
const contactoEmpresa = `<a href="${SITIO.empresa.url}#contacto" target="_blank" rel="noopener">uycryptomonedas.com</a>`;

export const PAGINAS = {
  es: {
    acerca: {
      descripcion: "Quiénes hacemos Uy Crypto Noticias, qué cubrimos y cómo trabajamos.",
      bajada: "Noticias de criptomonedas explicadas para Latinoamérica: qué pasó y por qué te importa.",
      bloques: [
        { p: [
          `Uy Crypto Noticias es un medio digital sobre criptomonedas y finanzas digitales pensado para quien vive en Latinoamérica. Lo hace el equipo de ${empresa}, una empresa uruguaya del sector.`,
          "Cada día elegimos pocas noticias, las que de verdad mueven algo en la región, y las contamos en tres partes: qué pasó, por qué importa en Latinoamérica y qué mirar ahora. Publicamos en español, inglés y portugués.",
        ] },
        { h2: "Qué cubrimos", p: [
          "Regulación, impuestos y adopción en los países de la región; stablecoins, remesas, pagos y ahorro en dólares; los movimientos fuertes de Bitcoin y Ethereum con un hecho detrás; los exchanges y billeteras que se usan acá; y los hackeos y estafas que afectan a usuarios comunes.",
          "No publicamos notas pagas, predicciones de precio sin hechos ni rumores.",
        ] },
        { h2: "Transparencia", p: [
          `${SITIO.empresa.nombre} compra y vende criptomonedas en Uruguay. Uy Crypto Noticias no promociona sus servicios ni los de nadie, y nada de lo que publicamos es una recomendación de compra o venta ni consejo financiero.`,
          () => `Cómo elegimos, verificamos y corregimos las notas está en nuestra <a href="${rutaPagina("es", "editorial")}">política editorial</a>.`,
        ] },
      ],
    },
    editorial: {
      descripcion: "Cómo elige, escribe, verifica y corrige sus notas Uy Crypto Noticias.",
      bajada: "Cómo elegimos, escribimos, verificamos y corregimos lo que publicamos.",
      bloques: [
        { h2: "Qué publicamos", p: [
          "Elegimos las noticias por lo que significan para quien vive en Latinoamérica. Si no podemos explicar concretamente por qué un hecho importa en la región, no lo publicamos. Preferimos una nota buena a tres flojas.",
          "Descartamos el contenido promocional o patrocinado, el análisis técnico diario de monedas menores, las predicciones de precio sin hechos y los rumores.",
        ] },
        { h2: "Fuentes", p: [
          "Cada nota se basa en fuentes públicas: medios especializados, comunicados y documentos oficiales. Todas las fuentes se citan y se enlazan al pie de la nota, para que cualquiera pueda ir al original. No usamos fotos de las fuentes. Las ilustraciones y los gráficos son propios; las fotos son de bancos con licencia libre (Wikimedia Commons, Flickr y otros, vía Openverse), con su autor y su licencia al pie, y no muestran el hecho de la nota salvo que lo digamos.",
        ] },
        { h2: "Cómo las escribimos", p: [
          "Las notas se preparan con ayuda de herramientas de inteligencia artificial, a partir de esas fuentes y con reglas editoriales fijas: títulos claros y sin clickbait, cifras con su fuente y ningún dato que no esté en el original. Las versiones en inglés y portugués son adaptaciones de la nota en español.",
        ] },
        { h2: "Independencia", p: [
          `Uy Crypto Noticias lo hace el equipo de ${empresa}. Las notas no promocionan sus servicios ni los de terceros, y no aceptamos pagos por publicar. Nada de lo que publicamos es consejo financiero.`,
        ] },
        { h2: "Correcciones", p: [
          () => `Si encuentras un error, avísanos desde la página de <a href="${rutaPagina("es", "contacto")}">contacto</a>. Corregimos la nota, y cuando el cambio es de fondo lo indicamos con la fecha de actualización.`,
        ] },
      ],
    },
    contacto: {
      descripcion: "Cómo contactar a Uy Crypto Noticias para correcciones, propuestas o consultas.",
      bajada: "Correcciones, datos, propuestas o consultas.",
      bloques: [
        { p: [
          `Uy Crypto Noticias lo hace el equipo de ${empresa}. Para escribirnos, usa los canales de contacto de ${contactoEmpresa}.`,
          "Si nos avisas de un error en una nota, incluye el enlace a la nota y qué dato está mal: lo revisamos y lo corregimos.",
        ] },
        { h2: "Síguenos", p: [
          `Cada noticia sale también en nuestro canal de <a href="${SITIO.telegram}" target="_blank" rel="noopener">Telegram</a> y los resúmenes en <a href="${SITIO.instagram.es}" target="_blank" rel="noopener">Instagram</a>.`,
        ] },
      ],
    },
  },

  en: {
    acerca: {
      descripcion: "Who makes Uy Crypto News, what we cover and how we work.",
      bajada: "Crypto news from Latin America, explained: what happened and why it matters for the region.",
      bloques: [
        { p: [
          `Uy Crypto News is a digital outlet about crypto and digital finance, written for people who live in or follow Latin America. It is made by the team behind ${empresa}, a Uruguayan company in the sector.`,
          "Every day we pick a few stories, the ones that actually move something in the region, and tell them in three parts: what happened, why it matters for Latin America, and what to watch next. We publish in Spanish, English and Portuguese.",
        ] },
        { h2: "What we cover", p: [
          "Regulation, taxes and adoption across the region; stablecoins, remittances, payments and saving in dollars; big Bitcoin and Ethereum moves with a fact behind them; the exchanges and wallets people use here; and hacks and scams that hit ordinary users.",
          "We don't publish paid stories, price predictions without facts, or rumors.",
        ] },
        { h2: "Transparency", p: [
          `${SITIO.empresa.nombre} buys and sells crypto in Uruguay. Uy Crypto News does not promote its services or anyone else's, and nothing we publish is a recommendation to buy or sell, or financial advice.`,
          () => `How we choose, check and correct stories is set out in our <a href="${rutaPagina("en", "editorial")}">editorial policy</a>.`,
        ] },
      ],
    },
    editorial: {
      descripcion: "How Uy Crypto News chooses, writes, checks and corrects its stories.",
      bajada: "How we choose, write, check and correct what we publish.",
      bloques: [
        { h2: "What we publish", p: [
          "We choose stories for what they mean to people in Latin America. If we can't explain concretely why something matters in the region, we don't publish it. One good story beats three weak ones.",
          "We leave out promotional or sponsored content, daily technical analysis of minor coins, price predictions without facts, and rumors.",
        ] },
        { h2: "Sources", p: [
          "Every story is based on public sources: specialist media, press releases and official documents. All sources are cited and linked at the end of the story, so anyone can check the original. We don't use photos from our sources. Illustrations and charts are our own; photos come from openly licensed collections (Wikimedia Commons, Flickr and others, via Openverse), credited with their author and license, and don't show the event in the story unless we say so.",
        ] },
        { h2: "How we write", p: [
          "Stories are prepared with the help of artificial intelligence tools, from those sources and under fixed editorial rules: clear headlines without clickbait, figures with their source, and no facts that aren't in the original. The English and Portuguese versions are adaptations of the Spanish story.",
        ] },
        { h2: "Independence", p: [
          `Uy Crypto News is made by the team behind ${empresa}. Stories don't promote its services or anyone else's, and we don't accept payment to publish. Nothing we publish is financial advice.`,
        ] },
        { h2: "Corrections", p: [
          () => `If you find a mistake, let us know through our <a href="${rutaPagina("en", "contacto")}">contact page</a>. We correct the story, and when the change is substantial we flag it with the update date.`,
        ] },
      ],
    },
    contacto: {
      descripcion: "How to contact Uy Crypto News for corrections, tips or questions.",
      bajada: "Corrections, tips, proposals or questions.",
      bloques: [
        { p: [
          `Uy Crypto News is made by the team behind ${empresa}. To reach us, use the contact options at ${contactoEmpresa} (in Spanish).`,
          "If you're reporting a mistake, include the link to the story and which fact is wrong: we'll check it and correct it.",
        ] },
        { h2: "Follow us", p: [
          `The day's top stories, summarized, on <a href="${SITIO.instagram.en}" target="_blank" rel="noopener">Instagram</a>.`,
        ] },
      ],
    },
  },

  pt: {
    acerca: {
      descripcion: "Quem faz o Uy Crypto Notícias, o que cobrimos e como trabalhamos.",
      bajada: "Notícias de criptomoedas explicadas para a América Latina: o que aconteceu e por que importa para você.",
      bloques: [
        { p: [
          `O Uy Crypto Notícias é um veículo digital sobre criptomoedas e finanças digitais pensado para quem vive na América Latina. É feito pela equipe da ${empresa}, uma empresa uruguaia do setor.`,
          "Todos os dias escolhemos poucas notícias, as que realmente mexem com algo na região, e as contamos em três partes: o que aconteceu, por que importa na América Latina e o que observar agora. Publicamos em espanhol, inglês e português.",
        ] },
        { h2: "O que cobrimos", p: [
          "Regulação, impostos e adoção nos países da região; stablecoins, remessas, pagamentos e poupança em dólar; movimentos fortes do Bitcoin e do Ethereum com um fato por trás; as exchanges e carteiras usadas aqui; e os ataques hackers e golpes que afetam usuários comuns.",
          "Não publicamos matérias pagas, previsões de preço sem fatos nem boatos.",
        ] },
        { h2: "Transparência", p: [
          `A ${SITIO.empresa.nombre} compra e vende criptomoedas no Uruguai. O Uy Crypto Notícias não promove os serviços dela nem de ninguém, e nada do que publicamos é recomendação de compra ou venda nem recomendação de investimento.`,
          () => `Como escolhemos, verificamos e corrigimos as notícias está na nossa <a href="${rutaPagina("pt", "editorial")}">política editorial</a>.`,
        ] },
      ],
    },
    editorial: {
      descripcion: "Como o Uy Crypto Notícias escolhe, escreve, verifica e corrige suas notícias.",
      bajada: "Como escolhemos, escrevemos, verificamos e corrigimos o que publicamos.",
      bloques: [
        { h2: "O que publicamos", p: [
          "Escolhemos as notícias pelo que significam para quem vive na América Latina. Se não conseguimos explicar concretamente por que um fato importa na região, não publicamos. Uma notícia boa vale mais que três fracas.",
          "Deixamos de fora conteúdo promocional ou patrocinado, análise técnica diária de moedas menores, previsões de preço sem fatos e boatos.",
        ] },
        { h2: "Fontes", p: [
          "Cada notícia se baseia em fontes públicas: veículos especializados, comunicados e documentos oficiais. Todas as fontes são citadas e linkadas no fim da notícia, para que qualquer pessoa possa ir ao original. Não usamos fotos das fontes. As ilustrações e os gráficos são próprios; as fotos vêm de acervos com licença livre (Wikimedia Commons, Flickr e outros, via Openverse), com autor e licença indicados, e não mostram o fato da notícia, a menos que digamos isso.",
        ] },
        { h2: "Como escrevemos", p: [
          "As notícias são preparadas com a ajuda de ferramentas de inteligência artificial, a partir dessas fontes e com regras editoriais fixas: títulos claros e sem clickbait, números com sua fonte e nenhum dado que não esteja no original. As versões em inglês e português são adaptações da notícia em espanhol.",
        ] },
        { h2: "Independência", p: [
          `O Uy Crypto Notícias é feito pela equipe da ${empresa}. As notícias não promovem os serviços dela nem de terceiros, e não aceitamos pagamento para publicar. Nada do que publicamos é recomendação de investimento.`,
        ] },
        { h2: "Correções", p: [
          () => `Se encontrar um erro, avise-nos pela página de <a href="${rutaPagina("pt", "contacto")}">contato</a>. Corrigimos a notícia e, quando a mudança é de fundo, indicamos com a data de atualização.`,
        ] },
      ],
    },
    contacto: {
      descripcion: "Como entrar em contato com o Uy Crypto Notícias para correções, sugestões ou dúvidas.",
      bajada: "Correções, informações, propostas ou dúvidas.",
      bloques: [
        { p: [
          `O Uy Crypto Notícias é feito pela equipe da ${empresa}. Para falar com a gente, use os canais de contato de ${contactoEmpresa} (em espanhol).`,
          "Se for avisar de um erro em uma notícia, inclua o link da notícia e qual dado está errado: vamos revisar e corrigir.",
        ] },
        { h2: "Siga-nos", p: [
          `As principais notícias do dia, resumidas, no <a href="${SITIO.instagram.pt}" target="_blank" rel="noopener">Instagram</a>.`,
        ] },
      ],
    },
  },
};
