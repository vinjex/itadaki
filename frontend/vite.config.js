import { defineConfig } from "vite";

// Self-contained ES modules, written where the integration serves them from: the panel,
// and the icon set every Home Assistant page loads for the sidebar.
export default defineConfig({
  build: {
    lib: {
      entry: { "itadaki-panel": "src/main.js", "itadaki-icons": "src/iconset.js" },
      formats: ["es"],
      fileName: (_format, name) => `${name}.js`,
    },
    outDir: "../custom_components/itadaki/frontend",
    emptyOutDir: false,
    minify: true,
  },
});
