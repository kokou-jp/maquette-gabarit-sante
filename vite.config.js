import { defineConfig } from "vite";
import { cp } from "node:fs/promises";
import { resolve } from "node:path";

/**
 * Build par établissement : CLIENT est défini par scripts/build-client.mjs.
 * Les scripts classiques (config.js, data.js, composants) ne sont pas bundlés
 * par Vite : un plugin les recopie tels quels dans dist/<client>/.
 */
const client = process.env.CLIENT;

/** Réécrit index.html pour pointer vers le prospect sélectionné. */
function clientHtmlPlugin() {
  return {
    name: "client-html",
    transformIndexHtml(html) {
      if (!client) return html;
      return html
        .replace(/prospect\/[^/"']+\/config\.js/, `prospect/${client}/config.js`)
        .replace(/prospect\/[^/"']+\/data\.js/, `prospect/${client}/data.js`);
    }
  };
}

/** Copie les scripts classiques et les assets du client dans le dist. */
function copyClassicScriptsPlugin(outDir) {
  return {
    name: "copy-classic-scripts",
    apply: "build",
    async closeBundle() {
      await cp(resolve("src"), resolve(outDir, "src"), { recursive: true });
      await cp(resolve("prospect", client), resolve(outDir, "prospect", client), { recursive: true });
      await cp(resolve("assets"), resolve(outDir, "assets"), { recursive: true }).catch(() => {});
    }
  };
}

export default defineConfig(() => {
  const outDir = process.env.OUT_DIR || (client ? `dist/${client}` : "dist");
  return {
    /* Chemins relatifs : indispensable pour GitHub Pages (sous-dossier). */
    base: "./",
    plugins: [clientHtmlPlugin(), copyClassicScriptsPlugin(outDir)],
    build: {
      outDir,
      emptyOutDir: true
    }
  };
});
