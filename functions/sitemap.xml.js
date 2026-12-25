import { CORE_PATHS, SITE_URL, getDripState } from "./_lib/drip-schedule.js";

export async function onRequestGet() {
  const state = getDripState();
  const today = new Date().toISOString().slice(0, 10);

  const urls = [];
  for (const p of CORE_PATHS) {
    urls.push({
      loc: `${SITE_URL}${p}`,
      priority: p === "/" ? "1.0" : "0.6"
    });
  }
  for (const slug of state.unlockedSlugs) {
    urls.push({
      loc: `${SITE_URL}/${slug}/`,
      priority: "0.8"
    });
  }

  const body = urls
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${u.priority}</priority></url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300"
    }
  });
}
