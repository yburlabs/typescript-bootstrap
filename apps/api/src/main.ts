import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { serveWeb } from "./web.ts";

const app = createApp();
// Only `mise run start` sets it. In development Vite serves the web app.
const webRoot = process.env["WEB_ROOT"];
if (webRoot !== undefined) {
  serveWeb(app, webRoot);
}
const server = serve({ fetch: app.fetch, port: Number(process.env["PORT"] ?? 3000) });

// A host sends SIGTERM before it stops the app: finish the open requests, then exit.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close();
  });
}
