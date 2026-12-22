---
name: new-module
description: Create the packages of a new business module with `mise run new:module`. Use when the product needs a new business capability, or when asked to add a module, a bounded context or a new package under modules/. Never create a module package by hand.
---

# New module

The template in `templates/module` creates the module packages. Do not write
their `package.json`, `tsconfig.json` or `src/index.ts` by hand.

## When to use it

- Use it for a new business capability that has its own data and rules.
- Do not use it to add code to a module that exists. Add files to that
  module's packages.
- If a module that exists starts to do I/O, give it an adapters package: copy
  `templates/module/adapters` to `modules/<module>/adapters`, remove the
  `.tmpl` suffixes and replace `{{ name }}` with the module name.

## Create the module

1. Choose the name: the business term in lowercase kebab-case, such as
   `order-book`.
2. If the module does I/O, run `mise run new:module <name>`.
3. If the module does no I/O, run `mise run new:module <name> --no-io`.
4. Run `mise run check`.

The command fails before it writes anything if the module exists or if the
name is not valid.

## Add dependencies

- Add a dependency when the code first uses it. The check fails on an unused
  dependency.
- For a workspace package, write `"@modules/<package>": "workspace:*"` in
  `dependencies` and run `pnpm install --no-frozen-lockfile`.
- For an npm package, follow the `toolchain` skill. If a pure package uses
  it, add it to `PURE_NPM`, as `.claude/rules/architecture.md` says.
