# Architecture

The product is a pnpm workspace. `dependency-cruiser` checks which code may
import which (`.dependency-cruiser.cjs`). `tsc` and `oxlint` keep I/O out of
pure packages. If you change a rule, change its config and this file
together.

## Folders

| Folder | What it holds |
| --- | --- |
| `specs` | The HTTP API in TypeSpec, the source of every request and response type |
| `apps/api` | The API: a Hono app on Node |
| `apps/web` | The web app: React, Vite and Tailwind |
| `modules/<module>` | One business capability |

## Modules

- Name a module with the business term, in lowercase kebab-case, such as
  `order-book`.
- A module has only these 3 packages. The folder sets the kind.

| Folder | Package | What it holds | It can use |
| --- | --- | --- | --- |
| `contract` | `@modules/<module>-contract` | Data types and ports that other modules use | Other contracts |
| `core` | `@modules/<module>` | Domain and use cases, with no I/O | Its own contract, other contracts |
| `adapters` | `@modules/<module>-adapters` | Port implementations, with all I/O | Its own module and contract, other contracts |

- Give every module a contract and a core. If it has I/O, add adapters.
- Only the API can use a core or an adapters package of a module.
- The web app can use only contracts. It reaches the API over HTTP.
- No module can use an app.
- A new module needs no edit in any config.

## Boundaries

- A package can use only the packages in its `package.json`.
- Other code imports a package only through its `src/index.ts`. Export only
  what callers use.
- Files do not import each other in a circle.

## Pure packages

A contract and a core are pure: they have no I/O.

- Their `tsconfig.json` has no runtime types, so `fetch`, `process`, timers
  and `node:` imports do not compile.
- `oxlint` rejects `Date` and `Math.random`. Get the time and random values
  through a port that an adapter implements. Keep a time as a number or an
  ISO string.
- A pure package can use an npm package only if `PURE_NPM` in
  `.dependency-cruiser.cjs` lists it. Add only a package that does no I/O.

## The API app

`apps/api/src/adapters.ts` builds each adapter once, from `process.env`. The
handlers import the adapters from it and give them to the use cases. The
first adapter creates the file. `.claude/rules/api.md` has the rules.

## The web app

- A screen is in a scope folder, `apps/web/src/scopes/<scope>`. If a module
  owns the capability, give the scope the name of the module.
- Other code imports a scope only through its `index.ts`.
- `components` and `lib` import nothing from a scope.
- `.claude/rules/web.md` has the rules for screens.

## Tests

- Put a test next to the file that it tests, as `<file>.test.ts`.
- The tests of `apps/web` run in happy-dom, all other tests in Node.
- Keep `main.ts` and `main.tsx` to the start of the app. The coverage gate
  does not measure them.
- Test a use case with a fake port, not with a mock of a module.
