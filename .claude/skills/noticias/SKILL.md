---
name: noticias
description: Rutina de Uy Crypto Noticias. Lee los feeds cripto, elige las noticias que importan en Latinoamérica, redacta las notas para la web, las encola para el canal de Telegram y hace push para que se publiquen. Usar cuando el pedido sea la rutina de noticias, publicar noticias, generar notas, o cuando la dispare una tarea programada.
---

# Rutina de noticias

La web sale en tres idiomas: español (la original, en la raíz), inglés (`/en/`, "Uy Crypto News") y portugués de Brasil (`/pt/`, "Uy Crypto Notícias"). Cada nota se escribe en español y después se adapta a los otros dos (paso 4c). Telegram es solo en español. En Instagram hay tres cuentas, cada una en su idioma: @uycryptonoticias (español), @uycryptonews (inglés) y @uycryptonewsbr (portugués); @uycryptomonedas es otro proyecto y no se toca. Cada una publica dos carruseles por día, a las 10:00 y a las 19:00 (UTC−3), con las noticias más importantes (paso 4d).

Cada corrida publica **hasta 3 notas** (pueden ser menos, o ninguna si no hay nada que valga la pena). El push a `main` dispara GitHub Actions, que publica la web y después manda cada nota al canal de Telegram. No hay que hacer nada más.

Si la corrida la dispara una tarea programada, nadie está mirando: no hagas preguntas, decide con estas reglas y deja todo dicho en el reporte final.

## 1. Preparar

```bash
git pull --rebase
npm ci        # solo si falta node_modules
node scripts/candidatos.mjs 24
```

El script lista los candidatos nuevos de las últimas 24 h y los guarda en `data/candidatos.json`: cada uno trae `n`, `fuente`, `titulo`, `url`, `fecha` y `texto`. También guarda en `recientes` los títulos de las últimas notas publicadas. Si hay 0 candidatos, salta al paso 5 sin ids.

## 2. Elegir

Lee `data/candidatos.json` y elige hasta 3 noticias, de más a menos importante.

**Priorizar:**
- regulación, impuestos y adopción en países de Latinoamérica;
- stablecoins, remesas, pagos y ahorro en dólares;
- movimientos fuertes de Bitcoin y Ethereum, con un hecho detrás;
- exchanges y billeteras usados en la región;
- hackeos, estafas y fallas que afecten a usuarios comunes;
- decisiones de EE. UU. o de grandes empresas que mueven el mercado (ETFs, SEC, la Fed, Strategy).

**Descartar:**
- notas promocionales o de patrocinio;
- análisis técnico diario de una altcoin ("FIL cae 2,41%…");
- predicciones de precio sin hechos y rumores;
- todo lo que no sea cripto o finanzas digitales (DiarioBitcoin publica también tecnología general y entretenimiento);
- temas que ya están en `recientes`, salvo que haya un hecho nuevo importante. Compara por **hecho**, no por título: "Bitcoin rebota tras su peor mes" y "Los ETF cierran su peor mes con salidas récord" son la misma historia;
- noticias a las que no puedas darles un ángulo latinoamericano concreto (ver regla 4 de redacción). Si no hay ángulo, no hay nota.

Si varios candidatos cuentan lo mismo, se juntan en **una** nota con todas esas fuentes. Es mejor publicar 1 nota buena que 3 flojas.

## 3. Leer las fuentes

Las fuentes en inglés (CoinDesk, Decrypt, The Block) suelen traer en el RSS solo una o dos líneas. Si el `texto` de un candidato elegido tiene menos de ~800 caracteres, abre su `url` con WebFetch para leer la nota completa. Si la página no carga, usa solo lo que hay. Si con eso no alcanza para una nota honesta, descarta ese candidato y no inventes.

## 4. Redactar cada nota

Crea `src/content/noticias/AAAA-MM-DD-slug.md`. La fecha es la de hoy en UTC; el slug va en minúsculas, sin tildes, con guiones y con un máximo de 50 caracteres (Windows no admite rutas largas). El frontmatter tiene **un campo por línea con el valor en JSON**, exactamente así:

```markdown
---
titulo: "Título propio, claro, sin clickbait (máx. 90 caracteres)"
resumen: "Bajada de 1 o 2 oraciones."
fecha: 2026-12-02T15:00:00.000Z
etiquetas: ["Bitcoin", "Regulación", "Argentina"]
fuentes: [{"nombre":"CoinDesk","url":"https://..."},{"nombre":"CriptoNoticias","url":"https://..."}]
telegram: "Texto para el canal: 2 a 4 líneas, 1 o 2 emojis como mucho. Sin link (se agrega solo)."
---

## Qué pasó

...

## Por qué importa en Latinoamérica

...

## Qué mirar ahora

...
```

- `grafico` (opcional, va después de `telegram`): `grafico: "bitcoin"`. Ponlo **solo** cuando la noticia trata sobre el precio de esa moneda (una suba o caída fuerte, un piso, un récord); así la nota sale con un gráfico de 30 días en la web y en Telegram. Valores posibles: `"bitcoin"`, `"ethereum"`, `"solana"`, `"xrp"`. En las demás notas no lo pongas. La tarjeta y el gráfico los genera GitHub Actions; tú solo dibujas la ilustración (paso 4b).
- `fecha`: la hora actual en UTC, en formato ISO.
- `actualizada` (opcional, va después de `fecha`): si una nota ya publicada se corrige o se amplía con un dato de fondo, agrega la hora UTC del cambio (`actualizada: 2026-12-08T14:00:00.000Z`) en los tres idiomas. La nota muestra "Actualizada" y Google ve la fecha. Una errata menor no lo necesita.
- `etiquetas`: de 1 a 4, solo temas, países o entidades que aparecen en la nota. Si la noticia es de un país, el país va como etiqueta. El orden importa: si la nota se queda sin ilustración, la primera etiqueta que no sea genérica (Bitcoin, Ethereum, Cripto, Criptomonedas, Mercado) es la palabra que sale en grande en su imagen de portada, así que pon primero la más específica y corta ("Argentina", "Binance", "Stablecoins").
- `fuentes`: el `nombre` tal como figura en el candidato y la `url` exacta del candidato.
- Cuerpo: de 250 a 450 palabras. La sección *Qué mirar ahora* es opcional. No pongas la lista de fuentes en el cuerpo: la web la agrega sola.

**Reglas de redacción:**
1. **Español neutro latinoamericano**, con tuteo ("tú", "puedes"), sin voseo ni modismos de un solo país. El público es toda LatAm.
2. **Solo hechos que estén en las fuentes.** Nada de cifras, fechas, citas o nombres inventados. Si un dato no está, no va.
3. **No copiar.** Redacta con tus palabras; no traduzcas párrafos literales. Una cita textual solo si está en la fuente, corta y atribuida.
4. **El valor propio es el ángulo latinoamericano**: qué significa para alguien que ahorra en dólares, cobra remesas, sufre inflación, usa exchanges de la región o sigue la regulación de su país.
   - Todos los hechos van en *Qué pasó*. La sección *Por qué importa en Latinoamérica* es solo ese ángulo, no más datos de la noticia.
   - Escríbelo en condicional y desde el lector ("esto podría…", "para quien cobra en pesos…"), nunca como un hecho nuevo.
   - No escribas frases que hablen de la nota o de las fuentes, como "esto es análisis" o "según mi interpretación". El condicional ya lo deja claro.
5. **Nunca des consejo de inversión** ni digas qué comprar o vender.
6. Tono claro, directo y sin sensacionalismo. Explica la jerga la primera vez que aparece.
7. **Todo en español.** Traduce cargos y términos ("director ejecutivo interino", no "interim CEO"). Los nombres propios de empresas y productos quedan como son.

## 4b. La imagen de cada nota: foto o ilustración

Cada nota lleva **una foto real** si hay una que sirva y, si no, **una ilustración propia**. La foto (o la ilustración) es una sola para los tres idiomas y se usa en todos lados: la portada de la web, arriba de la nota, la tarjeta al compartir el link y en Telegram (la foto de fondo con el titular encima) y el carrusel de Instagram. No hace falta dibujar la ilustración si la nota ya tiene foto.

### Primero, buscar una foto

Fotos con licencia libre de Openverse (Wikimedia Commons, Flickr y otros): CC0, dominio público y CC BY. Nunca uses fotos de las fuentes de la nota ni de ningún otro lado: solo las de este script.

```bash
node --env-file-if-exists=.env.local scripts/instagram/foto.mjs buscar 2026-12-02-slug "Quito Ecuador"
# abre la hoja que indica (hasta 9 candidatas numeradas) y mírala
node --env-file-if-exists=.env.local scripts/instagram/foto.mjs elegir 2026-12-02-slug 4
```

- **La búsqueda, en inglés y simple**: el lugar, la institución o el objeto de la noticia ("Quito Ecuador", "Bogota Colombia", "US Capitol Washington", "Federal Reserve", "Buenos Aires", "hardware wallet", "bank building"). Las búsquedas largas no traen nada. Si la primera no sirve, prueba una o dos más; no más de tres por nota.
- **Elige** la que muestre algo de la noticia: el país, la ciudad, la institución, el objeto. Mira el título de cada candidata: "Senate" puede ser el senado de un estado y no el de EE. UU. La foto se recorta a lo ancho (web) y a lo alto (carrusel), con el titular encima en la parte de abajo: mejor un motivo centrado, con aire.
- **Evita**: fotos viejas en blanco y negro, monedas de bitcoin doradas, gráficos de velas genéricos, personas reconocibles que no sean de la noticia (y nunca una persona real asociada a una estafa o un delito si no es ella), logos de otras marcas y cualquier foto que pueda hacer creer que muestra el hecho (una foto de archivo no es una foto del allanamiento).
- **Si ninguna sirve, no elijas** y dibuja la ilustración. Mejor la ilustración que una foto genérica o que confunde. Notas abstractas (tasas, ETFs, hackeos de protocolos) casi siempre van con ilustración. Para quitar una foto ya elegida: `foto.mjs quitar <id>`.
- Si el script dice que se agotó la cuota, sigue con ilustraciones y dilo en el reporte.

El crédito (autor y licencia) lo ponen solos la web y el carrusel.

### Si no hay foto: la ilustración

Dibújala como SVG en `ilustraciones/<id>.svg` (el mismo id que la nota).

**Qué dibujar:** una sola metáfora visual del hecho central de la nota, que se entienda aunque la imagen se vea chica (200 px de ancho). Ejemplos ya publicados: un banco con una moneda prohibida afuera (un banco que no puede ofrecer bitcoin); una balanza donde la moneda estable pesa menos que el dólar (una stablecoin que perdió la paridad); un depósito que se vacía, con la línea de hasta dónde estaba lleno (salidas récord de un fondo); una moneda que pega en el piso y vuelve a subir (un rebote de precio). Evita la metáfora genérica que serviría para cualquier noticia.

**Reglas de estilo** (`scripts/ilustraciones.mjs` rechaza las que no las cumplen, y la nota sale con la imagen tipográfica):
- Lienzo: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">`, con un `<rect>` de fondo que lo cubra entero.
- Solo estos colores, en hex: `#0F1F45` azul marino, `#2A55A8` azul, `#568BDE` celeste, `#DCE6F5` celeste claro, `#F7F9FC` casi blanco, `#E8A900` dorado, `#C98F00` dorado oscuro (el aro de las monedas). Fondo de un solo color; alterna los fondos entre notas de la misma corrida.
- Formas planas y grandes: `rect`, `circle`, `ellipse`, `polygon`, `path`, `line`. Sin degradados, sin filtros ni sombras difusas, sin `<style>`. Se permiten `opacity`, `clipPath` y `transform`.
- **Nunca** personas, caras ni siluetas de personas reales; **nunca** logos ni marcas (tampoco el símbolo ₿); **nunca** texto, letras ni números. Las monedas son un círculo dorado con un aro dorado oscuro.
- Composición: el motivo principal ocupa al menos la mitad del lienzo, con aire alrededor y un margen de ~80 px a los bordes. Pocas piezas: si necesitas más de ~15 formas, la idea es demasiado complicada.

**Revisa cada ilustración antes de seguir:**

```bash
node scripts/ilustraciones.mjs 2026-12-02-slug-uno 2026-12-02-slug-dos
```

El script valida las reglas y genera una vista previa en PNG; abre esa imagen y mírala. Si no se entiende la idea, si algo queda cortado o si se parece demasiado a otra de la misma corrida, corrígela. Si después de dos intentos no sale una ilustración clara, borra el archivo: la nota sale con la imagen tipográfica, que es mejor que un dibujo confuso.

## 4c. Versiones en inglés y portugués

Por cada nota en español, escribe las otras dos con **el mismo nombre de archivo**:
- `src/content/en/<id>.md`: inglés, para lectores de afuera que siguen Latinoamérica (inversores, periodistas, gente de la industria).
- `src/content/pt/<id>.md`: portugués de Brasil, para lectores brasileños.

**Frontmatter:** el mismo que en español, con `titulo`, `resumen` y `etiquetas` traducidos; `fecha`, `fuentes` y `grafico` (si lo hay) idénticos. **Sin** el campo `telegram`. Para la etiqueta que sale en la imagen, la misma regla de orden del paso 4 (en inglés las genéricas son Bitcoin, Ethereum, Crypto, Markets).

**Secciones**, en este orden:
- inglés: `## What happened`, `## Why it matters for Latin America`, `## What to watch`;
- portugués: `## O que aconteceu`, `## Por que importa para a América Latina`, `## O que observar`.

Respeta esos títulos tal cual: la web resalta en dorado la segunda sección por su título.

**Cómo adaptar:**
1. Los mismos hechos, cifras, citas y fuentes que la versión en español. No agregues ningún dato que no esté en ella, aunque lo sepas: si hace falta contexto, que sea explicación, no información nueva.
2. Adapta, no traduzcas palabra por palabra. Que se lea como escrito en ese idioma.
3. **Inglés:** quien lee no vive en la región, así que en *Why it matters for Latin America* explica el contexto que un latinoamericano da por sabido (por qué la gente ahorra en stablecoins, qué es un control de cambios) y nombra los países. Cifras en formato inglés: "$6.2 billion", "22%", "$60,000". Ortografía estadounidense.
4. **Portugués:** "US$ 6,2 bilhões", "corretora" por exchange, "carteira" por billetera; si encaja con la nota, menciona Brasil en el ángulo, pero sin inventar datos sobre Brasil.
5. Las mismas reglas de siempre: condicional en el ángulo, nada de consejo de inversión, jerga explicada la primera vez.

La foto o la ilustración del paso 4b es una sola para los tres idiomas. Las tarjetas y gráficos de cada idioma los genera GitHub Actions.

## 4d. Carrusel de Instagram

Cada cuenta publica **dos carruseles por día**: a las 10:00 y a las 19:00 (UTC−3), en cada franja el de mayor `prioridad` que esté en su cola. Los que tengan más de 36 h se descartan solos. Por eso, en cada corrida haz **un carrusel**: el de la nota más importante de esta corrida. Siempre sobre una nota publicada en la web.

**Que no quede una franja vacía.** Mira en `instagram/cola.json` cuántos `pendientes` tiene @uycryptonoticias con `fechaNota` de menos de 30 h (los de 36 h se descartan antes de salir). Si son menos de 2 —porque esta corrida no escribió notas o porque su nota no daba para carrusel—, haz uno con la nota más importante de las últimas 24 h que todavía no tenga carrusel (`instagram/carruseles/es/<id>.json`), aunque sea de una corrida anterior. Nunca hagas carrusel de una nota que no está en la web.

- `prioridad`: 3 = la noticia del día (algo que mueve a la región o al mercado); 2 = buena nota; 1 = de relleno. Si en la cola ya hay dos o más carruseles vigentes con prioridad igual o mayor que el que harías (mira `instagram/cola.json`), no hagas otro.
- Escribe los tres en la misma corrida, uno por idioma (cada cuenta toma el de su idioma), con el mismo nombre que la nota: `instagram/carruseles/es/<id>.json`, `…/en/<id>.json`, `…/pt/<id>.json`. Cada uno sale **de la nota de su idioma**.

```json
{
  "prioridad": 3,
  "slides": [
    { "tipo": "portada", "etiqueta": "Binance", "titulo": "Titular corto y directo (máx. 95 caracteres)" },
    { "tipo": "pasó", "texto": "Una idea por placa, máx. 300 caracteres." },
    { "tipo": "pasó", "texto": "Si hace falta, otra placa de qué pasó (el título de la sección no se repite)." },
    { "tipo": "dato", "cifra": "US$ 6.200 M", "pie": "La cifra clave, con qué es (máx. 130 caracteres)." },
    { "tipo": "importa", "texto": "El ángulo latinoamericano, en condicional (máx. 320 caracteres)." },
    { "tipo": "mirar", "texto": "Qué viene (máx. 240 caracteres)." }
  ],
  "caption": "1 o 2 oraciones con el hecho.

La nota completa, con sus fuentes, está en uycryptonews.com (link en la bio).

Información, no consejo financiero.",
  "hashtags": ["#Binance", "#criptomonedas", "#Argentina"]
}
```

**Reglas:**
1. **Nada que no esté en la nota.** El carrusel resume la nota publicada: ni un dato, cifra o nombre más. Si no está en la nota, no va.
2. La portada va primero; `importa` es obligatoria. `dato` solo con una cifra que esté en la nota; `grafico` (sin campos, o con un `texto` corto) solo si la nota tiene gráfico. Como mucho 9 placas: la de cierre (sitio, fuentes y aviso) se agrega sola.
3. El diseño no se toca desde el JSON: solo texto, sin campos de más (el render los rechaza).
4. Caption: en inglés, "The full story, with its sources, is on uycryptonews.com/en (link in bio).

News, not financial advice."; en portugués, "A notícia completa, com as fontes, está em uycryptonews.com/pt (link na bio).

Informação, não recomendação de investimento.". De 3 a 6 hashtags, sin repetir los mismos todos los días.
5. Mismas reglas de redacción que las notas: tuteo neutro en español, condicional en el ángulo, nunca consejo de inversión.

**Foto.** Si la nota tiene foto (paso 4b), el carrusel la usa solo: a pantalla completa en la portada, con el titular encima, y oscurecida de fondo en la placa `dato`. Si no tiene, la portada lleva la ilustración. No hay que hacer nada más.

**Historia.** El render dibuja también una historia por idioma (`public/instagram/<lang>/historias/<id>.jpg`: foto o ilustración, titular y "Nuevo post"), y el publicador la sube a la historia de cada cuenta justo después del carrusel. Ábrela junto con la hoja: si el titular no entra o tapa algo, se corrige igual que el carrusel.

```bash
node scripts/instagram/render.mjs 2026-12-02-slug      # renderiza las placas de los tres idiomas en public/instagram/
node scripts/instagram/hoja.mjs 2026-12-02-slug es     # hoja con todas las placas; ábrela y mírala (también en y pt)
node scripts/instagram/encolar.mjs 2026-12-02-slug     # a la cola de cada cuenta, en su idioma
```

Si el render avisa que una placa se achicó por debajo de 0,85, acorta ese texto. **Mira la hoja de cada idioma antes de encolar**: titular cortado, placa vacía o texto apretado se corrigen antes, no después. Nunca publiques a mano: publica GitHub Actions (`.github/workflows/instagram.yml`).

## 5. Registrar, validar y publicar

```bash
node scripts/registrar.mjs 2026-12-02-slug-uno 2026-12-02-slug-dos   # los ids de las notas escritas (sin .md)
npm run build                                                        # tiene que terminar sin errores
git add src/content/noticias src/content/en src/content/pt ilustraciones fotos data instagram public/instagram
git commit -m "Noticias AAAA-MM-DD HH:MM UTC"
git push
```

`registrar.mjs` marca como vistos **todos** los candidatos evaluados, así no vuelven a aparecer; encola las notas para Telegram y borra `data/candidatos.json`. Se corre aunque no se haya escrito ninguna nota (sin ids).

Antes del commit, comprueba que cada id escrito existe en las tres carpetas (`src/content/noticias`, `src/content/en`, `src/content/pt`). Si el build falla, corrige la nota (casi siempre es el frontmatter) y vuelve a correrlo. No hagas push con el build roto.

Si el push falla porque el remoto cambió (la Action commitea `data/pendientes-telegram.json`), corre `git pull --rebase` y vuelve a hacer push.

## 6. Reporte

Termina con 3 a 7 líneas:
- las notas publicadas (título e id);
- cuántos candidatos se evaluaron;
- qué se descartó que estuvo cerca, y por qué;
- cuántas notas salieron con foto y cuántas con ilustración;
- el carrusel de Instagram que quedó en cola (id y prioridad), o por qué no se hizo;
- cualquier fuente que dio error en `candidatos.mjs`.
