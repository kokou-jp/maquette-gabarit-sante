/**
 * why-us.js
 * ------------------------------------------------------------------
 * renderWhyUs(cfg, data) — Section « La clinique / Pourquoi nous choisir ».
 * Condition : cfg.sections.whyUs doit valoir true.
 */
function renderWhyUs(cfg, data) {
  if (!cfg.sections.whyUs) { document.getElementById("slot-why-us").innerHTML = ""; return; }

  const why = data.whyUs || {};
  /* Côté du visuel piloté par config.design.mediaSide (left par défaut). */
  const imageLast = cfg.design && cfg.design.mediaSide === "right";
  const args = (why.arguments || []).map(a => `
    <div class="bg-surface border border-outline-variant rounded-2xl p-5 shadow-soft hover:shadow-card transition-shadow flex items-start gap-4">
      <div class="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
        <i data-lucide="${esc(a.icon)}" class="w-5 h-5" aria-hidden="true"></i>
      </div>
      <div>
        <h3 data-design-text-token="title-md" class="font-title text-title-md text-primary-deep">${esc(a.title)}</h3>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant mt-1">${esc(a.desc)}</p>
      </div>
    </div>`).join("");

  document.getElementById("slot-why-us").innerHTML = `
    <section id="sec-clinique" data-reveal class="bg-surface-tint py-section-sm md:py-section-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 rounded-3xl overflow-hidden shadow-card border border-outline-variant bg-surface ${imageLast ? "lg:order-2" : ""}">
          <img src="${esc(why.image)}" alt="${esc(cfg.identity.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/placeholders/clinic-environment.svg'" class="w-full h-[260px] sm:h-[340px] lg:h-[440px] object-cover">
        </div>
        <div class="lg:col-span-6 flex flex-col gap-6 ${imageLast ? "lg:order-1" : ""}">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(why.title)}</h2>
          <div class="grid grid-cols-1 gap-4">${args}</div>
        </div>
      </div>
    </section>`;
}
