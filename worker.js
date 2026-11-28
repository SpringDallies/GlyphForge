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

    if (pathname === "/") {
      return Response.redirect(new URL("/app", url), 302);
    }

    // Serve app shell for /app and /app/ (Next.js app base path)
    if (pathname === "/app" || pathname === "/app/") {
      return env.ASSETS.fetch(new URL("/app/index.html", url));
    }

    return env.ASSETS.fetch(request);
  },
};
