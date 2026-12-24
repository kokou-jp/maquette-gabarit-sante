/**
 * footer.js
 * ------------------------------------------------------------------
 * renderFooter(cfg, data) — Pied de page complet.
 * Colonnes : identité, navigation, contact, horaires.
 * Le badge n'est affiché que si cfg.announcements.footerBadge est défini.
 */
function renderFooter(cfg, data) {
  const year = new Date().getFullYear();
  const navLinks = (data.navigation || []).map(item =>
    `<a href="#sec-${esc(item.id)}" class="font-body text-body-sm text-primary-container hover:text-turquoise transition-colors">${esc(item.label)}</a>`
  ).join("");

  const badge = cfg.announcements.footerBadge
    ? `<span class="px-2.5 py-1 rounded-full bg-turquoise font-label text-label-sm text-on-secondary">${esc(cfg.announcements.footerBadge)}</span>`
    : "";

  const website = cfg.social && cfg.social.website
    ? `<a href="${esc(cfg.social.website)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-label text-label-sm text-turquoise hover:underline"><i data-lucide="globe" class="w-4 h-4" aria-hidden="true"></i>Site officiel</a>`
    : "";

  const accreditation = cfg.identity.accreditation
    ? `<span class="font-body text-body-sm text-primary-container/80">${esc(cfg.identity.accreditation)}</span>`
    : "";

  document.getElementById("slot-footer").innerHTML = `
    <footer data-reveal class="bg-gradient-to-b from-primary-deep via-primary-deep to-primary text-on-primary-deep pt-12 sm:pt-16 pb-8 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-surface/15">
          <div class="lg:col-span-4 flex flex-col gap-3">
            <p class="font-title text-title-md text-on-primary-deep">${esc(cfg.identity.name)}</p>
            <p class="font-body text-body-sm text-primary-container max-w-sm">${esc(data.footer.description)}</p>
            ${website}
          </div>

          <nav class="lg:col-span-2 flex flex-col gap-2" aria-label="Navigation de pied de page">
            <p class="font-label text-label-md text-on-primary-deep mb-1">Navigation</p>
            ${navLinks}
          </nav>

          <div class="lg:col-span-3 flex flex-col gap-2">
            <p class="font-label text-label-md text-on-primary-deep mb-1">Contact</p>
            ${renderIf(cfg.contact.address, `<p class="font-body text-body-sm text-primary-container">${esc(cfg.contact.address)}</p>`)}
            ${renderIf(cfg.contact.phones, `<p class="font-body text-body-sm text-primary-container tabular-nums">${cfg.contact.phones.map(esc).join(" · ")}</p>`)}
            ${renderIf(cfg.contact.email, `<a href="mailto:${esc(cfg.contact.email)}" class="font-body text-body-sm text-primary-container hover:text-turquoise">${esc(cfg.contact.email)}</a>`)}
            ${renderIf(cfg.contact.whatsappNumber, `<a href="${esc(whatsappUrl(cfg))}" target="_blank" rel="noopener noreferrer" class="font-body text-body-sm text-primary-container hover:text-turquoise">WhatsApp</a>`)}
          </div>

          <div class="lg:col-span-3 flex flex-col gap-2">
            <p class="font-label text-label-md text-on-primary-deep mb-1">Horaires</p>
            <p class="font-body text-body-sm text-primary-container tabular-nums">${esc(cfg.hours.weekdays)}</p>
            <p class="font-body text-body-sm text-primary-container tabular-nums">${esc(cfg.hours.saturday)}</p>
            <p class="font-body text-body-sm text-primary-container">${esc(cfg.hours.guard)}</p>
            ${renderIf(data.footer.emergencyLabel, `<a href="${esc(phoneHref(cfg.contact.emergencyPhone))}" class="inline-flex items-center gap-2 font-label text-label-sm text-turquoise mt-1"><i data-lucide="ambulance" class="w-4 h-4" aria-hidden="true"></i>${esc(data.footer.emergencyLabel)}</a>`)}
          </div>
        </div>

        <div class="pt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span class="font-body text-body-sm text-primary-container">© ${year} ${esc(cfg.identity.name)}. Tous droits réservés.</span>
            <span class="font-body text-body-sm text-primary-container/80">${esc(data.footer.legal)}</span>
            <span class="font-body text-body-sm text-primary-container/80">${esc(data.footer.privacy)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            ${accreditation}
            ${badge}
          </div>
        </div>
      </div>
    </footer>`;
}
