/**
 * The composition root of the API: it builds the adapters, gives them to the use cases and
 * serves the generated routes.
 */
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import routes from "./generated/api.ts";

/** Builds the whole API, so a test can call it without a server. */
export function createApp(): Hono {
  const app = new Hono();
  app.route("/", routes);
  app.notFound((context) => context.json({ message: "Not found" }, 404));
  app.onError((error, context) => {
    if (error instanceof HTTPException) {
      return context.json({ message: error.message }, error.status);
    }
    // Workers Logs keeps the fault. The caller gets no detail of it.
    console.error(error);
    return context.json({ message: "Internal error" }, 500);
  });
  return app;
}
