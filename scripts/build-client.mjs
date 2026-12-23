/**
 * build-client.mjs — build Vite automatisé, par établissement.
 * Usage :
 *   node scripts/build-client.mjs <client> [<client> ...]
 *   node scripts/build-client.mjs --all
 *   node scripts/build-client.mjs --root   (établissement par défaut, à la racine)
 *   node scripts/build-client.mjs --cloudflare
 * Exemple : npm run build:client -- clinique-sante-helene
 *
 * --cloudflare (ou --netlify) lit la variable CLINIC (un projet Cloudflare
 * Pages par clinique). Sans CLINIC, tous les établissements sont générés
 * dans un seul site avec portail.
 *
 * Chaque client correspond à un dossier de `prospect/` contenant config.js et
 * data.js. Le résultat est écrit dans `dist/<client>/` (ou `dist/` avec
 * --root). L'établissement par défaut est celui référencé dans index.html.
 */
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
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

/**
 * Page d'accueil de dist/ : regroupe sur une seule page les liens vers
 * tous les établissements générés.
 */
async function writePortal(clients) {
  const cards = clients.map(client => {
    const label = client.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
    return `<a class="card" href="./${client}/">
        <span class="name">${label}</span>
        <span class="slug">${client}</span>
      </a>`;
  }).join("\n      ");

  const html = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gabarit Santé — établissements</title>
    <style>
      :root { color-scheme: light; }
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 2rem 1rem;
        font-family: Inter, system-ui, sans-serif; background: #F4F8FB; color: #123B65; }
      main { width: 100%; max-width: 720px; }
      h1 { font-size: clamp(1.6rem, 4vw, 2.5rem); margin: 0 0 .5rem; }
      p { margin: 0 0 2rem; color: #4A6478; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; }
      .card { display: flex; flex-direction: column; gap: .35rem; padding: 1.25rem 1.5rem;
        border-radius: 1rem; background: #FFFFFF; border: 1px solid #D8E3EC; color: inherit;
        text-decoration: none; box-shadow: 0 4px 16px rgba(18, 59, 101, .06);
        transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
      .card:hover, .card:focus-visible { transform: translateY(-2px); border-color: #1677C8;
        box-shadow: 0 10px 24px rgba(18, 59, 101, .12); outline: none; }
      .name { font-weight: 600; font-size: 1.05rem; }
      .slug { font-size: .8rem; color: #6B8194; font-family: ui-monospace, monospace; }
    </style>
  </head>
  <body>
    <main>
      <h1>Gabarit Santé</h1>
      <p>Choisissez un établissement à consulter.</p>
      <div class="grid">
      ${cards}
      </div>
    </main>
  </body>
</html>`;
  await mkdir(join(root, "dist"), { recursive: true });
  await writeFile(join(root, "dist", "index.html"), html, "utf8");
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
const fromEnv = flags.includes("--netlify") || flags.includes("--cloudflare");
let targets;
if (flags.includes("--all")) targets = available;
else if (flags.includes("--root")) targets = [fallback || available[0]];
else if (fromEnv) targets = process.env.CLINIC ? [process.env.CLINIC] : available;
else targets = names;

if (!targets.length) {
  console.error("Aucun client indiqué.");
  console.error("Usage : node scripts/build-client.mjs <client> | --all | --root | --netlify | --cloudflare");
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
    /* --root ou build CI avec un seul client : site déployé à la racine de dist/. */
    const atRoot = flags.includes("--root") || (fromEnv && targets.length === 1);
    process.env.CLIENT = client;
    process.env.OUT_DIR = atRoot ? "dist" : join("dist", client);
    await build({
      configFile: resolve(root, "vite.config.js"),
      mode: "production",
      define: { __CLIENT__: JSON.stringify(client) }
    });
    console.log(`✓ ${client} → ${process.env.OUT_DIR}/`);
  }

  if (flags.includes("--all") || (fromEnv && targets.length > 1)) {
    await writePortal(targets);
    console.log(`\nPortail regroupant les liens : dist/index.html`);
  }

  console.log(`\nBuild terminé : ${targets.length} site(s) dans dist/.`);
} catch (error) {
  console.error(`\nÉchec du build : ${error.message}`);
  process.exit(1);
}
