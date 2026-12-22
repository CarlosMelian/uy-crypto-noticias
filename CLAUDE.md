# Uy Crypto Noticias

Medio de noticias cripto para Latinoamérica: web en Astro (GitHub Pages), en español, inglés (`/en/`) y portugués (`/pt/`), más un canal de Telegram en español.

- Cada nota tiene el mismo id en `src/content/noticias`, `src/content/en` y `src/content/pt`. Los textos de la interfaz, en `src/i18n.mjs`.

- `/noticias`: la rutina. Lee los feeds, elige, redacta, registra y hace push. Las reglas editoriales están en `.claude/skills/noticias/SKILL.md`.
- Un push a `main` dispara `.github/workflows/noticias.yml`, que publica la web y después manda a Telegram lo que está en `data/pendientes-telegram.json`.
- Antes de trabajar, haz `git pull`: la Action commitea la cola de Telegram.
- La imagen de cada nota es una foto con licencia libre de Openverse (`fotos/<id>.jpg`, `scripts/instagram/foto.mjs`; credenciales en `.env.local`) o, si no hay una que sirva, una ilustración propia (`ilustraciones/<id>.svg`). Nunca fotos de las fuentes.
- El frontmatter de las notas es un campo por línea con el valor en JSON; los scripts lo leen así.
- Instagram: tres cuentas, cada una en su idioma (`scripts/instagram/cuentas.mjs`), dos carruseles por día (10:00 y 19:00, UTC−3). @uycryptomonedas es un proyecto independiente: no publicar ahí (paso 4d de la rutina). Publica solo `.github/workflows/instagram.yml`; nunca a mano.
- `scripts/generar-notas.mjs` es la versión por API (opción A, se paga aparte). Hoy no se usa.
