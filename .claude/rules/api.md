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
- A success answer is a 200, or a 204 if it has no body. Orval checks no
  other success answer, so `mise run generate` rejects it.
- Every path starts with `/api`. Other paths belong to the web app.

## Handlers

- Keep a handler thin: read the validated input, call one use case of a
  module, and map the result to a response.
- You write the handler body. Orval rewrites only its imports.
- Throw an `HTTPException` for an error that the caller can act on.
  `app.ts` turns any other error into a 500 with no detail.
- Every error answer has the body `Problem` of `specs/main.tsp`.
- `src/validator.ts` checks each request and answer. A wrong request gets a
  400 that names the fields. A wrong answer is a fault of the API: a log
  line and a 500.

## Runtime

Node runs the `.ts` files as they are, with no build.

- Write the file extension in each relative import, such as `./app.ts`.
- Do not use enums, namespaces or parameter properties.
  `erasableSyntaxOnly` rejects them.
- Do not keep the state of a request in a module variable: requests share
  it.
- Do no heavy CPU work in a request: it blocks all other requests.
- Read the environment only in `main.ts` and `adapters.ts`.
- Put a secret in `apps/api/.env` for development and in the environment of
  the host for production, never in a tracked file.
- `mise run start` serves the web build from the API, as in production.
