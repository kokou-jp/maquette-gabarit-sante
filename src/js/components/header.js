/**
 * header.js
 * ------------------------------------------------------------------
 * renderHeader(cfg, data) — En-tête + navigation.
 * Les liens viennent de data.navigation, l'identité de config.identity.
 */
function renderHeader(cfg, data) {
  const navHtml = data.navigation.map(item =>
    `<a href="#sec-${esc(item.id)}" class="shrink-0 font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change">${esc(item.label)}</a>`
  ).join("");

  /* Logo : image importée si configurée, sinon croix SVG générique. */
  const logo = cfg.identity.logo || {};
  const logoSvg = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="10" y="3" width="4" height="18" rx="1.5" fill="${esc(cfg.identity.logoPrimary)}"/>
      <rect x="3" y="10" width="18" height="4" rx="1.5" fill="${esc(cfg.identity.logoPrimary)}"/>
      <circle cx="18.5" cy="5.5" r="2.5" fill="${esc(cfg.identity.logoAccent)}"/>
    </svg>`;
  const logoHtml = logo.image
    ? `<img src="${esc(logo.image)}" alt="${esc(logo.alt || cfg.identity.name)}" class="h-16 w-auto max-w-[140px] sm:max-w-[200px] object-contain" onerror="this.onerror=null;this.src='assets/images/brand/logo-default.svg'">`
    : logoSvg;
  const logoWrapperClass = logo.image
    ? "flex items-center justify-center shrink-0"
    : "w-11 h-11 rounded-xl bg-primary-container flex items-center justify-center shrink-0";
  const identityTextClass = logo.showText === false ? "hidden" : "flex flex-col min-w-0";

  document.getElementById("slot-header").innerHTML = `
    <header class="fixed top-0 inset-x-0 z-40 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/70">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
          <a href="#sec-accueil" class="flex items-center gap-3 min-w-0 shrink">
            <div class="${logoWrapperClass}">
              ${logoHtml}
            </div>
            <div class="${identityTextClass}">
              <!--  <span data-design-text-token="title-md" class="font-title text-title-md text-primary-deep leading-tight truncate">${esc(cfg.identity.name)}</span> -->
              ${renderIf(cfg.identity.since, `<span data-design-text-token="label-sm" class="font-label text-label-sm text-on-surface-variant truncate">${esc(cfg.identity.since)}</span>`)}
            </div>
          </a>
          <nav aria-label="Navigation principale" class="hidden lg:flex items-center gap-7">${navHtml}</nav>
          <a href="#sec-rendez-vous" aria-label="${esc(cfg.hero.ctaPrimary)}" class="inline-flex items-center gap-2 bg-primary text-on-primary px-4 sm:px-5 py-2.5 rounded-full shadow-soft hover:bg-primary-deep hover:shadow-card transition-all duration-state-change shrink-0">
            <i data-lucide="calendar-check" class="w-4 h-4" aria-hidden="true"></i>
            <span data-design-text-token="label-lg" class="hidden sm:inline font-label text-label-lg">${esc(cfg.hero.ctaPrimary)}</span>
          </a>
        </div>
        <!-- Navigation mobile : bandeau horizontal défilable (aucun menu caché). -->
        <nav aria-label="Navigation mobile" class="lg:hidden flex items-center gap-5 h-12 overflow-x-auto whitespace-nowrap border-t border-outline-variant/70">${navHtml}</nav>
      </div>
    </header>`;
}
