/**
 * whatsapp-fab.js
 * ------------------------------------------------------------------
 * renderWhatsappFab(cfg) — Bouton flottant de contact.
 * Condition : cfg.sections.whatsappFab.
 * - whatsappNumber renseigné : bouton WhatsApp (prioritaire).
 * - sinon, phones renseigné : bouton d'appel téléphonique.
 * - sinon : rien.
 */
function renderWhatsappFab(cfg) {
  const slot = document.getElementById("slot-whatsapp");
  const fabClass = "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 rounded-full shadow-card hover:scale-105 transition-transform duration-state-change flex items-center justify-center";

  if (!cfg.sections.whatsappFab) {
    slot.innerHTML = "";
    return;
  }

  /* Numéro WhatsApp configuré : on garde le bouton WhatsApp. */
  if (cfg.contact.whatsappNumber) {
    slot.innerHTML = `
      <a href="${esc(whatsappUrl(cfg))}" target="_blank" rel="noopener noreferrer" aria-label="Contacter ${esc(cfg.identity.name)} sur WhatsApp" class="contact-fab ${fabClass} bg-whatsapp text-on-primary">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="#FFFFFF" aria-hidden="true">
          <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.564-1.722a12.74 12.74 0 0 0 6.338 1.682h.006c7.056 0 12.796-5.742 12.796-12.8 0-3.418-1.332-6.632-3.75-9.048A12.716 12.716 0 0 0 16.002 3.2zm0 23.38h-.005a10.62 10.62 0 0 1-5.41-1.48l-.388-.23-3.896 1.022 1.04-3.798-.252-.402a10.58 10.58 0 0 1-1.625-5.652c0-5.854 4.764-10.618 10.622-10.618 2.836 0 5.502 1.106 7.506 3.112a10.55 10.55 0 0 1 3.106 7.508c0 5.856-4.764 10.618-10.618 10.618zm5.824-7.954c-.32-.16-1.888-.932-2.18-1.038-.292-.106-.504-.16-.716.16-.212.32-.822 1.038-1.008 1.252-.186.212-.372.24-.692.08-.32-.16-1.348-.498-2.568-1.586-.95-.846-1.59-1.892-1.776-2.212-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.212.054-.398-.026-.558-.08-.16-.716-1.728-.982-2.366-.258-.622-.52-.538-.716-.548-.186-.01-.398-.012-.61-.012s-.558.08-.85.398c-.292.32-1.114 1.088-1.114 2.654s1.14 3.078 1.3 3.29c.16.212 2.244 3.428 5.438 4.808.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.888-.772 2.154-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372z"/>
        </svg>
      </a>`;
    return;
  }

  /* Pas de WhatsApp mais un téléphone : bouton d'appel à la place. */
  const phone = (cfg.contact.phones || [])[0];
  if (phone) {
    slot.innerHTML = `
      <a href="${esc(phoneHref(phone))}" aria-label="Appeler ${esc(cfg.identity.name)}" class="contact-fab ${fabClass} bg-primary text-on-primary">
        <i data-lucide="phone" class="w-6 h-6" aria-hidden="true"></i>
      </a>`;
    return;
  }

  slot.innerHTML = "";
}
