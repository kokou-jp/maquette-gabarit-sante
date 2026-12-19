/**
 * generate-placeholders.mjs
 * ------------------------------------------------------------------
 * Génère les visuels de démonstration (SVG) du gabarit.
 * Aucun visuel médical réel n'est inventé : les fichiers produits sont
 * des placeholders clairement identifiés, à remplacer par les photos
 * officielles de l'établissement.
 *
 * Usage : node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "images", "placeholders");
mkdirSync(outDir, { recursive: true });

const palette = {
  primary: "#1677C8",
  deep: "#123B65",
  turquoise: "#20BFA9",
  tint: "#F4F8FC",
};

const scene = (w, h, label, accent = palette.primary) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.tint}"/>
      <stop offset="1" stop-color="#DCEAF8"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <circle cx="${w * 0.82}" cy="${h * 0.24}" r="${h * 0.3}" fill="${accent}" opacity="0.12"/>
  <circle cx="${w * 0.16}" cy="${h * 0.82}" r="${h * 0.22}" fill="${palette.turquoise}" opacity="0.14"/>
  <g transform="translate(${w / 2 - 34} ${h / 2 - 74})">
    <rect width="68" height="68" rx="18" fill="${palette.deep}"/>
    <rect x="29" y="14" width="10" height="40" rx="4" fill="#fff"/>
    <rect x="14" y="29" width="40" height="10" rx="4" fill="#fff"/>
    <circle cx="55" cy="13" r="7" fill="${palette.turquoise}"/>
  </g>
  <text x="50%" y="${h / 2 + 34}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="${Math.round(h * 0.045)}" font-weight="700" fill="${palette.deep}">${label}</text>
  <text x="50%" y="${h / 2 + 62}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="${Math.round(h * 0.032)}" fill="#526277">Visuel de démonstration — à remplacer</text>
</svg>`.trim();

const specialty = (label, accent) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img" aria-label="${label}">
  <rect width="640" height="400" fill="${palette.tint}"/>
  <circle cx="545" cy="90" r="130" fill="${accent}" opacity="0.14"/>
  <circle cx="90" cy="340" r="110" fill="${palette.turquoise}" opacity="0.16"/>
  <g transform="translate(272 130)">
    <rect width="96" height="96" rx="26" fill="${palette.deep}"/>
    <rect x="41" y="22" width="14" height="52" rx="6" fill="#fff"/>
    <rect x="22" y="41" width="52" height="14" rx="6" fill="#fff"/>
    <circle cx="78" cy="18" r="9" fill="${palette.turquoise}"/>
  </g>
  <text x="320" y="290" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700" fill="${palette.deep}">${label}</text>
  <text x="320" y="320" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="16" fill="#526277">Visuel de démonstration</text>
</svg>`.trim();

const portrait = (name, accent) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" role="img" aria-label="Portrait de démonstration">
  <rect width="400" height="500" fill="${palette.tint}"/>
  <circle cx="200" cy="170" r="125" fill="${accent}" opacity="0.12"/>
  <circle cx="200" cy="190" r="68" fill="#B9CDE4"/>
  <path d="M70 500c0-92 58-160 130-160s130 68 130 160z" fill="#B9CDE4"/>
  <rect x="150" y="330" width="100" height="100" rx="18" fill="${palette.deep}"/>
  <rect x="192" y="352" width="16" height="56" rx="6" fill="#fff"/>
  <rect x="172" y="372" width="56" height="16" rx="6" fill="#fff"/>
  <text x="200" y="472" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="600" fill="${palette.deep}">${name}</text>
</svg>`.trim();

const files = {
  "hero-consultation.svg": scene(800, 560, "Accueil & consultation", palette.primary),
  "clinic-environment.svg": scene(800, 600, "Environnement de soins", palette.turquoise),
  "spec-pediatrie.svg": specialty("Pédiatrie", palette.turquoise),
  "spec-medecine-generale.svg": specialty("Médecine générale", palette.primary),
  "spec-gynecologie.svg": specialty("Gynécologie-obstétrique", "#E679A6"),
  "spec-examens.svg": specialty("Centre d'examens", "#7C6BD6"),
  "spec-soins-accompagnement.svg": specialty("Soins d'accompagnement", "#E0A458"),
  "doctor-1.svg": portrait("Praticien 1", palette.primary),
  "doctor-2.svg": portrait("Praticien 2", palette.turquoise),
  "doctor-3.svg": portrait("Praticienne 3", "#E679A6"),
  "doctor-4.svg": portrait("Praticien 4", "#7C6BD6"),
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(outDir, name), content + "\n", "utf8");
  console.log("✓", name);
}
console.log(`\n${Object.keys(files).length} visuels générés dans ${outDir}`);
