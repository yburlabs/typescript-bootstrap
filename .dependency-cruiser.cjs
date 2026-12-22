// Which code may import which (`mise run check:arch`). Rules: .claude/rules/architecture.md.
// The folder sets the kind of a package, so a new module needs no edit here.

// npm packages that a pure package may use. A package here does no I/O.
const PURE_NPM = ["zod"];

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "module-folders",
      comment: "A module has only the folders contract, core and adapters.",
      severity: "error",
      from: {},
      to: { path: "^modules/", pathNot: "^modules/[^/]+/(contract|core|adapters)/" },
    },
    {
      name: "contract-uses-contracts",
      comment: "A contract uses only other contracts.",
      severity: "error",
      from: { path: "^modules/[^/]+/contract/" },
      to: { path: "^(modules|apps)/", pathNot: "^modules/[^/]+/contract/" },
    },
    {
      name: "core-uses-contracts",
      comment: "A core uses only itself and contracts.",
      severity: "error",
      from: { path: "^modules/([^/]+)/core/" },
      to: { path: "^(modules|apps)/", pathNot: ["^modules/$1/core/", "^modules/[^/]+/contract/"] },
    },
    {
      name: "adapters-use-own-module",
      comment: "Adapters use only their own module and contracts.",
      severity: "error",
      from: { path: "^modules/([^/]+)/adapters/" },
      to: { path: "^(modules|apps)/", pathNot: ["^modules/$1/", "^modules/[^/]+/contract/"] },
    },
    {
      name: "pure-npm",
      comment:
        "A pure package uses an npm package only if PURE_NPM lists it. Tests may use Vitest.",
      severity: "error",
      from: { path: "^modules/[^/]+/(contract|core)/", pathNot: "\\.test\\.ts$" },
      to: { path: "node_modules/", pathNot: `node_modules/(${PURE_NPM.join("|")})/` },
    },
    {
      name: "pure-no-node",
      comment: "A pure package uses no Node module.",
      severity: "error",
      from: { path: "^modules/[^/]+/(contract|core)/", pathNot: "\\.test\\.ts$" },
      to: { dependencyTypes: ["core"] },
    },
    {
      name: "web-uses-contracts",
      comment: "The web app reaches the API over HTTP. Of the modules it uses only contracts.",
      severity: "error",
      from: { path: "^apps/web/" },
      to: { path: "^(modules|apps)/", pathNot: ["^apps/web/", "^modules/[^/]+/contract/"] },
    },
    {
      name: "app-not-app",
      comment: "An app imports no other app.",
      severity: "error",
      from: { path: "^apps/([^/]+)/" },
      to: { path: "^apps/", pathNot: "^apps/$1/" },
    },
    {
      name: "scope-door",
      comment: "Code outside a web scope imports only its index.ts.",
      severity: "error",
      from: { path: "^apps/web/src/", pathNot: "^apps/web/src/scopes/" },
      to: { path: "^apps/web/src/scopes/", pathNot: "^apps/web/src/scopes/[^/]+/index\\.ts$" },
    },
    {
      name: "scope-door-between-scopes",
      comment: "A web scope imports only the index.ts of another scope.",
      severity: "error",
      from: { path: "^apps/web/src/scopes/([^/]+)/" },
      to: {
        path: "^apps/web/src/scopes/",
        pathNot: ["^apps/web/src/scopes/$1/", "^apps/web/src/scopes/[^/]+/index\\.ts$"],
      },
    },
    {
      name: "common-not-scopes",
      comment: "Common web code imports nothing from a scope.",
      severity: "error",
      from: { path: "^apps/web/src/(components|lib)/" },
      to: { path: "^apps/web/src/scopes/" },
    },
    {
      name: "no-circular",
      comment: "Files do not import each other in a circle.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "not-resolvable",
      comment: "An import that does not resolve would pass every other rule.",
      severity: "error",
      from: {},
      to: { couldNotResolve: true, pathNot: "^cloudflare:" },
    },
  ],
  options: {
    // Type-only imports count too.
    tsPreCompilationDeps: true,
    doNotFollow: { path: "node_modules" },
    // Build output of this repo only: many npm packages also have a dist folder.
    exclude: { path: "^(apps|modules)/.*/(dist|\\.wrangler)/" },
    enhancedResolveOptions: { exportsFields: ["exports"], conditionNames: ["import", "types"] },
    // The "@/" imports of the web app.
    webpackConfig: { fileName: ".dependency-cruiser.resolve.cjs" },
  },
};
