---
name: web-add-primitive
description: Add a basic part from the shadcn registry to the web app. Use when no part, variant or composition of parts gives what a screen needs.
---

# Add a basic part

1. In `apps/web`, run `pnpm dlx shadcn@4.24.1 view <name>`. Read the source
   and its dependencies.
2. Run `pnpm dlx shadcn@4.24.1 add <name>`.
3. Fit the new file to the project:
   - Start it with one comment line that says what the part is for.
   - Import `cn` from `@/lib/utils.ts`.
   - Replace palette colors with token names. If no token fits, add one with
     a light and a dark value.
   - Remove inline `style` and `.dark` classes.
4. Undo every change that the command made to `tokens.css` and that you do
   not need.
5. If the part needs an npm package, add it as the `toolchain` skill says.
6. Run `mise run check` and fix every failure.
