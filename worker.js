export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = decodeURIComponent(url.pathname);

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

    if (
      request.method === "POST" &&
      (pathname === "/api/track" ||
        pathname === "/api/feedback" ||
        pathname.startsWith("/_vercel/insights/"))
    ) {
      return new Response(null, {
        status: 204,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }

    // Stub API endpoints for missing backend routes
    if (pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ ok: true, data: null }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    if (pathname === "/") {
      return Response.redirect(new URL("/app", url), 302);
    }

    // Serve app shell for /app and /app/ (Next.js app base path)
    if (pathname === "/app" || pathname === "/app/") {
      const res = await env.ASSETS.fetch(new Request(new URL("/app/index.html", url), request));
      const headers = new Headers(res.headers);
      headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
      return new Response(res.body, { status: res.status, headers });
    }

    // Fix doubled /app/_next//app/_next/ prefix from Turbopack lazy chunks
    if (/^\/app\/_next\/+app\/_next\//.test(pathname)) {
      const fixed = pathname.replace(/^\/app\/_next\/+app\/_next\//, "/app/_next/");
      return env.ASSETS.fetch(new Request(new URL(fixed, url), request));
    }

    return env.ASSETS.fetch(request);
  },
};
