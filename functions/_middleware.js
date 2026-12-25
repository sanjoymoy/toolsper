import { CORE_PATHS, getDripState, normalizePath } from "./_lib/drip-schedule.js";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const norm = normalizePath(url.pathname);

  // Pass through static assets, sitemap, robots, and JSON endpoints untouched
  if (
    norm.startsWith("/assets/") ||
    norm.startsWith("/.well-known/") ||
    /\.(css|js|png|jpg|jpeg|webp|ico|svg|xml|txt|json)$/i.test(norm)
  ) {
    return context.next();
  }

  const response = await context.next();
  const ct = response.headers.get("content-type") || "";
  if (!ct.includes("text/html")) {
    return response;
  }

  // Determine whether this page is unlocked for search indexing
  let allowIndex = CORE_PATHS.has(norm);
  if (!allowIndex) {
    const m = norm.match(/^\/([a-z0-9-]+)\/$/);
    if (m) {
      const state = getDripState();
      allowIndex = state.unlockedSet.has(m[1]);
    }
  }

  const robotsValue = allowIndex ? "index, follow" : "noindex, follow";
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", robotsValue);

  if (allowIndex) {
    return new Response(response.body, { status: response.status, headers });
  }

  // Rewrite <meta name="robots"> to "noindex, follow" on unreleased pages
  const rewriter = new HTMLRewriter().on('meta[name="robots"]', {
    element(el) {
      el.setAttribute("content", "noindex, follow");
    }
  });

  return rewriter.transform(new Response(response.body, { status: response.status, headers }));
}
