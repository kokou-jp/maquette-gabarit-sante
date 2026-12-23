/**
 * build-client.mjs — build Vite automatisé, par établissement.
 * Usage :
 *   node scripts/build-client.mjs <client> [<client> ...]
 *   node scripts/build-client.mjs --all
 *   node scripts/build-client.mjs --root   (établissement par défaut, à la racine)
 * Exemple : npm run build:client -- clinique-sante-helene
 *
 * Chaque client correspond à un dossier de `prospect/` contenant config.js et
 * data.js. Le résultat est écrit dans `dist/<client>/` (ou `dist/` avec
 * --root). L'établissement par défaut est celui référencé dans index.html.
 */
import { readFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const prospectDir = join(root, "prospect");

/** Liste les établissements valides (dossier avec config.js et data.js). */
async function listClients() {
  const entries = await readdir(prospectDir, { withFileTypes: true });
  const clients = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const files = await readdir(join(prospectDir, entry.name));
    if (files.includes("config.js") && files.includes("data.js")) clients.push(entry.name);
  }
  return clients.sort();
}

/** Établissement référencé par index.html (site affiché par défaut). */
async function defaultClient() {
  const html = await readFile(join(root, "index.html"), "utf8");
  const match = html.match(/prospect\/([^/"']+)\/config\.js/);
  return match ? match[1] : null;
}

const args = process.argv.slice(2).filter(Boolean);
const flags = args.filter(arg => arg.startsWith("--"));
const names = args.filter(arg => !arg.startsWith("--"));
const available = await listClients();

if (!available.length) {
  console.error("Aucun établissement trouvé dans prospect/ (config.js + data.js requis).");
  process.exit(1);
}

const fallback = await defaultClient();
let targets;
if (flags.includes("--all")) targets = available;
else if (flags.includes("--root")) targets = [fallback || available[0]];
else targets = names;

if (!targets.length) {
  console.error("Aucun client indiqué.");
  console.error("Usage : node scripts/build-client.mjs <client> | --all | --root");
  console.error(`Clients disponibles : ${available.join(", ")}`);
  process.exit(1);
}

const invalid = targets.filter(client => !available.includes(client));
if (invalid.length) {
  console.error(`Client(s) inconnu(s) : ${invalid.join(", ")}`);
  console.error(`Choix possibles : ${available.join(", ")}`);
  process.exit(1);
}

try {
  for (const client of targets) {
    /* --root : un seul site déployé à la racine de dist/. */
    const atRoot = flags.includes("--root");
    process.env.CLIENT = client;
    process.env.OUT_DIR = atRoot ? "dist" : join("dist", client);
    await build({
      configFile: resolve(root, "vite.config.js"),
      mode: "production",
      define: { __CLIENT__: JSON.stringify(client) }
    });
    console.log(`✓ ${client} → ${process.env.OUT_DIR}/`);
  }

  console.log(`\nBuild terminé : ${targets.length} site(s) dans dist/.`);
} catch (error) {
  console.error(`\nÉchec du build : ${error.message}`);
  process.exit(1);
}
