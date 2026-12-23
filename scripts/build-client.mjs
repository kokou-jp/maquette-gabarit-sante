/**
 * build-client.mjs — génère un site statique prêt à publier, par établissement.
 * Usage :
 *   node scripts/build-client.mjs <client> [<client> ...]
 *   node scripts/build-client.mjs --all
 * Exemple : npm run build:client -- clinique-sante-helene
 *
 * Le client correspond à un dossier de `prospect/` contenant config.js et
 * data.js. Le résultat est écrit dans `dist/<client>/`.
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const prospectDir = join(root, "prospect");
const distDir = join(root, "dist");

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

async function buildClient(client, available) {
  if (!available.includes(client)) {
    throw new Error(`Client inconnu : "${client}". Choix possibles : ${available.join(", ")}`);
  }

  const outDir = join(distDir, client);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  /* Sources communes au gabarit. */
  await cp(join(root, "src"), join(outDir, "src"), { recursive: true });

  /* Assets racine éventuels (favicons, polices, images). */
  try {
    await cp(join(root, "assets"), join(outDir, "assets"), { recursive: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  /* Données de l'établissement, au même chemin relatif que dans index.html. */
  await cp(join(prospectDir, client), join(outDir, "prospect", client), { recursive: true });

  /* index.html : on remplace uniquement le prospect sélectionné. */
  let html = await readFile(join(root, "index.html"), "utf8");
  html = html
    .replace(/prospect\/[^/"']+\/config\.js/, `prospect/${client}/config.js`)
    .replace(/prospect\/[^/"']+\/data\.js/, `prospect/${client}/data.js`);
  html = `<!-- Build : ${client} -->\n${html}`;
  await writeFile(join(outDir, "index.html"), html, "utf8");

  console.log(`✓ ${client} → dist/${client}/`);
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
  console.error(`Usage : node scripts/build-client.mjs <client> | --all`);
  console.error(`Clients disponibles : ${available.join(", ")}`);
  process.exit(1);
}

try {
  for (const client of targets) await buildClient(client, available);
  console.log(`\nBuild terminé : ${targets.length} site(s) dans dist/.`);
} catch (error) {
  console.error(`\nÉchec du build : ${error.message}`);
  process.exit(1);
}
