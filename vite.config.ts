import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";

const BASE = "/app-lab1/";

type Lab = { sections: { apps: { id: string }[] }[] };

/** GitHub Pages has no rewrites, so each app gets its own copy of index.html. */
function pages(): Plugin {
  return {
    name: "app-lab1-pages",
    apply: "build",
    closeBundle() {
      const lab = parse(readFileSync("src/apps.yaml", "utf8")) as Lab;
      for (const app of lab.sections.flatMap((s) => s.apps)) {
        mkdirSync(`dist/app/${app.id}`, { recursive: true });
        copyFileSync("dist/index.html", `dist/app/${app.id}/index.html`);
      }
      copyFileSync("dist/index.html", "dist/404.html");
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), pages()],
  build: { chunkSizeWarningLimit: 1500 },
  define: { __VERSION__: JSON.stringify(JSON.parse(readFileSync("package.json", "utf8")).version) },
});
