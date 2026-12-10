// Serves the supreme-products R2 bucket to the public with edge caching,
// so product images never pass through Vercel.
// Bindings needed: BUCKET (R2 bucket: supreme-products)
const PREFIX = "s/1022051/"; // key prefix the site's images live under

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }
    const url = new URL(request.url);
    const key = PREFIX + decodeURIComponent(url.pathname.slice(1));
    if (url.pathname === "/" || key.includes("..")) {
      return new Response("Not found", { status: 404 });
    }

    const cache = caches.default;
    const cacheKey = new Request(url.origin + url.pathname, { method: "GET" });
    let res = await cache.match(cacheKey);
    if (res) return res;

    const obj = await env.BUCKET.get(key);
    if (!obj) return new Response("Not found", { status: 404, headers: { "cache-control": "public, max-age=60" } });

    const headers = new Headers();
    obj.writeHttpMetadata(headers);
    headers.set("etag", obj.httpEtag);
    headers.set("cache-control", "public, max-age=31536000, immutable");
    headers.set("access-control-allow-origin", "*");
    res = new Response(request.method === "HEAD" ? null : obj.body, { headers });
    if (request.method === "GET") ctx.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  },
};
