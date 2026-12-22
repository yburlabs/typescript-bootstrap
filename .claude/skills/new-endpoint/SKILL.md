---
name: new-endpoint
description: Add or change an API operation, starting from the TypeSpec description. Use when the user wants a new route, a changed request or response, or a new API type.
---

# New endpoint

1. Pick the module that owns the logic. If no module fits, create one with
   the `new-module` skill.
2. Write or change the operation and its models in `specs/main.tsp`. Give
   each one a doc comment. Add `| Problem` to the answer of each operation:
   it is the body of every error.
3. Run `mise run generate`. It writes the route, the validators, the web
   client and a handler stub in `apps/api/src/handlers/<operation>.ts`.
4. Write the logic and its tests in the core of the module.
5. Write the handler body. Follow `.claude/rules/api.md`.
6. If the use case needs an adapter, build it in
   `apps/api/src/adapters.ts` and import it in the handler.
7. Add a test of the route to `apps/api/src`. Call it with
   `createApp().request()`.
8. If you removed an operation, delete its handler file.
9. Run `mise run check` and fix every failure.
