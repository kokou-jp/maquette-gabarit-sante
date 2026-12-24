/**
 * hero.js
 * ------------------------------------------------------------------
 * renderHero(cfg) — Section d'accueil avec carrousel d'images.
 * Tous les textes, les images et les cartes flottantes viennent de config.hero.
 *
 * Animations :
 *  - carrousel automatique (6 s), navigation précédent/suivant et pastilles ;
 *  - pause au survol et au focus clavier ;
 *  - désactivé si `prefers-reduced-motion: reduce`.
 */

/* État du carrousel, conservé entre deux rendus. */
let heroCarouselState = { index: 0, timer: null, userPaused: false };

/** Normalise config.hero.slides (objets {image, alt}) avec repli sur hero.image. */
function heroCarouselSlides(cfg) {
  const hero = cfg.hero || {};
  let slides = hero.slides;
  if (!Array.isArray(slides) || !slides.length) {
    const images = Array.isArray(hero.images) && hero.images.length ? hero.images : [hero.image];
    slides = images.map((image, i) => ({ image, alt: `${cfg.identity.name} — visuel ${i + 1}` }));
  }
  return slides
    .map((slide, i) => (typeof slide === "string" ? { image: slide, alt: `${cfg.identity.name} — visuel ${i + 1}` } : slide))
    .filter(slide => slide && slide.image);
}

/** Affiche une diapositive précise (index circulaire) sans re-rendre le héro. */
function heroCarouselGo(index) {
  const root = document.getElementById("hero-carousel");
  if (!root) return;
  const slides = root.querySelectorAll("[data-hero-slide]");
  const count = slides.length;
  if (!count) return;

  const next = ((index % count) + count) % count;
  heroCarouselState.index = next;

  slides.forEach((slide, i) => {
    const active = i === next;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", active ? "false" : "true");
  });

  root.querySelectorAll("[data-hero-dot]").forEach((dot, i) => {
    if (i === next) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function heroCarouselNext() { heroCarouselGo(heroCarouselState.index + 1); }
function heroCarouselPrev() { heroCarouselGo(heroCarouselState.index - 1); }

/** Arrête la lecture automatique. */
function heroCarouselStop() {
  if (heroCarouselState.timer) {
    clearInterval(heroCarouselState.timer);
    heroCarouselState.timer = null;
  }
}

/** Démarre la lecture automatique si plusieurs diapositives et motion autorisé. */
function heroCarouselStart() {
  heroCarouselStop();
  if (heroCarouselState.userPaused) return;
  const root = document.getElementById("hero-carousel");
  if (!root) return;
  /* Ne pas relancer pendant que le focus clavier est dans le carrousel. */
  if (root.contains && root.contains(document.activeElement)) return;
  if (root.querySelectorAll("[data-hero-slide]").length < 2) return;
  if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof setInterval !== "function") return;
  heroCarouselState.timer = setInterval(heroCarouselNext, 6000);
}

/** Met à jour l'icône et le libellé du bouton pause/lecture. */
function heroCarouselUpdateToggle() {
  const btn = document.getElementById("hero-carousel-toggle");
  if (!btn) return;
  const paused = heroCarouselState.userPaused;
  btn.setAttribute("aria-label", paused ? "Lire le carrousel" : "Mettre le carrousel en pause");
  btn.innerHTML = `<i data-lucide="${paused ? "play" : "pause"}" class="w-4 h-4" aria-hidden="true"></i>`;
  if (window.lucide) lucide.createIcons();
}

/** Pause/lecture demandée par l'utilisateur (prioritaire sur le survol). */
function heroCarouselToggle() {
  heroCarouselState.userPaused = !heroCarouselState.userPaused;
  if (heroCarouselState.userPaused) heroCarouselStop();
  else heroCarouselStart();
  heroCarouselUpdateToggle();
}

function renderHero(cfg) {
  heroCarouselStop();

  const slides = heroCarouselSlides(cfg);
  const count = slides.length;
  heroCarouselState.index = Math.min(heroCarouselState.index || 0, Math.max(0, count - 1));
  const current = heroCarouselState.index;

  /* Variante de mise en page pilotée par config.design.hero. */
  const showcase = !!(cfg.design && cfg.design.hero === "showcase");
  const centered = !showcase && cfg.design && cfg.design.hero === "centered";
  const layoutClass = centered
    ? "max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-10 lg:gap-14 text-center"
    : "max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center";
  const textColClass = centered ? "max-w-3xl flex flex-col items-center gap-6" : "lg:col-span-6 flex flex-col gap-6";
  const mediaColClass = centered ? "relative w-full max-w-4xl" : "lg:col-span-6 relative";
  const actionsClass = centered
    ? "flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-4"
    : "flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4";
  const emergencyClass = centered
    ? "bg-surface border border-outline-variant shadow-soft rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full max-w-2xl text-left"
    : "bg-surface border border-outline-variant shadow-soft rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4";

  const slideHtml = slides.map((slide, i) => `
    <img data-hero-slide src="${esc(slide.image)}" alt="${esc(slide.alt || cfg.identity.name)}"
      onerror="this.onerror=null;this.src='assets/images/placeholders/hero-consultation.svg'"
      class="hero-slide absolute inset-0 w-full h-full object-cover ${i === current ? "is-active" : ""}"
      ${i === current ? "" : 'aria-hidden="true"'} loading="${i === 0 ? "eager" : "lazy"}">`).join("");

  const controls = count > 1 ? `
    <button type="button" onclick="heroCarouselPrev()" aria-label="Image précédente" class="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-surface/90 text-primary-deep border border-outline shadow-sm flex items-center justify-center hover:bg-surface">
      <i data-lucide="chevron-left" class="w-5 h-5" aria-hidden="true"></i>
    </button>
    <button type="button" onclick="heroCarouselNext()" aria-label="Image suivante" class="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-surface/90 text-primary-deep border border-outline shadow-sm flex items-center justify-center hover:bg-surface">
      <i data-lucide="chevron-right" class="w-5 h-5" aria-hidden="true"></i>
    </button>
    <div class="absolute ${showcase ? "top-4 right-4 sm:top-6 sm:right-6" : "top-3 right-3 sm:top-auto sm:bottom-3 sm:left-3 sm:right-auto"} z-20 flex items-center gap-2">
      <div class="flex items-center gap-1.5 rounded-full bg-surface/85 px-2.5 py-1.5 backdrop-blur-sm border border-outline-variant">
        ${slides.map((_, i) => `<button type="button" data-hero-dot="${i}" onclick="heroCarouselGo(${i})" aria-label="Afficher l'image ${i + 1} sur ${count}" ${i === current ? 'aria-current="true"' : ""} class="hero-dot"></button>`).join("")}
      </div>
      <button id="hero-carousel-toggle" type="button" onclick="heroCarouselToggle()" aria-label="Mettre le carrousel en pause" class="w-8 h-8 rounded-full bg-surface/90 text-primary-deep border border-outline-variant shadow-sm flex items-center justify-center hover:bg-surface">
        <i data-lucide="pause" class="w-4 h-4" aria-hidden="true"></i>
      </button>
    </div>` : "";

  /* Variante « showcase » : héro panoramique pleine largeur, texte blanc sur
     photo et voile bleu marine, cartes d'information en verre dépoli. */
  if (showcase) {
    document.getElementById("slot-hero").innerHTML = `
    <section id="sec-accueil" class="relative overflow-hidden bg-primary-deep text-on-primary-deep">
      <div id="hero-carousel" role="region" class="absolute inset-0 z-0" aria-roledescription="carrousel" aria-label="Visuels de l'établissement">
        ${slideHtml}
        <div class="absolute inset-0 bg-gradient-to-r from-primary-deep via-primary-deep/85 to-primary-deep/25" aria-hidden="true"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-primary-deep/80 via-transparent to-transparent" aria-hidden="true"></div>
        ${controls}
      </div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-section-sm md:py-section-lg min-h-[540px] lg:min-h-[640px] flex flex-col justify-end gap-8 pointer-events-none">
        <div class="max-w-3xl flex flex-col gap-6">
          <div>
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white border border-white/25 backdrop-blur-sm shadow-soft">
              <span class="w-2 h-2 rounded-full bg-turquoise" aria-hidden="true"></span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm">${esc(cfg.identity.badge)}</span>
            </span>
          </div>
          <h1 data-design-text-token="display-lg" class="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">${esc(cfg.hero.title)}</h1>
          <p data-design-text-token="body-lg" class="font-body text-body-lg text-white/85 max-w-prose text-pretty">${esc(cfg.hero.description)}</p>
          <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
            <a href="#sec-rendez-vous" class="pointer-events-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 sm:px-6 py-3.5 rounded-full shadow-card hover:bg-turquoise transition-all">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">${esc(cfg.hero.ctaPrimary)}</span>
              <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
            </a>
            <a href="#sec-specialites" class="pointer-events-auto inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/35 backdrop-blur-sm px-4 sm:px-6 py-3.5 rounded-full hover:bg-white/20 transition-colors">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">${esc(cfg.hero.ctaSecondary)}</span>
            </a>
          </div>
          <div class="pointer-events-auto bg-white/95 text-on-surface border border-white/40 shadow-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-sm">
            <div class="flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-lg bg-primary-deep text-on-primary-deep flex items-center justify-center shrink-0">
                <i data-lucide="ambulance" class="w-5 h-5 text-turquoise" aria-hidden="true"></i>
              </div>
              <div>
                <span data-design-text-token="title-md" class="font-title text-title-md text-primary-deep block">${esc(cfg.hero.emergencyTitle)}</span>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.emergencyDesc)}</p>
              </div>
            </div>
            <a href="${esc(phoneHref(cfg.contact.emergencyPhone))}" class="inline-flex items-center justify-center gap-2 bg-primary-deep text-on-primary-deep px-4 py-2.5 rounded-full w-full sm:w-auto shrink-0 hover:bg-primary transition-colors">
              <i data-lucide="phone-call" class="w-4 h-4 text-turquoise" aria-hidden="true"></i>
              <span data-design-text-token="label-md" class="font-label text-label-md">${esc(cfg.hero.emergencyCta)}</span>
            </a>
          </div>
        </div>
      </div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-6 flex flex-col sm:flex-row flex-wrap gap-3">
        <div class="bg-white/90 text-on-surface border border-white/50 rounded-2xl p-3 sm:p-4 shadow-soft backdrop-blur-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
            <i data-lucide="clock" class="w-5 h-5" aria-hidden="true"></i>
          </div>
          <div>
            <p data-design-text-token="label-md" class="font-label text-label-md text-primary-deep">${esc(cfg.hero.floatingCard1.title)}</p>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.floatingCard1.subtitle)}</p>
          </div>
        </div>
        <div class="bg-white/90 text-on-surface border border-white/50 rounded-2xl p-3 sm:p-4 shadow-soft backdrop-blur-sm flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <i data-lucide="heart-handshake" class="w-5 h-5" aria-hidden="true"></i>
          </div>
          <div>
            <p data-design-text-token="label-md" class="font-label text-label-md text-primary-deep">${esc(cfg.hero.floatingCard2.title)}</p>
            <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.floatingCard2.subtitle)}</p>
          </div>
        </div>
      </div>
    </section>`;

    /* Pause du carrousel au survol / focus sur l'ensemble du héro. */
    const heroSection = document.getElementById("sec-accueil");
    if (heroSection && count > 1) {
      heroSection.addEventListener("mouseenter", heroCarouselStop);
      heroSection.addEventListener("mouseleave", heroCarouselStart);
      heroSection.addEventListener("focusin", heroCarouselStop);
      heroSection.addEventListener("focusout", heroCarouselStart);
    }
    heroCarouselUpdateToggle();
    heroCarouselStart();
    return;
  }

  document.getElementById("slot-hero").innerHTML = `
    <section id="sec-accueil" class="relative overflow-hidden bg-gradient-to-b from-surface via-surface to-surface-tint py-section-sm md:py-section-lg">
      <div class="${layoutClass}">
        <div class="${textColClass}">
          <div>
            <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-container/70 text-on-primary-container border border-primary-container shadow-soft">
              <span class="w-2 h-2 rounded-full bg-turquoise" aria-hidden="true"></span>
              <span data-design-text-token="label-sm" class="font-label text-label-sm">${esc(cfg.identity.badge)}</span>
            </span>
          </div>
          <h1 data-design-text-token="display-lg" class="font-display text-display-lg-mobile md:text-display-lg text-primary-deep text-balance">${esc(cfg.hero.title)}</h1>
          <p data-design-text-token="body-lg" class="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty ${centered ? "mx-auto" : ""}">${esc(cfg.hero.description)}</p>
          <div class="${actionsClass}">
            <a href="#sec-rendez-vous" class="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-4 sm:px-6 py-3.5 rounded-full shadow-soft hover:bg-primary-deep hover:shadow-card transition-all">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">${esc(cfg.hero.ctaPrimary)}</span>
              <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
            </a>
            <a href="#sec-specialites" class="inline-flex items-center justify-center gap-2 bg-surface text-primary border border-outline px-4 sm:px-6 py-3.5 rounded-full shadow-soft hover:bg-primary-container hover:border-primary/30 transition-colors">
              <span data-design-text-token="label-lg" class="font-label text-label-lg">${esc(cfg.hero.ctaSecondary)}</span>
            </a>
          </div>
          <div class="${emergencyClass}">
            <div class="flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-lg bg-primary-deep text-on-primary-deep flex items-center justify-center shrink-0">
                <i data-lucide="ambulance" class="w-5 h-5 text-turquoise" aria-hidden="true"></i>
              </div>
              <div>
                <span data-design-text-token="title-md" class="font-title text-title-md text-primary-deep block">${esc(cfg.hero.emergencyTitle)}</span>
                <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.emergencyDesc)}</p>
              </div>
            </div>
            <a href="${esc(phoneHref(cfg.contact.emergencyPhone))}" class="inline-flex items-center justify-center gap-2 bg-primary-deep text-on-primary-deep px-4 py-2.5 rounded-full w-full sm:w-auto shrink-0 hover:bg-primary transition-colors">
              <i data-lucide="phone-call" class="w-4 h-4 text-turquoise" aria-hidden="true"></i>
              <span data-design-text-token="label-md" class="font-label text-label-md">${esc(cfg.hero.emergencyCta)}</span>
            </a>
          </div>
        </div>
        <div class="${mediaColClass}">
          <div id="hero-carousel" role="region" class="relative rounded-[32px] overflow-hidden shadow-card border border-outline-variant bg-surface-tint" aria-roledescription="carrousel" aria-label="Visuels de l'établissement">
            <div class="h-[260px] sm:h-[360px] lg:h-[460px]" aria-hidden="true"></div>
            ${slideHtml}
            ${controls}
          </div>
          <div class="absolute top-3 left-2 sm:top-6 sm:-left-4 max-w-[85%] bg-surface/95 border border-outline-variant rounded-2xl p-3 sm:p-4 shadow-card backdrop-blur-sm flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <i data-lucide="clock" class="w-5 h-5" aria-hidden="true"></i>
            </div>
            <div>
              <p data-design-text-token="label-md" class="font-label text-label-md text-primary-deep">${esc(cfg.hero.floatingCard1.title)}</p>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.floatingCard1.subtitle)}</p>
            </div>
          </div>
          <div class="absolute -bottom-4 right-2 sm:-bottom-5 sm:right-6 max-w-[85%] bg-surface/95 border border-outline-variant rounded-2xl p-3 sm:p-4 shadow-card backdrop-blur-sm flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-primary-container text-primary flex items-center justify-center shrink-0">
              <i data-lucide="heart-handshake" class="w-5 h-5" aria-hidden="true"></i>
            </div>
            <div>
              <p data-design-text-token="label-md" class="font-label text-label-md text-primary-deep">${esc(cfg.hero.floatingCard2.title)}</p>
              <p data-design-text-token="body-sm" class="font-body text-body-sm text-on-surface-variant">${esc(cfg.hero.floatingCard2.subtitle)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  /* Pause du carrousel au survol / focus, reprise à la sortie. */
  const carousel = document.getElementById("hero-carousel");
  if (carousel && count > 1) {
    carousel.addEventListener("mouseenter", heroCarouselStop);
    carousel.addEventListener("mouseleave", heroCarouselStart);
    carousel.addEventListener("focusin", heroCarouselStop);
    carousel.addEventListener("focusout", heroCarouselStart);
  }
  heroCarouselUpdateToggle();
  heroCarouselStart();
}
