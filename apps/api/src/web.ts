import { serveStatic } from "@hono/node-server/serve-static";
import type { Hono } from "hono";

/** Serves the web build in `root` for every path outside `/api`. */
export function serveWeb(app: Hono, root: string): void {
  app.get("/api/*", (context) => context.notFound());
  // Vite puts a hash in the name of every asset, so a copy never gets old.
  app.get(
    "/assets/*",
    serveStatic({
      root,
      onFound: (_path, context) => {
        context.header("Cache-Control", "public, max-age=31536000, immutable");
      },
    }),
    (context) => context.notFound(),
  );
  app.get("*", serveStatic({ root }));
  // The web app has its own routes, so any other path gets its page.
  app.get("*", serveStatic({ root, path: "index.html" }));
}
