/**
 * specialties.js
 * ------------------------------------------------------------------
 * renderSpecialties(cfg, data) — Cartes des pôles médicaux.
 * Condition : cfg.sections.specialties doit valoir true.
 */
function renderSpecialties(cfg, data) {
  if (!cfg.sections.specialties) { document.getElementById("slot-specialties").innerHTML = ""; return; }

  /* Deux présentations pilotées par config.design.specialtyLayout :
     « grid » (cartes verticales) ou « list » (pôles en lignes éditoriales). */
  const listLayout = cfg.design && cfg.design.specialtyLayout === "list";
  const cardsClass = listLayout
    ? "grid grid-cols-1 gap-5 items-stretch"
    : "grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch";
  const cardClass = listLayout
    ? "bg-surface border border-outline-variant rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-shadow flex flex-col sm:flex-row items-stretch"
    : "bg-surface border border-outline-variant rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-shadow flex flex-col h-full";
  const imageClass = s => listLayout
    ? "w-full sm:w-56 lg:w-64 h-44 sm:h-auto object-cover shrink-0"
    : `w-full h-44 sm:h-52 object-cover ${s.imagePosition === "top" ? "object-top" : s.imagePosition === "bottom" ? "object-bottom" : "object-center"}`;

  const cards = (data.specialties || []).map(s => `
    <article class="${cardClass}">
      <img src="${esc(s.image)}" alt="${esc(s.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/placeholders/clinic-environment.svg'" class="${imageClass(s)}">
      <div class="p-6 flex flex-col justify-between flex-1 gap-4">
        <div class="flex flex-col gap-2">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
              <i data-lucide="${esc(s.icon)}" class="w-5 h-5" aria-hidden="true"></i>
            </div>
            <h3 data-design-text-token="headline-sm" class="font-headline text-headline-sm text-primary-deep">${esc(s.name)}</h3>
          </div>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant">${esc(s.shortDesc)}</p>
        </div>
        <footer class="pt-4 border-t border-outline-variant flex items-center justify-between">
          <a href="#sec-rendez-vous" data-spec="${esc(s.name)}" onclick="selectSpecFromCard(this.dataset.spec)" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-full font-label text-label-md hover:bg-primary-deep transition-colors">${esc(cfg.hero.ctaPrimary)}</a>
        </footer>
      </div>
    </article>`).join("");

  const services = (data.services || []).map(s => `
    <li class="inline-flex items-center gap-2 bg-surface border border-outline rounded-full px-3.5 py-1.5 font-label text-label-sm text-on-surface">
      <i data-lucide="${esc(s.icon)}" class="w-4 h-4 text-primary" aria-hidden="true"></i>
      ${esc(s.label)}
    </li>`).join("");

  const servicesHtml = (services && (!cfg.sections || cfg.sections.services !== false)) ? `
    <div class="bg-surface-tint border border-outline-variant rounded-3xl p-6 flex flex-col gap-4">
      <div class="max-w-2xl">
        <h3 data-design-text-token="headline-sm" class="font-headline text-headline-sm text-primary-deep">${esc(data.servicesSection.title)}</h3>
        <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant mt-1">${esc(data.servicesSection.description)}</p>
      </div>
      <ul class="flex flex-wrap gap-2">${services}</ul>
    </div>` : "";

  document.getElementById("slot-specialties").innerHTML = `
    <section id="sec-specialites" data-reveal class="bg-surface py-section-sm md:py-section-lg border-t border-outline-variant">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 lg:gap-10">
        <div class="max-w-2xl flex flex-col gap-3">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(data.specialtiesSection.title)}</h2>
          <p data-design-text-token="body-lg" class="font-body text-body-lg text-on-surface-variant">${esc(data.specialtiesSection.description)}</p>
        </div>
        <div class="${cardsClass}">${cards}</div>
        ${servicesHtml}
      </div>
    </section>`;
}
