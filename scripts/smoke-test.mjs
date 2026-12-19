/**
 * smoke-test.mjs
 * ------------------------------------------------------------------
 * Vérifie, sans navigateur, que l'ensemble des scripts du gabarit
 * s'exécutent et que renderAll() remplit tous les slots sans erreur.
 *
 * Usage : node scripts/smoke-test.mjs
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/* Mini-DOM : suffisant pour les APIs utilisées par le gabarit. */
const elements = new Map();
const element = id => {
  if (!elements.has(id)) {
    const el = {
      id,
      innerHTML: "",
      textContent: "",
      hidden: false,
      href: "",
      type: "",
      dataset: {},
      setAttribute(name, value) { this[name] = value; },
      removeAttribute(name) { delete this[name]; },
      addEventListener() {},
      classList: { add() {}, remove() {}, toggle() {} },
      querySelectorAll: () => []
    };
    /* Faux carrousel : 3 diapositives et 3 pastilles pour tester la logique. */
    if (id === "hero-carousel") {
      const slides = Array.from({ length: 3 }, () => ({
        classList: { toggle() {} },
        setAttribute() {}
      }));
      const dots = Array.from({ length: 3 }, () => ({
        setAttribute() {},
        removeAttribute() {}
      }));
      el.querySelectorAll = selector =>
        selector.includes("slide") ? slides : selector.includes("dot") ? dots : [];
    }
    elements.set(id, el);
  }
  return elements.get(id);
};

const listeners = {};
const documentStub = {
  title: "",
  documentElement: {
    style: { setProperty() {} },
    classList: { add() {}, remove() {} }
  },
  getElementById: element,
  querySelector: () => ({ setAttribute() {} }),
  querySelectorAll: () => [],
  addEventListener: (name, cb) => { listeners[name] = cb; }
};

const sandbox = {
  console,
  document: documentStub,
  setTimeout,
  clearTimeout
};
sandbox.window = sandbox;
const context = vm.createContext(sandbox);

const scripts = [
  "config.js",
  "data.js",
  "src/js/core.js",
  "src/js/components/header.js",
  "src/js/components/hero.js",
  "src/js/components/specialties.js",
  "src/js/components/why-us.js",
  "src/js/components/team.js",
  "src/js/components/booking.js",
  "src/js/components/emergency-banner.js",
  "src/js/components/practical-info.js",
  "src/js/components/contact.js",
  "src/js/components/footer.js",
  "src/js/components/whatsapp-fab.js",
  "src/js/init.js"
];

for (const file of scripts) {
  const code = readFileSync(join(root, file), "utf8");
  vm.runInContext(code, context, { filename: file });
}

/* Déclenche le premier rendu comme le ferait DOMContentLoaded. */
if (typeof listeners.DOMContentLoaded !== "function") {
  throw new Error("init.js n'a pas enregistré d'écouteur DOMContentLoaded.");
}
listeners.DOMContentLoaded();

/* Tous les slots attendus doivent contenir du HTML rendu. */
const slots = [
  "slot-header", "slot-hero", "slot-specialties", "slot-why-us", "slot-team",
  "slot-booking", "slot-emergency", "slot-practical", "slot-contact",
  "slot-footer", "slot-whatsapp"
];
const empty = slots.filter(id => !element(id).innerHTML.trim());
if (empty.length) {
  throw new Error("Slots vides après rendu : " + empty.join(", "));
}

/* Carrousel du héro : navigation circulaire. */
vm.runInContext(`
  heroCarouselNext();
  if (heroCarouselState.index !== 1) throw new Error("heroCarouselNext a échoué.");
  heroCarouselPrev();
  if (heroCarouselState.index !== 0) throw new Error("heroCarouselPrev a échoué.");
  heroCarouselGo(-1);
  if (heroCarouselState.index !== 2) throw new Error("heroCarouselGo ne boucle pas.");
  heroCarouselGo(0);
`, context);

/* Parcours de rendez-vous : les 3 étapes + confirmation doivent fonctionner. */
vm.runInContext(`
  bookingNext();
  bookingNext();
  bookingState.name = "Test Démonstration";
  bookingState.phone = "+228 00 00 00 00";
  bookingNext();
  if (bookingState.step !== 4) throw new Error("Le parcours de rendez-vous n'atteint pas la confirmation (étape " + bookingState.step + ").");
  bookingReset();
  if (bookingState.step !== 1) throw new Error("La réinitialisation du parcours a échoué.");
`, context);

/* Le contenu affiché doit provenir de config.js/data.js. */
if (!element("slot-header").innerHTML.includes("Clinique Sainte-Hélène")) {
  throw new Error("Le nom de l'établissement n'apparaît pas dans l'en-tête.");
}

/* Les presets doivent permettre de changer d'établissement sans recharger. */
vm.runInContext(`
  switchProspect("isis");
  if (!document.getElementById("slot-header").innerHTML.includes("Clinique ISIS")) {
    throw new Error("Le preset ISIS ne s'applique pas.");
  }
  switchProspect("sainte-helene");
`, context);

/* updateClinicData doit mettre à jour le contenu et re-rendre. */
vm.runInContext(`
  updateClinicData({ team: { title: "Équipe de test" } });
  if (!document.getElementById("slot-team").innerHTML.includes("Équipe de test")) {
    throw new Error("updateClinicData ne re-rend pas la section équipe.");
  }
`, context);

console.log(`✓ ${scripts.length} scripts chargés`);
console.log(`✓ ${slots.length} slots rendus`);
console.log("✓ Carrousel du héro (navigation circulaire)");
console.log("✓ Parcours de rendez-vous (3 étapes + confirmation + reset)");
console.log("✓ Smoke test réussi");
