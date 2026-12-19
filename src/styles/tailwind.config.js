/**
 * tailwind.config.js
 * ------------------------------------------------------------------
 * Design system du gabarit santé.
 * Ce fichier est chargé APRÈS le CDN Tailwind et APRÈS config.js : les
 * couleurs de marque sont donc lues depuis CLINIC_CONFIG.colors, ce qui
 * évite de dupliquer les couleurs de l'établissement dans les composants.
 *
 * Chargé en script classique (pas un module) pour rester compatible avec
 * l'ouverture directe du fichier index.html.
 */
(function () {
  const c = (globalThis.CLINIC_CONFIG && globalThis.CLINIC_CONFIG.colors) || {};
  const color = (value, fallback) => value || fallback;

  const primary = color(c.primary, "#1677C8");
  const primaryDeep = color(c.primaryDeep, "#123B65");
  const turquoise = color(c.turquoise, "#20BFA9");
  const surface = color(c.surface, "#FFFFFF");
  const surfaceTint = color(c.surfaceTint, "#F4F8FC");
  const textPrimary = color(c.textPrimary, "#1C2B3A");
  const textSecondary = color(c.textSecondary, "#526277");
  const whatsapp = color(c.whatsapp, "#25D366");

  globalThis.tailwind = globalThis.tailwind || {};
  globalThis.tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          /* Couleurs pilotées par config.js */
          "bleu-principal": primary,
          "bleu-profond": primaryDeep,
          "turquoise": turquoise,
          "whatsapp": whatsapp,
          "gris-bleute": surfaceTint,
          "primary": primary,
          "on-primary": "#FFFFFF",
          "primary-deep": primaryDeep,
          "on-primary-deep": "#FFFFFF",
          "primary-container": "#EAF1FF",
          "on-primary-container": "#00325A",
          "secondary": "#008676",
          "on-secondary": "#060606",
          "secondary-container": "#E6FAF6",
          "on-secondary-container": "#003730",
          "surface": surface,
          "on-surface": textPrimary,
          "surface-tint": surfaceTint,
          "on-surface-tint": textPrimary,
          "surface-container": surfaceTint,
          "surface-container-high": "#EAF1FF",
          "on-surface-variant": textSecondary,
          "outline": "#DCE3EF",
          "outline-variant": "#E8EEF6",
          "success": "#008676",
          "on-success": "#060606",
          "success-container": "#E6FAF6",
          "on-success-container": "#003730",
          "error": "#BA1A1A",
          "on-error": "#FFFFFF",
          "error-container": "#FFEDEA",
          "on-error-container": "#410002"
        },
        borderRadius: {
          sm: "8px",
          DEFAULT: "12px",
          md: "12px",
          lg: "16px",
          xl: "20px",
          "2xl": "24px",
          full: "9999px"
        },
        spacing: {
          "gutter-xs": "4px",
          "gutter-sm": "8px",
          "gutter-md": "16px",
          "gutter-lg": "24px",
          "gutter-xl": "32px",
          "section-sm": "48px",
          "section-lg": "80px",
          "page-margin": "24px"
        },
        fontFamily: {
          display: ['"Manrope"', "sans-serif"],
          headline: ['"Manrope"', "sans-serif"],
          title: ['"Manrope"', "sans-serif"],
          body: ['"Inter"', "sans-serif"],
          label: ['"Inter"', "sans-serif"]
        },
        fontSize: {
          "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.5px", fontWeight: "700" }],
          "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.3px", fontWeight: "700" }],
          "headline-lg": ["36px", { lineHeight: "44px", letterSpacing: "-0.3px", fontWeight: "700" }],
          "headline-lg-mobile": ["26px", { lineHeight: "32px", letterSpacing: "-0.2px", fontWeight: "700" }],
          "headline-md": ["24px", { lineHeight: "32px", letterSpacing: "-0.2px", fontWeight: "700" }],
          "headline-sm": ["20px", { lineHeight: "28px", letterSpacing: "-0.1px", fontWeight: "600" }],
          "title-md": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" }],
          "body-lg": ["17px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
          "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
          "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
          "label-lg": ["15px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "600" }],
          "label-md": ["13px", { lineHeight: "18px", letterSpacing: "0.2px", fontWeight: "600" }],
          "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "600" }]
        },
        transitionDuration: {
          "state-change": "150ms",
          "surface-enter": "250ms"
        },
        transitionDelay: {
          "state-change": "0ms",
          "surface-enter": "0ms"
        },
        transitionTimingFunction: {
          "state-change": "ease-out",
          "surface-enter": "cubic-bezier(0.2, 0, 0, 1)"
        }
      }
    }
  };
})();
