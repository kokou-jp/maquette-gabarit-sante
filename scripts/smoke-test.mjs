/**
 * smoke-test.mjs
 * ------------------------------------------------------------------
 * Vérifie, sans navigateur, que l'ensemble des scripts du gabarit
 * s'exécutent et que renderAll() remplit tous les slots sans erreur,
 * pour chaque établissement de prospect/.
 *
 * Usage : node scripts/smoke-test.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const localScripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)]
  .map(m => m[1])
  .filter(src => !/^https?:\/\//i.test(src));

const slots = [
  "slot-header", "slot-hero", "slot-specialties", "slot-why-us", "slot-team",
  "slot-booking", "slot-emergency", "slot-practical", "slot-contact",
  "slot-footer", "slot-whatsapp"
];

/** Mini-DOM : suffisant pour les APIs utilisées par le gabarit. */
function createDom() {
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) {
      const slides = Array.from({ length: 3 }, () => ({ classList: { toggle() {} }, setAttribute() {} }));
      const dots = Array.from({ length: 3 }, () => ({ setAttribute() {}, removeAttribute() {} }));
      const el = {
        id,
        innerHTML: "",
        textContent: "",
        hidden: false,
        href: "",
        type: "",
        dataset: {},
        parentNode: null,
        children: [],
        setAttribute(name, value) { this[name] = value; },
        removeAttribute(name) { delete this[name]; },
        appendChild(child) {
          if (child.parentNode) {
            child.parentNode.children = child.parentNode.children.filter(c => c !== child);
          }
          this.children.push(child);
          child.parentNode = this;
          return child;
        },
        addEventListener() {},
        classList: { add() {}, remove() {}, toggle() {} },
        querySelectorAll: selector =>
          selector.includes("slide") ? slides : selector.includes("dot") ? dots : []
      };
      if (id === "hero-carousel") {
        el.querySelectorAll = selector =>
          selector.includes("slide") ? slides : selector.includes("dot") ? dots : [];
      }
      elements.set(id, el);
    }
    return elements.get(id);
  };

  /* <main> contient les 8 slots de contenu dans l'ordre de index.html. */
  const main = element("main-content");
  for (const slot of slots.slice(1, 9)) main.appendChild(element(slot));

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
  return { element, listeners, documentStub, main };
}

/** Charge les scripts d'un client dans un contexte VM propre. */
function loadClient(client, dom) {
  const sandbox = {
    console,
    document: dom.documentStub,
    setTimeout,
    clearTimeout
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);

  const scripts = localScripts.map(src =>
    src.replace(/prospect\/[^/"']+\/(config|data)\.js/, `prospect/${client}/$1.js`)
  );
  for (const file of scripts) {
    vm.runInContext(readFileSync(join(root, file), "utf8"), context, { filename: file });
  }
  dom.listeners.DOMContentLoaded();
  return { context, sandbox };
}

function check(slotsCount) {
  const clients = readdirSync(join(root, "prospect"), { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .filter(name => {
      const dir = join(root, "prospect", name);
      return readdirSync(dir).includes("config.js") && readdirSync(dir).includes("data.js");
    })
    .sort();

  if (!clients.length) throw new Error("Aucun établissement trouvé dans prospect/.");

  for (const client of clients) {
    const dom = createDom();
    const { context, sandbox } = loadClient(client, dom);
    const cfg = sandbox.CLINIC_CONFIG;
    const data = sandbox.CLINIC_DATA;

    const empty = slots.filter(id => !dom.element(id).innerHTML.trim());
    if (empty.length) throw new Error(`[${client}] Slots vides après rendu : ${empty.join(", ")}`);

    /* Toutes les ancres de navigation doivent pointer vers une section rendue. */
    const rendered = slots.map(id => dom.element(id).innerHTML).join("\n");
    const ids = new Set([...rendered.matchAll(/<section[^>]*\bid="(sec-[^"]+)"/g)].map(m => m[1]));
    const missingAnchors = data.navigation
      .map(item => `sec-${item.id}`)
      .filter(id => !ids.has(id));
    if (missingAnchors.length) {
      throw new Error(`[${client}] Ancres de navigation sans section : ${missingAnchors.join(", ")}`);
    }

    /* Ordre des sections conforme à config.sections.order. */
    const slotByKey = {
      hero: "hero", specialties: "specialties", whyUs: "why-us", team: "team",
      booking: "booking", emergencyBanner: "emergency", practicalInfo: "practical", contact: "contact"
    };
    const order = cfg.sections.order || [];
    const actual = dom.main.children.map(el => el.id.replace(/^slot-/, ""));
    const expected = order.map(key => slotByKey[key] || key).filter(key => actual.includes(key));
    if (expected.join(",") !== actual.join(",")) {
      throw new Error(`[${client}] Ordre des sections incorrect : ${actual.join(", ")}`);
    }

    /* Bloc « Services » affiché uniquement si autorisé et renseigné. */
    const hasServices = dom.element("slot-specialties").innerHTML.includes("Services &amp; plateau technique");
    const shouldHaveServices = cfg.sections.services !== false && (data.services || []).length > 0;
    if (hasServices !== shouldHaveServices) {
      throw new Error(`[${client}] Bloc services incohérent avec config.sections.services`);
    }

    /* Mise en page des pôles conforme au profil visuel. */
    const isList = cfg.design.specialtyLayout === "list";
    const specialtiesHtml = dom.element("slot-specialties").innerHTML;
    if (isList !== specialtiesHtml.includes("flex flex-col sm:flex-row items-stretch")) {
      throw new Error(`[${client}] specialtyLayout non appliqué`);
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

    /* updateClinicData doit mettre à jour le contenu et re-rendre. */
    vm.runInContext(`
      updateClinicData({ team: { title: "Équipe de test" } });
      if (!document.getElementById("slot-team").innerHTML.includes("Équipe de test")) {
        throw new Error("updateClinicData ne re-rend pas la section équipe.");
      }
    `, context);

    console.log(`✓ ${client} : ${slots.length} slots, ancres, ordre et parcours validés`);
  }

  /* Les presets permettent de changer d'établissement sans recharger. */
  const dom = createDom();
  const { context, sandbox } = loadClient(clients[0], dom);
  const presetId = Object.keys(sandbox.CLINIC_PRESETS || {}).find(id => id !== sandbox.CLINIC_CONFIG.id);
  if (presetId) {
    vm.runInContext(`
      switchProspect(${JSON.stringify(presetId)});
      if (!document.getElementById("slot-footer").innerHTML.includes(globalThis.CLINIC_PRESETS[${JSON.stringify(presetId)}].identity.name)) {
        throw new Error("Le preset ${presetId} ne s'applique pas.");
      }
    `, context);
  }

  console.log(`✓ ${localScripts.length} scripts chargés par client`);
  console.log(`✓ ${slotsCount} slots rendus`);
  console.log(`✓ ${clients.length} établissements validés`);
  console.log("✓ Smoke test réussi");
}

check(slots.length);
