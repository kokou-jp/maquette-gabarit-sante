/**
 * booking.js
 * ------------------------------------------------------------------
 * renderBooking(cfg, data) — Parcours de prise de rendez-vous en 3 étapes.
 * Condition : cfg.sections.booking doit valoir true.
 *
 * 1. Spécialité  ->  2. Date & créneau  ->  3. Coordonnées  ->  Confirmation
 * Simulation uniquement : aucune donnée n'est envoyée ni enregistrée.
 */
function renderBooking(cfg, data) {
  if (!cfg.sections.booking) { document.getElementById("slot-booking").innerHTML = ""; return; }

  const b = data.booking;
  const labels = b.stepLabels || ["Spécialité", "Date & créneau", "Coordonnées"];
  const dates = b.dates || [];
  const slots = b.slots || [];

  /* Valeurs par défaut au premier affichage. */
  if (!bookingState.spec) bookingState.spec = (data.specialties || [])[0]?.name || "";
  if (!bookingState.date) bookingState.date = dates[1] || dates[0] || "";
  if (!bookingState.slot) bookingState.slot = slots[0] || "";
  if (typeof bookingState.error !== "string") bookingState.error = "";

  /* Indicateur d'étapes. */
  const stepper = labels.map((label, i) => {
    const n = i + 1;
    const active = bookingState.step === n;
    const done = bookingState.step > n;
    const circleClass = active
      ? "bg-primary text-on-primary"
      : done
        ? "bg-secondary-container text-on-secondary-container"
        : "bg-surface-tint border border-outline text-on-surface-variant";
    const textClass = active ? "text-primary-deep" : done ? "text-on-surface" : "text-on-surface-variant";
    return `
      <li class="flex items-center gap-2">
        <span class="w-9 h-9 rounded-full flex items-center justify-center font-label text-label-md shrink-0 ${circleClass}">
          ${done ? `<i data-lucide="check" class="w-4 h-4" aria-hidden="true"></i>` : n}
        </span>
        <span class="font-label text-label-md ${textClass} ${active ? "" : "hidden sm:inline"}">${esc(label)}</span>
        ${n < labels.length ? `<span class="w-6 sm:w-10 h-px bg-outline mx-1 sm:mx-2" aria-hidden="true"></span>` : ""}
      </li>`;
  }).join("");

  /* Étape 1 : spécialité. */
  const specBtns = (data.specialties || []).map(s => {
    const active = bookingState.spec === s.name;
    return `<button type="button" data-spec="${esc(s.name)}" onclick="bookingState.spec=this.dataset.spec; bookingState.error=''; renderBooking(activeConfig, activeData); if(window.lucide) lucide.createIcons();" class="text-left p-4 rounded-2xl border ${active ? "bg-primary-container border-2 border-primary text-primary-deep" : "bg-surface border-outline text-on-surface hover:border-primary/40"} font-label text-label-lg transition-colors">${esc(s.name)}</button>`;
  }).join("");

  /* Étape 2 : date et créneau. */
  const dateBtns = dates.map(d => {
    const active = bookingState.date === d;
    return `<button type="button" data-value="${esc(d)}" onclick="bookingState.date=this.dataset.value; bookingState.error=''; renderBooking(activeConfig, activeData); if(window.lucide) lucide.createIcons();" class="px-4 py-2 rounded-full border font-label text-label-sm transition-colors ${active ? "bg-primary text-on-primary border-primary" : "bg-surface text-on-surface border-outline hover:border-primary/40"}">${esc(d)}</button>`;
  }).join("");

  const slotBtns = slots.map(t => {
    const active = bookingState.slot === t;
    return `<button type="button" data-value="${esc(t)}" onclick="bookingState.slot=this.dataset.value; bookingState.error=''; renderBooking(activeConfig, activeData); if(window.lucide) lucide.createIcons();" class="py-2 rounded-full border font-label text-label-md tabular-nums transition-colors ${active ? "bg-primary text-on-primary border-primary" : "bg-surface text-on-surface border-outline hover:border-primary/40"}">${esc(t)}</button>`;
  }).join("");

  /* Étape 3 : récapitulatif et coordonnées (simulation). */
  const recap = `
    <dl class="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-surface-tint border border-outline-variant rounded-2xl p-4">
      <div><dt class="font-label text-label-sm text-on-surface-variant">Spécialité</dt><dd class="font-title text-title-md text-primary-deep">${esc(bookingState.spec)}</dd></div>
      <div><dt class="font-label text-label-sm text-on-surface-variant">Date</dt><dd class="font-title text-title-md text-primary-deep">${esc(bookingState.date)}</dd></div>
      <div><dt class="font-label text-label-sm text-on-surface-variant">Créneau</dt><dd class="font-title text-title-md text-primary-deep">${esc(bookingState.slot)}</dd></div>
    </dl>`;

  const stepContent = {
    1: `
      <div class="flex flex-col gap-4">
        <p class="font-label text-label-md text-primary-deep">1. Choisissez une spécialité</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${specBtns}</div>
      </div>`,
    2: `
      <div class="flex flex-col gap-5">
        <div>
          <p class="font-label text-label-md text-primary-deep mb-2">2. Choisissez une date (EXEMPLE)</p>
          <div class="flex flex-wrap gap-2">${dateBtns}</div>
        </div>
        <div>
          <p class="font-label text-label-md text-primary-deep mb-2">Créneau horaire (EXEMPLE)</p>
          <div class="grid grid-cols-3 md:grid-cols-6 gap-2">${slotBtns}</div>
        </div>
      </div>`,
    3: `
      <div class="flex flex-col gap-4">
        <p class="font-label text-label-md text-primary-deep">3. Vos coordonnées (simulation)</p>
        ${recap}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-surface-variant">Nom &amp; Prénom *</span>
            <input type="text" value="${esc(bookingState.name)}" oninput="bookingState.name=this.value" autocomplete="name" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
          </label>
          <label class="flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-surface-variant">Téléphone *</span>
            <input type="tel" value="${esc(bookingState.phone)}" oninput="bookingState.phone=this.value" autocomplete="tel" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
          </label>
          <label class="flex flex-col gap-1 sm:col-span-2">
            <span class="font-label text-label-sm text-on-surface-variant">E-mail (facultatif)</span>
            <input type="email" value="${esc(bookingState.email)}" oninput="bookingState.email=this.value" autocomplete="email" class="rounded-xl border border-outline px-4 py-2.5 text-body-md">
          </label>
        </div>
      </div>`,
    4: `
      <div class="text-center flex flex-col items-center gap-4 py-4">
        <div class="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
          <i data-lucide="circle-check" class="w-7 h-7 text-turquoise" aria-hidden="true"></i>
        </div>
        <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-primary-deep">${esc(b.confirmationTitle)}</h3>
        <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant">${esc(cfg.identity.name)} · ${esc(bookingState.spec)} · ${esc(bookingState.date)} à ${esc(bookingState.slot)} (EXEMPLE)</p>
        <p class="font-body text-body-sm text-on-surface-variant">${esc(b.confirmationNotice)}</p>
        <button type="button" onclick="bookingReset()" class="inline-flex items-center justify-center min-h-[44px] bg-primary text-on-primary px-6 py-2.5 rounded-full font-label text-label-md hover:bg-primary-deep transition-colors">${esc(b.restartLabel)}</button>
      </div>`
  }[bookingState.step];

  /* Navigation entre étapes (masquée sur l'écran de confirmation). */
  const navHtml = bookingState.step === 4 ? "" : `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-outline-variant">
      <span class="font-body text-body-sm text-on-surface-variant">${esc(b.demoNotice)}</span>
      <div class="flex flex-col-reverse sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
        ${bookingState.step > 1 ? `<button type="button" onclick="bookingGo(${bookingState.step - 1})" class="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] bg-surface text-primary border border-outline px-5 py-3 rounded-full font-label text-label-md hover:bg-primary-container transition-colors">Précédent</button>` : ""}
        <button type="button" onclick="bookingNext()" class="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] whitespace-nowrap bg-primary text-on-primary px-5 sm:px-6 py-3 rounded-full font-label text-label-lg hover:bg-primary-deep transition-colors">
          ${bookingState.step === 3 ? "Confirmer ma demande" : "Continuer"}
        </button>
      </div>
    </div>`;

  document.getElementById("slot-booking").innerHTML = `
    <section id="sec-rendez-vous" class="bg-surface-tint py-section-sm md:py-section-lg border-t border-outline-variant">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div class="text-center max-w-2xl mx-auto flex flex-col gap-2">
          <span class="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm w-fit mx-auto">${esc(b.badge)}</span>
          <h2 data-design-text-token="headline-lg" class="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-deep">${esc(b.title)}</h2>
          <p data-design-text-token="body-lg" class="font-body text-body-lg text-on-surface-variant">${esc(b.description)}</p>
        </div>
        <div class="bg-surface border border-outline-variant rounded-3xl shadow-card p-5 sm:p-8 flex flex-col gap-5">
          <ol class="flex items-center justify-start sm:justify-center gap-0 flex-wrap" aria-label="Étapes du rendez-vous">${stepper}</ol>
          ${bookingState.error ? `<p role="alert" class="bg-error-container text-on-error-container rounded-md px-4 py-3 font-body text-body-sm">${esc(bookingState.error)}</p>` : ""}
          ${stepContent}
          ${navHtml}
        </div>
      </div>
    </section>`;
  if (window.lucide) lucide.createIcons();
}

/** bookingGo(step) — revient à une étape précédente. */
function bookingGo(step) {
  bookingState.step = Math.min(4, Math.max(1, step));
  bookingState.error = "";
  renderBooking(activeConfig, activeData);
  if (window.lucide) lucide.createIcons();
}

/** bookingNext() — valide l'étape courante puis avance. */
function bookingNext() {
  const step = bookingState.step;
  if (step === 1 && !bookingState.spec) {
    bookingState.error = "Veuillez choisir une spécialité.";
    return renderBooking(activeConfig, activeData);
  }
  if (step === 2 && (!bookingState.date || !bookingState.slot)) {
    bookingState.error = "Veuillez choisir une date et un créneau.";
    return renderBooking(activeConfig, activeData);
  }
  if (step === 3 && (!bookingState.name.trim() || !bookingState.phone.trim())) {
    bookingState.error = "Veuillez renseigner votre nom et votre téléphone (simulation).";
    return renderBooking(activeConfig, activeData);
  }
  bookingState.error = "";
  bookingState.step = step + 1;
  renderBooking(activeConfig, activeData);
  if (window.lucide) lucide.createIcons();
}

/** bookingReset() — réinitialise la simulation. */
function bookingReset() {
  bookingState = { step: 1, spec: "", date: "", slot: "", name: "", phone: "", email: "", error: "" };
  renderBooking(activeConfig, activeData);
  if (window.lucide) lucide.createIcons();
}
