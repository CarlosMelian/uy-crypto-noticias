// robots.txt: todo el sitio es indexable; indica dónde están los sitemaps.
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const url = (p) => new URL(`${base}/${p}`, site).href;
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${url("sitemap-index.xml")}\nSitemap: ${url("news-sitemap.xml")}\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
