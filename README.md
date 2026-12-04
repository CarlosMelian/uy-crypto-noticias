# Uy Crypto Noticias

Medio automatizado de noticias cripto para Latinoamérica: **web propia + canal de Telegram**.

## Cómo funciona

Las notas las escribe **Claude Code con tu plan** (sin API paga), siguiendo la skill `/noticias`. Una tarea programada la dispara 2 veces por día.

1. **Candidatos** (`scripts/candidatos.mjs`): lee los RSS de `scripts/fuentes.mjs` y deja en `data/candidatos.json` lo de las últimas 24 h que todavía no se evaluó.
2. **Claude Code elige y redacta** hasta 3 notas con ángulo latinoamericano. Si el RSS trae poco texto, abre la nota original. Las guarda en `src/content/noticias/*.md`.
3. **Registro** (`scripts/registrar.mjs`): marca los candidatos como vistos (`data/vistas.json`, 14 días) y encola las notas en `data/pendientes-telegram.json`.
4. **Push a `main`**. GitHub Actions publica la web en GitHub Pages y después `scripts/publicar-telegram.mjs` manda cada nota al canal, con link a **nuestra** web y la fuente citada.

**Idiomas:** la web sale en español (raíz), inglés (`/en/`, Uy Crypto News) y portugués de Brasil (`/pt/`, Uy Crypto Notícias). Cada nota existe con el mismo nombre de archivo en `src/content/noticias`, `src/content/en` y `src/content/pt`; la rutina escribe las tres versiones. Cada idioma tiene su portada, su RSS (`/rss.xml`, `/en/rss.xml`, `/pt/rss.xml`) y enlaces `hreflang` entre versiones. Los textos de la interfaz están en `src/i18n.mjs`. Telegram sigue solo en español.

**SEO:** `robots.txt` apunta a dos sitemaps: `sitemap-index.xml` (todas las páginas, con fecha y versiones en otros idiomas) y `news-sitemap.xml` (las notas de los últimos 2 días, para Google News). Cada nota lleva datos estructurados `NewsArticle` y el sitio, los del medio (`NewsMediaOrganization`, con `public/logo.png`). Tras cada publicación, `scripts/indexnow.mjs` avisa a Bing y otros buscadores de las páginas nuevas. El logo y los íconos salen de `node scripts/logo.mjs`.

**Instagram:** tres cuentas, cada una en su idioma: @uycryptonoticias (español), @uycryptonews (inglés) y @uycryptonewsbr (portugués); dos carruseles por día en cada una (@uycryptomonedas es un proyecto aparte y este sistema no publica ahí) a las 10:00 y a las 19:00 (UTC−3) con las noticias más importantes. La rutina escribe el texto de cada carrusel en `instagram/carruseles/<lang>/<id>.json` (solo texto: el diseño está fijo en `instagram/plantilla/`), lo renderiza con el Chrome instalado (`node scripts/instagram/render.mjs <id>`) y lo encola (`node scripts/instagram/encolar.mjs <id>`). Las placas se sirven desde la web (`public/instagram/`), y `.github/workflows/instagram.yml` publica en cada franja lo que toca en cada cuenta (`scripts/instagram/publicar.mjs`); lo que tiene más de 36 h se descarta. Sin credenciales corre en simulacro. Para conectar las cuentas, carga en los secrets del repo `IG_USER_ID_ES`, `IG_USER_ID_EN`, `IG_USER_ID_PT` y un token de System User en `IG_TOKEN` (o uno por cuenta: `IG_TOKEN_ES`…). Las cuentas y su idioma están en `scripts/instagram/cuentas.mjs`, y comprueba con `npm run ig:comprobar`.

**Imágenes:** antes de armar la web, `scripts/imagenes.mjs` crea una tarjeta con la marca para cada nota (la vista previa de los links). Para las notas de precio, las que llevan `grafico: "bitcoin"` en el frontmatter, crea además un gráfico de 30 días con datos de CoinGecko. Y para la portada de la web convierte en imagen la ilustración que Claude dibuja en `ilustraciones/<id>.svg` (reglas en `scripts/ilustraciones.mjs`); si no hay ilustración, usa el tema de la nota en grande (con la línea de precio de fondo, si hay gráfico). Tras un cambio de diseño, `node scripts/imagenes.mjs --rehacer` regenera tarjetas y portadas. Todos los mensajes de Telegram salen como foto: el gráfico si la nota lo tiene, y si no, la tarjeta. Las tarjetas y los gráficos se generan también en inglés y portugués (`<id>-en.png`, `<id>-grafico-pt.png`…); la ilustración es una sola para los tres idiomas. Las imágenes se guardan en `public/notas/`. Nunca se usan fotos de las fuentes.

Las reglas editoriales (qué elegir, cómo escribir, el formato de la nota) están en [.claude/skills/noticias/SKILL.md](.claude/skills/noticias/SKILL.md).

## Puesta en marcha

### 1. Telegram
1. En Telegram, habla con **@BotFather**, usa `/newbot` y guarda el **token**.
2. Crea el canal (por ejemplo `@uycryptonoticias`) y agrega al bot como **administrador** con permiso para publicar.

### 2. GitHub
1. Sube este proyecto a un repo (por ejemplo `uy-crypto-noticias`), rama `main`.
2. **Settings → Pages → Source**: elige **GitHub Actions**.
3. **Settings → Secrets and variables → Actions**:
   - *Secret*: `TELEGRAM_BOT_TOKEN`
   - *Variable*: `TELEGRAM_CHANNEL_ID` = `@uycryptonoticias` (o el id numérico `-100…`)

### 3. Tarea programada en Claude
Crea una tarea programada en Claude Code que corra `/noticias` en la carpeta de este proyecto, por ejemplo a las 9:00 y a las 18:00. Cada corrida usa parte de los límites de tu plan.

### 4. Dominio propio (opcional, recomendado)
Configúralo en **Settings → Pages → Custom domain**. El workflow toma solo la URL nueva.

### 5. Ajustes de marca
En `src/config.mjs` van el link real del canal de Telegram y el de Instagram.

## Comandos útiles (PowerShell)

```powershell
npm install
npm run dev                      # web en http://localhost:4321
npm run candidatos               # ver candidatos de las últimas 24 h
npm run telegram:prueba          # ver los mensajes de Telegram pendientes, sin enviar
```

## Pasar a la API más adelante (opción A)

`scripts/generar-notas.mjs` hace la misma rutina con la API de Claude, sin depender de tu PC ni de tu plan, pero se paga aparte. Con Sonnet 5.5 cuesta unos USD 10–15 por mes. Para activarlo:

1. Agrega el secret `ANTHROPIC_API_KEY`.
2. Agrega al workflow un job con `schedule` que corra `npm run generar` y haga commit antes del job `web`.

## Cuidados editoriales

- Cada nota cita y enlaza sus fuentes. No se copian textos ni imágenes.
- El valor propio es el contexto latinoamericano, presentado como análisis.
- Revisa las primeras notas a mano y ajusta la skill si hace falta.
