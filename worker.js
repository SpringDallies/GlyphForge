export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = decodeURIComponent(url.pathname);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET,HEAD,POST,OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type,Range",
        },
      });
    }

    // No-op API endpoints (mirror server.mjs behavior)
    if (
      request.method === "POST" &&
      (pathname === "/api/track" ||
        pathname === "/api/feedback" ||
        pathname.startsWith("/_vercel/insights/"))
    ) {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    // Only GET/HEAD are served
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    // Serve static assets from the public/ directory
    try {
      return await env.ASSETS.fetch(request);
    } catch {
      return new Response("Not Found", { status: 404 });
    }
  },
};
