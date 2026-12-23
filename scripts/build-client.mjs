/**
 * build-client.mjs — build Vite automatisé, par établissement.
 * Usage :
 *   node scripts/build-client.mjs <client> [<client> ...]
 *   node scripts/build-client.mjs --all
 * Exemple : npm run build:client -- clinique-sante-helene
 *
 * Chaque client correspond à un dossier de `prospect/` contenant config.js et
 * data.js. Le résultat est écrit dans `dist/<client>/`, plus un portail
 * `dist/index.html` listant les sites générés.
 */
import { readdir, writeFile } from "node:fs/promises";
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

/** Page d'accueil de dist/ : un lien vers chaque site généré. */
async function writePortal(clients) {
  const links = clients.map(client =>
    `<li><a href="./${client}/">${client}</a></li>`
  ).join("\n        ");
  const html = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gabarit Santé — sites générés</title>
  </head>
  <body>
    <h1>Gabarit Santé</h1>
    <ul>
        ${links}
    </ul>
  </body>
</html>`;
  await writeFile(join(root, "dist", "index.html"), html, "utf8");
}

const args = process.argv.slice(2).filter(Boolean);
const available = await listClients();

if (!available.length) {
  console.error("Aucun établissement trouvé dans prospect/ (config.js + data.js requis).");
  process.exit(1);
}

const targets = args.includes("--all") ? available : args;

if (!targets.length) {
  console.error("Aucun client indiqué.");
  console.error("Usage : node scripts/build-client.mjs <client> | --all");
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
    process.env.CLIENT = client;
    await build({
      configFile: resolve(root, "vite.config.js"),
      mode: "production",
      define: { __CLIENT__: JSON.stringify(client) }
    });
    console.log(`✓ ${client} → dist/${client}/`);
  }

  await writePortal(targets);
  console.log(`\nBuild terminé : ${targets.length} site(s) dans dist/ (portail : dist/index.html).`);
} catch (error) {
  console.error(`\nÉchec du build : ${error.message}`);
  process.exit(1);
}
