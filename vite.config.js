import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { resolve } from "path";
import { readFileSync } from "fs";

const pkg = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);
const peerDependenciesNames = Object.keys(pkg.peerDependencies || {});

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.js"),
      formats: ["es", "cjs"],
      fileName: "index",
    },
    rolldownOptions: {
      external: (moduleSpecifier) => {
        return peerDependenciesNames.some(
          (name) =>
            moduleSpecifier === name || moduleSpecifier.startsWith(`${name}/`),
        );
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: false,
  },
});
