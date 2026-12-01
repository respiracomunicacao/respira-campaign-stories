import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "dist-pages");

function githubPagesOutputPlugin(): Plugin {
  return {
    name: "github-pages-output",
    closeBundle() {
      const nestedHtml = path.join(outDir, "pages", "index.html");
      const rootHtml = path.join(outDir, "index.html");
      if (fs.existsSync(nestedHtml)) {
        fs.copyFileSync(nestedHtml, rootHtml);
        fs.rmSync(path.join(outDir, "pages"), { recursive: true, force: true });
      }
      if (fs.existsSync(rootHtml)) {
        fs.copyFileSync(rootHtml, path.join(outDir, "404.html"));
        for (const route of ["cases", "cases/legado-grupo-diersmann"]) {
          const dir = path.join(outDir, route);
          fs.mkdirSync(dir, { recursive: true });
          fs.copyFileSync(rootHtml, path.join(dir, "index.html"));
        }
      }
      fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
    },
  };
}

export default defineConfig({
  base: "/respira-campaign-stories/",
  publicDir: "public",
  plugins: [react(), tailwindcss(), tsconfigPaths(), githubPagesOutputPlugin()],
  build: {
    outDir: "dist-pages",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "pages/index.html"),
    },
  },
});
