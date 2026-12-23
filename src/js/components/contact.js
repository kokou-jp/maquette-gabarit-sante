/**
 * contact.js
 * ------------------------------------------------------------------
 * renderContact(cfg, data) — Coordonnées, actions rapides et formulaire.
 * Condition : cfg.sections.contact doit valoir true.
 * Le formulaire est volontairement non fonctionnel (maquette).
 */
function renderContact(cfg, data) {
  if (!cfg.sections.contact) { document.getElementById("slot-contact").innerHTML = ""; return; }

  const phone = cfg.contact.phones[0];

  document.getElementById("slot-contact").innerHTML = `
    <section id="sec-contact" data-reveal class="bg-surface-tint py-section-sm md:py-section-lg">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 flex flex-col gap-4">
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(data.contactSection.title)}</h2>
          <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant">${esc(data.contactSection.description)}</p>

          <div class="bg-surface border border-outline-variant rounded-3xl p-6 shadow-soft flex flex-col gap-3">
            <p class="font-body text-body-sm text-on-surface flex items-start gap-2">
              <i data-lucide="map-pin" class="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <span><strong>Adresse :</strong> ${esc(cfg.contact.address)}</span>
            </p>
            ${renderIf(phone, `<p class="font-body text-body-sm text-on-surface flex items-start gap-2 tabular-nums">
              <i data-lucide="phone" class="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <span><strong>Tél :</strong> ${esc(phone)}</span>
            </p>`)}
            ${renderIf(cfg.contact.email, `<p class="font-body text-body-sm text-on-surface flex items-start gap-2">
              <i data-lucide="mail" class="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true"></i>
              <span><strong>Email :</strong> <a class="underline decoration-outline hover:text-primary" href="mailto:${esc(cfg.contact.email)}">${esc(cfg.contact.email)}</a></span>
            </p>`)}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${renderIf(phone, `<a href="${esc(phoneHref(phone))}" class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2.5 rounded-full font-label text-label-md hover:bg-primary-deep">
              <i data-lucide="phone-call" class="w-4 h-4" aria-hidden="true"></i>
              <span>Appeler</span>
            </a>`)}
            ${whatsappButtonHtml(cfg, { label: "WhatsApp", className: "inline-flex items-center justify-center gap-2 bg-surface text-primary-deep border border-outline px-4 py-2.5 rounded-full font-label text-label-md hover:bg-primary-container" })}
          </div>
        </div>

        <div class="lg:col-span-7 bg-surface border border-outline-variant rounded-3xl p-5 sm:p-8 shadow-card">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span class="font-title text-title-md text-primary-deep">Envoyer un message</span>
            <span class="font-label text-label-sm text-on-surface-variant">${esc(data.contactSection.demoNotice)}</span>
          </div>
          <form onsubmit="return false;" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-surface-variant">Nom</span>
              <input type="text" autocomplete="name" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-surface-variant">Téléphone</span>
              <input type="tel" autocomplete="tel" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-surface-variant">Email</span>
              <input type="email" autocomplete="email" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-surface-variant">Sujet</span>
              <input type="text" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
            </label>
            <label class="flex flex-col gap-1 sm:col-span-2">
              <span class="font-label text-label-sm text-on-surface-variant">Message</span>
              <textarea rows="4" class="rounded-xl border border-outline px-4 py-2.5 text-body-md"></textarea>
            </label>
            <div class="sm:col-span-2 flex justify-end">
              <button type="submit" class="w-full sm:w-auto bg-primary text-on-primary px-4 sm:px-6 py-3 rounded-full shadow-soft font-label text-label-lg hover:bg-primary-deep transition-colors">Envoyer mon message</button>
            </div>
          </form>
        </div>
      </div>
    </section>`;
}
