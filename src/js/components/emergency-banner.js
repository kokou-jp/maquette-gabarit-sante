/**
 * emergency-banner.js
 * ------------------------------------------------------------------
 * renderEmergencyBanner(cfg, data) — Bandeau d'urgence.
 * Condition : cfg.sections.emergencyBanner doit valoir true.
 * Le numéro vient de config.contact.emergencyPhone.
 */
function renderEmergencyBanner(cfg, data) {
  if (!cfg.sections.emergencyBanner) { document.getElementById("slot-emergency").innerHTML = ""; return; }

  document.getElementById("slot-emergency").innerHTML = `
    <section id="sec-urgences" data-reveal class="bg-gradient-to-br from-primary-deep via-primary-deep to-primary/80 text-on-primary-deep py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
        <div>
          <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-on-primary-deep">${esc(data.emergencyBanner.title)}</h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-primary-container mt-1">${esc(data.emergencyBanner.description)}</p>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div class="text-left sm:text-right">
            <span class="font-label text-label-sm text-secondary-container block">Ligne directe</span>
            <span class="font-headline text-headline-md text-on-primary-deep tabular-nums">${esc(cfg.contact.emergencyPhone)}</span>
          </div>
          <a href="${esc(phoneHref(cfg.contact.emergencyPhone))}" class="inline-flex items-center justify-center gap-2 bg-turquoise text-on-secondary px-4 sm:px-6 py-3.5 rounded-full shadow-soft font-label text-label-lg w-full sm:w-auto hover:brightness-105 transition">
            <i data-lucide="phone" class="w-4 h-4" aria-hidden="true"></i>
            <span>${esc(data.emergencyBanner.cta)}</span>
          </a>
        </div>
      </div>
    </section>`;
}
