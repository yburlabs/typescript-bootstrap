import { defineConfig } from "orval";

// check:generated writes to a copy, so it sets another root.
const root = process.env.GENERATE_ROOT ?? ".";
const input = `${root}/specs/openapi.yaml`;

export default defineConfig({
  api: {
    input,
    output: {
      mode: "split",
      target: `${root}/apps/api/src/generated/api.ts`,
      client: "hono",
      override: {
        // Orval writes a stub for a new operation and keeps the body of an existing handler.
        hono: { handlers: `${root}/apps/api/src/handlers` },
      },
    },
  },
  web: {
    input,
    output: {
      mode: "split",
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
