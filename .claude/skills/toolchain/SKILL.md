---
name: toolchain
description: Install, update or change this project's toolchain with mise. Use when asked to set up or install the project, update or upgrade mise, add, upgrade or remove a tool or an npm package (node, pnpm, rumdl, agnix, tombi, typos, zizmor, actionlint, shellcheck, lychee, kingfisher, osv-scanner, uv, copier, oxlint, vitest), or when check:mise fails.
---

# Toolchain

mise is the only installer. `bin/mise` is a generated launcher pinned to one
mise version. `min_version` in `mise.toml` must equal that pin.

Change `mise.toml` only with the `Edit` tool.

## Install

Run `./bin/mise install`. It downloads the pinned mise on first run, then every
tool in `mise.toml`. Then run `mise run setup`, which installs the npm packages
of `pnpm-lock.yaml`. Never write a custom install script.

## Update mise

1. Run `mise run mise:update`. It updates the global mise, generates `bin/mise`
   for that version and sets `min_version` to it.
2. Run `mise run check`.
3. Commit `bin/mise` and `mise.toml` together.

Never edit `bin/mise` by hand. Never run `./bin/mise self-update`.

## Add, upgrade or remove a tool

1. Find the exact version with `./bin/mise latest <tool>`.
2. To add or upgrade a tool, set `<tool> = "<exact version>"` in the `[tools]`
   table of `mise.toml` with the `Edit` tool. Never use `latest` or a range.
3. To remove a tool, delete its line from `[tools]` with the `Edit` tool.
4. Run `./bin/mise install`.
5. Run `mise run check`.

## Add, upgrade or remove an npm package

A tool that npm publishes, such as `oxlint`, is an npm package, not a mise tool.

1. Put the exact version in `catalog` in `pnpm-workspace.yaml`. Keep the list
   in alphabetical order.
2. In the `package.json` of the package that uses it, write
   `"<package>": "catalog:"`. Checks and build tools go in the root one.
3. Run `pnpm install --no-frozen-lockfile`, then `mise run check`.

- pnpm rejects a version that is less than 7 days old. Choose an older one.
  Do not add an exception, except for a security fix.
- pnpm runs an install script only for a package in `allowBuilds`.
- `check:audit` fails on a known vulnerability. Upgrade the package. If a
  dependency of a dependency has it, add an entry to `overrides` in
  `pnpm-workspace.yaml` with a comment that says when to remove it.

## check:mise fails

- If the message is `min_version != bin/mise pin` or `bin/mise differs`, the
  two values drifted or someone edited `bin/mise`. Run `mise run mise:update`.
