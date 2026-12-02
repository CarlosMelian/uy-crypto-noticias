import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL y BASE_PATH los completa el workflow de GitHub Pages.
// Con dominio propio: SITE_URL=https://uycryptonoticias.com y BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || "http://localhost:4321",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
