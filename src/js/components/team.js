/**
 * team.js
 * ------------------------------------------------------------------
 * renderTeam(cfg, data) — Fiches praticiens.
 * Condition : cfg.sections.team doit valoir true.
 * Le badge « EXEMPLE » s'affiche si m.isExample est vrai.
 */
function renderTeam(cfg, data) {
  if (!cfg.sections.team) { document.getElementById("slot-team").innerHTML = ""; return; }

  const team = data.team || {};
  const members = (team.members || []).map(m => `
    <article class="group bg-surface border border-outline-variant rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-shadow flex flex-col h-full">
      <div class="relative overflow-hidden">
        <img src="${esc(m.image)}" alt="${esc(m.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/placeholders/doctor-1.svg'" class="w-full h-52 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-[1.03]">
        ${m.isExample ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface/95 backdrop-blur-sm text-primary-deep border border-outline font-label text-label-sm">EXEMPLE</span>` : ""}
      </div>
      <div class="p-5 flex flex-col justify-between flex-1 gap-4">
        <div>
          <h3 data-design-text-token="title-md" class="font-title text-title-md text-primary-deep">${esc(m.name)}</h3>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-primary mt-0.5">${esc(m.role)}</p>
          <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant mt-1">${esc(m.availability)}</p>
        </div>
        <a href="#sec-rendez-vous" data-spec="${esc(m.specialty)}" onclick="selectSpecFromCard(this.dataset.spec)" class="w-full text-center bg-primary-container text-on-primary-container py-2.5 rounded-full font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors">${esc(cfg.hero.ctaPrimary)}</a>
      </div>
    </article>`).join("");

  document.getElementById("slot-team").innerHTML = `
    <section id="sec-equipe" data-reveal class="bg-surface py-section-sm md:py-section-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 lg:gap-10">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="max-w-2xl flex flex-col gap-2">
            <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(team.title)}</h2>
            <p data-design-text-token="body-lg" class="font-body text-body-lg text-on-surface-variant">${esc(team.description)}</p>
          </div>
          <span class="px-3 py-1.5 rounded-full bg-surface-tint border border-outline font-label text-label-sm text-on-surface-variant">${esc(team.demoNotice)}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">${members}</div>
      </div>
    </section>`;
}
