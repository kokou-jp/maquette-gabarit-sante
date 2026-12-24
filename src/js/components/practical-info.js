/**
 * practical-info.js
 * ------------------------------------------------------------------
 * renderPracticalInfo(cfg, data) — Adresse, téléphones, horaires et carte.
 * Condition : cfg.sections.practicalInfo doit valoir true.
 * La carte utilise cfg.contact.mapsEmbedUrl (aucune URL en dur).
 */
function renderPracticalInfo(cfg, data) {
  if (!cfg.sections.practicalInfo) { document.getElementById("slot-practical").innerHTML = ""; return; }

  /* Carte Google Maps intégrée si une URL d'embed est configurée. */
  const mapHtml = cfg.contact.mapsEmbedUrl
    ? `<iframe src="${esc(cfg.contact.mapsEmbedUrl)}" title="Localisation ${esc(cfg.identity.name)}" class="w-full h-56 sm:h-72 border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`
    : `<div class="w-full h-56 sm:h-72 flex items-center justify-center text-on-surface-variant font-body text-body-sm">Carte non configurée (contact.mapsEmbedUrl)</div>`;

  /* WhatsApp : le bouton n'est rendu que si contact.whatsappNumber est renseigné. */
  const whatsappButton = whatsappButtonHtml(cfg);

  document.getElementById("slot-practical").innerHTML = `
    <section id="sec-pratique" data-reveal class="bg-surface py-section-sm md:py-section-lg border-b border-outline-variant">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-6 flex flex-col gap-5">
          <div>
            <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(data.practicalInfo.title)}</h2>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant mt-1">${esc(data.practicalInfo.subtitle)}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${renderIf(cfg.contact.address, `<div class="bg-surface-tint border border-outline-variant rounded-2xl p-5 shadow-soft">
              <p class="font-label text-label-md text-primary-deep mb-1">Adresse</p>
              <p class="font-body text-body-sm text-on-surface-variant">${esc(cfg.contact.address)}</p>
            </div>`)}
            ${renderIf(cfg.contact.phones, `<div class="bg-surface-tint border border-outline-variant rounded-2xl p-5 shadow-soft">
              <p class="font-label text-label-md text-primary-deep mb-1">Téléphones</p>
              <p class="font-body text-body-sm text-on-surface-variant tabular-nums">${cfg.contact.phones.map(esc).join("<br>")}</p>
            </div>`)}
            <div class="bg-surface-tint border border-outline-variant rounded-2xl p-5 shadow-soft">
              <p class="font-label text-label-md text-primary-deep mb-1">Consultations</p>
              <p class="font-body text-body-sm text-on-surface-variant tabular-nums">${esc(cfg.hours.weekdays)}<br>${esc(cfg.hours.saturday)}</p>
            </div>
            <div class="bg-surface-tint border border-outline-variant rounded-2xl p-5 shadow-soft">
              <p class="font-label text-label-md text-primary-deep mb-1">Gardes</p>
              <p class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hours.guard)}</p>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row gap-3">
            ${renderIf(cfg.contact.phones && cfg.contact.phones[0], `<a href="${esc(phoneHref(cfg.contact.phones[0]))}" class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-full font-label text-label-md hover:bg-primary-deep transition-colors">
              <i data-lucide="phone" class="w-4 h-4" aria-hidden="true"></i>
              <span>Appeler la clinique</span>
            </a>`)}
            ${whatsappButton}
          </div>
        </div>
        <div class="lg:col-span-6 flex flex-col gap-4">
          <div class="rounded-3xl overflow-hidden border border-outline-variant shadow-card bg-surface-tint">
            ${mapHtml}
          </div>
          <div class="flex justify-stretch sm:justify-end">
            <a href="${esc(cfg.contact.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 bg-surface text-primary border border-outline px-5 py-2.5 rounded-full font-label text-label-md hover:bg-primary-container transition-colors w-full sm:w-auto">
              <i data-lucide="navigation" class="w-4 h-4" aria-hidden="true"></i>
              <span>Voir l'itinéraire sur Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>`;
}

/**
 * Bouton WhatsApp réutilisable : renvoie une chaîne vide si aucun numéro
 * n'est configuré (contact.whatsappNumber vide).
 * `label` et `className` permettent d'adapter le rendu à chaque section.
 */
function whatsappButtonHtml(cfg, { label = "Contacter sur WhatsApp", className = "inline-flex items-center justify-center gap-2 bg-surface text-primary-deep border border-outline px-5 py-2.5 rounded-full font-label text-label-md hover:bg-primary-container transition-colors" } = {}) {
  if (!cfg.contact.whatsappNumber) return "";
  return `
    <a href="${esc(whatsappUrl(cfg))}" target="_blank" rel="noopener noreferrer" class="${className}">
      <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i>
      <span>${esc(label)}</span>
    </a>`;
}
