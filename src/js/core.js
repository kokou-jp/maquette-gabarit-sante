/**
 * core.js
 * ------------------------------------------------------------------
 * Cœur du gabarit : état courant, utilitaires partagés, orchestration du
 * rendu et gestion du thème. Les composants (src/js/components/*.js) sont
 * des fonctions de rendu indépendantes appelées par renderAll().
 */

/* État courant : config active (peut changer via le sélecteur) et données. */
let activeConfig = globalThis.CLINIC_CONFIG;
const activeData = globalThis.CLINIC_DATA;

/**
 * État du parcours de rendez-vous (simulation en 3 étapes).
 * Aucune donnée n'est envoyée ni conservée : tout reste en mémoire.
 */
let bookingState = { step: 1, spec: "", date: "", slot: "", name: "", phone: "", email: "" };

/**
 * esc(str) — échappe systématiquement les valeurs issues de la configuration
 * avant injection dans du HTML.
 */
function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
}

/** Construit un lien tel: valide (espaces, tirets et parenthèses retirés). */
function phoneHref(phone) {
  return "tel:" + String(phone || "").replace(/[^\d+]/g, "");
}

/**
 * renderIf(value, html) — renvoie `html` uniquement si `value` est renseignée.
 * Masque donc automatiquement les champs vides ("" , null, undefined ou
 * tableau vide) au lieu de les afficher sur la page.
 */
function renderIf(value, html) {
  const isEmpty = value === undefined || value === null || value === "" ||
    (Array.isArray(value) && value.length === 0);
  return isEmpty ? "" : html;
}

/** Construit l'URL WhatsApp à partir de config.contact. */
function whatsappUrl(cfg) {
  return "https://wa.me/" + encodeURIComponent(cfg.contact.whatsappNumber) +
    "?text=" + encodeURIComponent(cfg.contact.whatsappMessage || "");
}

/**
 * applyTheme(cfg) — injecte les couleurs de config.js dans les variables CSS.
 * Complète le thème Tailwind (src/styles/tailwind.config.js), qui est figé au
 * chargement de la page.
 */
function applyTheme(cfg) {
  const palette = {
    "--clinic-primary": cfg.colors.primary,
    "--clinic-primary-deep": cfg.colors.primaryDeep,
    "--clinic-turquoise": cfg.colors.turquoise,
    "--clinic-surface": cfg.colors.surface,
    "--clinic-surface-tint": cfg.colors.surfaceTint,
    "--clinic-text-primary": cfg.colors.textPrimary,
    "--clinic-text-secondary": cfg.colors.textSecondary,
    "--clinic-whatsapp": cfg.colors.whatsapp
  };
  Object.entries(palette).forEach(([name, value]) => {
    if (value) document.documentElement.style.setProperty(name, value);
  });
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor && cfg.colors.primaryDeep) themeColor.setAttribute("content", cfg.colors.primaryDeep);
}

/**
 * selectSpecFromCard(specName) — pré-sélectionne une spécialité depuis une
 * carte (spécialité ou praticien) puis re-rend le parcours de rendez-vous.
 */
function selectSpecFromCard(specName) {
  bookingState.spec = specName;
  bookingState.step = 1;
  renderBooking(activeConfig, activeData);
  if (window.lucide) lucide.createIcons();
}

/**
 * renderPresetSelector(cfg) — remplit le sélecteur multi-établissements
 * à partir de CLINIC_PRESETS (aucun nom en dur dans le HTML).
 */
function renderPresetSelector(cfg) {
  const selector = document.getElementById("preset-selector");
  if (!selector || !globalThis.CLINIC_PRESETS) return;
  selector.innerHTML = Object.entries(globalThis.CLINIC_PRESETS).map(([id, preset]) => {
    /* Le suffixe « (Exemple) » est déduit du badge, jamais codé en dur. */
    const isExample = /EXEMPLE/i.test(preset.identity.badge || "");
    return `<option value="${esc(id)}" ${id === cfg.id ? "selected" : ""}>${esc(preset.identity.name)}${isExample ? " (Exemple)" : ""}</option>`;
  }).join("");
}

/**
 * renderFavicon(cfg) — applique le favicon, le titre et la meta description
 * de l'établissement.
 */
function renderFavicon(cfg) {
  const href = cfg.identity.favicon;
  document.title = cfg.identity.name;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", cfg.identity.slogan || "");
  if (!href) return;

  const isSvg = /\.svg($|\?)/i.test(href);
  const icon = document.getElementById("site-favicon");
  const touchIcon = document.getElementById("site-touch-icon");
  if (icon) {
    icon.href = href;
    icon.type = isSvg ? "image/svg+xml" : "image/png";
  }
  if (touchIcon) touchIcon.href = href;
}

/* Observateur du scroll reveal, recréé à chaque rendu complet. */
let revealObserver = null;

/**
 * initScrollReveal() — anime l'apparition des éléments [data-reveal] à
 * l'entrée dans le viewport. Sans IntersectionObserver (ou si l'utilisateur
 * préfère moins d'animations), le contenu reste immédiatement visible.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  if (!("IntersectionObserver" in window) || reduceMotion) {
    document.documentElement.classList.remove("js-reveal");
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal");
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -60px 0px" });

  targets.forEach((el, i) => {
    if (!el.dataset.revealDelay) {
      el.style.setProperty("--reveal-delay", `${(i % 4) * 60}ms`);
    }
    revealObserver.observe(el);
  });
}

/**
 * applySectionOrder(cfg) — réordonne les slots du <main> selon
 * cfg.sections.order. Sans ordre configuré, l'ordre de index.html est conservé.
 */
function applySectionOrder(cfg) {
  const main = document.getElementById("main-content");
  const order = cfg.sections && cfg.sections.order;
  if (!main || !Array.isArray(order) || !order.length || typeof main.appendChild !== "function") return;
  /* Correspondance entre les clés de config.sections et les ids des slots. */
  const slotByKey = {
    hero: "slot-hero",
    specialties: "slot-specialties",
    whyUs: "slot-why-us",
    team: "slot-team",
    booking: "slot-booking",
    emergencyBanner: "slot-emergency",
    practicalInfo: "slot-practical",
    contact: "slot-contact"
  };
  order.forEach(key => {
    const slot = document.getElementById(slotByKey[key] || `slot-${key}`);
    if (slot && slot.parentNode === main) main.appendChild(slot);
  });
}

/**
 * renderAll(cfg, data) — orchestrateur : appelle chaque composant dans l'ordre.
 * Les composants sont définis dans src/js/components/ et chargés avant
 * l'appel (init.js).
 */
function renderAll(cfg, data) {
  applyTheme(cfg);
  applySectionOrder(cfg);

  /* Bandeau d'annonce : respecte l'interrupteur showProposalBanner.
     Le bandeau peut être commenté dans le HTML : on vérifie sa présence. */
  const banner = document.getElementById("proposal-banner");
  if (banner) {
    banner.hidden = !cfg.announcements.showProposalBanner;
    const bannerText = document.getElementById("proposal-banner-text");
    if (bannerText) bannerText.textContent = cfg.announcements.proposalBannerText;
  }
  renderPresetSelector(cfg);
  renderFavicon(cfg);

  renderHeader(cfg, data);
  renderHero(cfg);
  renderSpecialties(cfg, data);
  renderWhyUs(cfg, data);
  renderTeam(cfg, data);
  renderBooking(cfg, data);
  renderEmergencyBanner(cfg, data);
  renderPracticalInfo(cfg, data);
  renderContact(cfg, data);
  renderFooter(cfg, data);
  renderWhatsappFab(cfg);
  if (window.lucide) lucide.createIcons();
  initScrollReveal();
}

/** Change d'établissement sans recharger la page (démo de réutilisabilité). */
function switchProspect(presetId) {
  activeConfig = globalThis.CLINIC_PRESETS[presetId] || globalThis.CLINIC_CONFIG;
  renderAll(activeConfig, activeData);
}
