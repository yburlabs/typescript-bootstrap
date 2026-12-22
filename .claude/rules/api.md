---
paths: ["apps/api/**", "specs/**"]
---

# API

## Types come from TypeSpec

- Write request and response types only in `specs/`. Do not write a second
  interface or a Zod schema for the same type.
- `mise run generate` writes `specs/openapi.yaml`, the `generated` folders
  and a stub for each new handler. Commit its output.
- `check:generated` fails if the output does not match `specs/`.
- Every path starts with `/api`. Other paths belong to the web app.

## Handlers

- Keep a handler thin: read the validated input, call one use case of a
  module, and map the result to a response.
- You write the handler body. Orval rewrites only its imports.
- Throw an `HTTPException` for an error that the caller can act on.
  `app.ts` turns any other error into a 500 with no detail.

## Runtime

The API runs on Cloudflare Workers.

- Use web standard APIs, such as `fetch` and `crypto.subtle`. Do not use
  Node APIs.
- Do not keep the state of a request in a module variable: requests share
  it.
- Do no heavy CPU work in a request. The limit of the free plan is 10 ms.
- Do not use enums, namespaces or parameter properties.
  `erasableSyntaxOnly` rejects them.
- Put a secret in `apps/api/.dev.vars` for development and in a Wrangler
  secret for production, never in a tracked file.
