# Uy Crypto Noticias

Medio de noticias cripto para Latinoamérica: web en Astro (GitHub Pages), en español, inglés (`/en/`) y portugués (`/pt/`), más un canal de Telegram en español.

- Cada nota tiene el mismo id en `src/content/noticias`, `src/content/en` y `src/content/pt`. Los textos de la interfaz, en `src/i18n.mjs`.

- `/noticias`: la rutina. Lee los feeds, elige, redacta, registra y hace push. Las reglas editoriales están en `.claude/skills/noticias/SKILL.md`.
- Un push a `main` dispara `.github/workflows/noticias.yml`, que publica la web y después manda a Telegram lo que está en `data/pendientes-telegram.json`.
- Antes de trabajar, haz `git pull`: la Action commitea la cola de Telegram.
- El frontmatter de las notas es un campo por línea con el valor en JSON; los scripts lo leen así.
- `scripts/generar-notas.mjs` es la versión por API (opción A, se paga aparte). Hoy no se usa.
