import { defineConfig } from "vitest/config";

// A test file belongs to a project by its folder, so a new test needs no edit here.
export default defineConfig({
  test: {
    projects: [
      "apps/*",
      { test: { name: "modules", environment: "node", include: ["modules/*/*/src/**/*.test.ts"] } },
    ],
    coverage: {
      // The v8 provider does not run inside workerd.
      provider: "istanbul",
      reporter: ["text"],
      include: ["apps/*/src/**/*.{ts,tsx}", "modules/*/*/src/**/*.ts"],
      // A main file only starts the app.
      exclude: ["**/generated/**", "**/*.test.{ts,tsx}", "apps/*/src/main.{ts,tsx}"],
      thresholds: { lines: 80 },
    },
  },
});
