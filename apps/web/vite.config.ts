import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  // wrangler dev serves the API on its default port.
  server: { proxy: { "/api": "http://localhost:8787" } },
});
