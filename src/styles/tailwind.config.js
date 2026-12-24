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
  /* Tokens de surface optionnels : chaque établissement peut affiner ses
     conteneurs sans modifier les composants (repli = valeurs du gabarit). */
  const primaryContainer = color(c.primaryContainer, "#EDF5FF");
  const onPrimaryContainer = color(c.onPrimaryContainer, "#0B3A66");
  const secondary = color(c.secondary, "#0E8C7F");
  const onSecondary = color(c.onSecondary, "#FFFFFF");
  const secondaryContainer = color(c.secondaryContainer, "#E4F7F3");
  const onSecondaryContainer = color(c.onSecondaryContainer, "#0B3F39");
  const surfaceContainerHigh = color(c.surfaceContainerHigh, "#EAF2FA");
  const outline = color(c.outline, "#DDE6F0");
  const outlineVariant = color(c.outlineVariant, "#ECF1F7");

  /* ------------------------------------------------------------------
     Profil visuel par établissement (config.js > design).
     Un même gabarit, des tokens différents : rayon, densité, ombre, police.
     ------------------------------------------------------------------ */
  const d = (globalThis.CLINIC_CONFIG && globalThis.CLINIC_CONFIG.design) || {};

  const radiusPresets = {
    sharp: { sm: "4px", DEFAULT: "6px", md: "6px", lg: "8px", xl: "10px", "2xl": "12px", "3xl": "14px", full: "9999px" },
    soft: { sm: "10px", DEFAULT: "14px", md: "14px", lg: "18px", xl: "24px", "2xl": "28px", "3xl": "32px", full: "9999px" },
    round: { sm: "12px", DEFAULT: "18px", md: "18px", lg: "24px", xl: "32px", "2xl": "40px", "3xl": "48px", full: "9999px" }
  };
  const borderRadius = radiusPresets[d.radius] || radiusPresets.soft;

  const densityPresets = {
    compact: { "section-sm": "40px", "section-lg": "64px" },
    confort: { "section-sm": "56px", "section-lg": "96px" },
    ample: { "section-sm": "72px", "section-lg": "120px" }
  };
  const sectionSpacing = densityPresets[d.density] || densityPresets.confort;

  const shadowPresets = {
    flat: {
      soft: "none",
      card: "0 1px 2px rgba(16, 42, 67, 0.05)",
      lift: "0 2px 6px rgba(16, 42, 67, 0.08)"
    },
    soft: {
      soft: "0 1px 2px rgba(16, 42, 67, 0.04), 0 8px 24px rgba(16, 42, 67, 0.06)",
      card: "0 2px 4px rgba(16, 42, 67, 0.04), 0 16px 40px rgba(16, 42, 67, 0.08)",
      lift: "0 4px 8px rgba(16, 42, 67, 0.06), 0 24px 56px rgba(16, 42, 67, 0.12)"
    },
    elevated: {
      soft: "0 4px 12px rgba(16, 42, 67, 0.08)",
      card: "0 12px 32px rgba(16, 42, 67, 0.14)",
      lift: "0 24px 64px rgba(16, 42, 67, 0.2)"
    },
    tinted: {
      soft: "0 2px 10px rgba(14, 44, 102, 0.06), 0 1px 2px rgba(14, 125, 86, 0.05)",
      card: "0 10px 30px rgba(14, 44, 102, 0.10), 0 2px 8px rgba(14, 125, 86, 0.06)",
      lift: "0 20px 48px rgba(14, 44, 102, 0.16), 0 4px 12px rgba(14, 125, 86, 0.08)"
    }
  };
  const boxShadow = shadowPresets[d.shadow] || shadowPresets.soft;

  const fontPresets = {
    medical: { display: '"Manrope"', headline: '"Manrope"', title: '"Manrope"', body: '"Inter"', label: '"Inter"' },
    editorial: { display: '"Fraunces"', headline: '"Fraunces"', title: '"Fraunces"', body: '"Inter"', label: '"Inter"' },
    warm: { display: '"DM Sans"', headline: '"DM Sans"', title: '"DM Sans"', body: '"DM Sans"', label: '"DM Sans"' },
    humanist: { display: '"Plus Jakarta Sans"', headline: '"Plus Jakarta Sans"', title: '"Plus Jakarta Sans"', body: '"DM Sans"', label: '"Plus Jakarta Sans"' }
  };
  const f = fontPresets[d.font] || fontPresets.medical;
  const stack = name => [name, ...(name === '"Fraunces"' ? ["Georgia", "serif"] : ["sans-serif"])];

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
          "primary-container": primaryContainer,
          "on-primary-container": onPrimaryContainer,
          "secondary": secondary,
          "on-secondary": onSecondary,
          "secondary-container": secondaryContainer,
          "on-secondary-container": onSecondaryContainer,
          "surface": surface,
          "on-surface": textPrimary,
          "surface-tint": surfaceTint,
          "on-surface-tint": textPrimary,
          "surface-container": surfaceTint,
          "surface-container-high": surfaceContainerHigh,
          "on-surface-variant": textSecondary,
          "outline": outline,
          "outline-variant": outlineVariant,
          "success": "#008676",
          "on-success": "#060606",
          "success-container": "#E6FAF6",
          "on-success-container": "#003730",
          "error": "#BA1A1A",
          "on-error": "#FFFFFF",
          "error-container": "#FFEDEA",
          "on-error-container": "#410002"
        },
        borderRadius,
        boxShadow,
        spacing: {
          "gutter-xs": "4px",
          "gutter-sm": "8px",
          "gutter-md": "16px",
          "gutter-lg": "24px",
          "gutter-xl": "32px",
          ...sectionSpacing,
          "page-margin": "24px"
        },
        fontFamily: {
          display: stack(f.display),
          headline: stack(f.headline),
          title: stack(f.title),
          body: stack(f.body),
          label: stack(f.label)
        },
        fontSize: {
          "display-lg": ["56px", { lineHeight: "62px", letterSpacing: "-1px", fontWeight: "700" }],
          "display-lg-mobile": ["34px", { lineHeight: "40px", letterSpacing: "-0.6px", fontWeight: "700" }],
          "headline-lg": ["40px", { lineHeight: "46px", letterSpacing: "-0.6px", fontWeight: "700" }],
          "headline-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "-0.4px", fontWeight: "700" }],
          "headline-md": ["26px", { lineHeight: "34px", letterSpacing: "-0.3px", fontWeight: "700" }],
          "headline-sm": ["21px", { lineHeight: "29px", letterSpacing: "-0.1px", fontWeight: "600" }],
          "title-md": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" }],
          "body-lg": ["18px", { lineHeight: "30px", letterSpacing: "0px", fontWeight: "400" }],
          "body-md": ["16px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
          "body-sm": ["14px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" }],
          "label-lg": ["15px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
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
