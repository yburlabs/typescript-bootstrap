import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import type { Problem } from "./generated/api.schemas.ts";
import routes from "./generated/routes.ts";

/** Builds the whole API, so a test can call it without a server. */
export function createApp(): Hono {
  const app = new Hono();
  app.route("/", routes);
  app.notFound((context) => context.json({ message: "Not found" } satisfies Problem, 404));
  app.onError((error, context) => {
    if (error instanceof HTTPException) {
      return context.json({ message: error.message } satisfies Problem, error.status);
    }
    // The log keeps the fault. The caller gets no detail of it.
    console.error(error);
    return context.json({ message: "Internal error" } satisfies Problem, 500);
  });
  return app;
}
