import { defineConfig } from "orval";

// check:generated writes to a copy, so it sets another root.
const root = process.env.GENERATE_ROOT ?? ".";
const input = `${root}/specs/openapi.yaml`;

export default defineConfig({
  api: {
    input,
    output: {
      mode: "split",
      // Without it, nothing checks or sends the headers of an operation.
      headers: true,
      target: `${root}/apps/api/src/generated/api.ts`,
      client: "hono",
      // It says that an import has the .ts extension.
      tsconfig: "./tsconfig.base.json",
      override: {
        // Orval writes a stub for a new operation and keeps the body of an existing handler.
        hono: {
          handlers: `${root}/apps/api/src/handlers`,
          // The routes in api.ts import the handlers with no extension, and Node rejects that.
          compositeRoute: `${root}/apps/api/src/generated/routes.ts`,
        },
      },
    },
  },
  web: {
    input,
    output: {
      mode: "split",
      headers: true,
      target: `${root}/apps/web/src/generated/api.ts`,
      client: "react-query",
      httpClient: "fetch",
      override: {
        // Without it, an error response such as 500 counts as data.
        fetch: { forceSuccessResponse: true },
        query: { version: 5 },
      },
    },
  },
});
