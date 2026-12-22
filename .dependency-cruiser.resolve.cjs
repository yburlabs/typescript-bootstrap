// How dependency-cruiser finds the "@/" imports of the web app (apps/web/tsconfig.json).
const path = require("node:path");

module.exports = {
  resolve: { alias: { "@": path.resolve(__dirname, "apps/web/src") } },
};
