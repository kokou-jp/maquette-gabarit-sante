/**
 * config.js — Identité et configuration de l'établissement de santé
 * ------------------------------------------------------------------
 * Ce fichier ne contient QUE des données de configuration. Aucun composant
 * HTML/CSS ne doit être modifié pour déployer le gabarit chez un nouvel
 * établissement (ISIS, Bonne Espérance, Sainte-Hélène, Sainte Catherine,
 * St KISITO, ...) : il suffit d'adapter ce fichier puis data.js.
 *
 * Règle d'or de l'architecture modulaire :
 *   - config.js  -> QUI est l'établissement (identité, couleurs, contact, sections)
 *   - data.js    -> QUOI afficher (spécialités, équipe, créneaux, textes)
 *   - index.html + src/js/components -> COMMENT l'afficher (composants réutilisables)
 *
 * Les informations marquées « VÉRIFIÉ » proviennent du site officiel de la
 * clinique. Les valeurs marquées « EXEMPLE » sont des données de démonstration.
 * Voir docs/donnees-et-sources.md.
 */
globalThis.CLINIC_CONFIG = {
  /* Identifiant technique de l'établissement (utilisé par les presets). */
  id: "clinique-bonne-esperance",

  /* ------------------------------------------------------------------
   * 1. IDENTITÉ
   * Nom, nom court, ancienneté, badge, slogan, logo et favicon.
   * - logo.image : image importée affichée dans l'en-tête (PNG/SVG).
   *   Laisser "" pour revenir à la croix SVG générique.
   * - logo.showText : true pour afficher le nom à côté du logo.
   * - favicon : icône de l'onglet du navigateur (PNG/SVG/ICO).
   * ------------------------------------------------------------------ */
  identity: {
    name: "Clinique Bonne Espérance",
    // shortName: "Ste-Hélène",
    // since: "Lomé · Depuis 1984", // VÉRIFIÉ : ouverture en février 1984
    badge: "CLINIQUE BONNE ESPERANCE · LOMÉ",
    slogan: "Votre santé et celle de votre famille méritent les meilleurs soins.",
    /* Agrément à confirmer auprès de l'établissement avant publication. */
    accreditation: "",
    logo: {
      image: "assets/images/brand/logo-esperance.svg", // remplacer par le logo de l'établissement
      alt: "Clinique Bonne Espérance — Logo officiel",
      showText: true

    },
    favicon: "assets/icons/favicon-esperance.png", // remplacer par le favicon de l'établissement
    logoAccent: "#129A5F",
    logoPrimary: "#0E2C66",
    logoSize: "2.5rem" // taille du logo dans l'en-tête (taille par défaut : 2.5rem)

  },

  /* ------------------------------------------------------------------
   * 2. COULEURS DE LA MARQUE
   * Palette tirée du logo officiel : bleu marine profond, vert émeraude
   * (espérance / vitalité) et bleu cobalt. Ces valeurs alimentent le thème
   * (variables CSS + tailwind.config.js). Aucune couleur d'établissement
   * n'est codée en dur dans les composants.
   * ------------------------------------------------------------------ */
  colors: {
    primary: "#0E7D56",
    primaryDeep: "#0E2C66",
    turquoise: "#0B7BD1",
    surface: "#FFFFFF",
    surfaceTint: "#F3F9F6",
    textPrimary: "#112540",
    textSecondary: "#4C627B",
    whatsapp: "#25D366",
    /* Tokens de surface complémentaires (facultatifs, propres à l'identité). */
    primaryContainer: "#E2F4EB",
    onPrimaryContainer: "#0A5138",
    secondary: "#0E2C66",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#E4EDF8",
    onSecondaryContainer: "#0E2C66",
    surfaceContainerHigh: "#E6F0EB",
    outline: "#CFE2D8",
    outlineVariant: "#E5F0EA"
  },

  /* Profil visuel inédit : mêmes composants, apparence adaptée par établissement.
     radius : sharp | soft | round · density : compact | confort | ample
     shadow : flat | soft | elevated | tinted · font : medical | editorial | warm | humanist
     hero : split | centered | showcase */
  design: {
    radius: "soft",
    density: "ample",
    shadow: "tinted",
    font: "humanist",
    hero: "showcase",
    specialtyLayout: "grid",
    mediaSide: "right"
  },

  /* ------------------------------------------------------------------
   * 3. CONTACT
   * Téléphones, urgences, WhatsApp, e-mail, adresse et Google Maps.
   * Coordonnées VÉRIFIÉES sur le site officiel (voir docs/donnees-et-sources.md).
   * ------------------------------------------------------------------ */
  contact: {
    phones: ["+228 22 50 70 93"],
    emergencyPhone: "+228 22 50 70 93",
    whatsappNumber: "",
    whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique Bonne Espérance.",
    email: "contact@cliniquebonnesperance.com",
    address: "Agoè-Nyivé à côté de AGROVET Sarl, Lomé, Togo",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=6.2228857,1.2165184",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.309298968685!2d1.2165183999999998!3d6.222885699999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e3d6dc6396b5%3A0x1793d5b0af9ed818!2sClinique%20Bonne%20Esp%C3%A9rance!5e0!3m2!1sfr!2stg!4v1797987030518!5m2!1sfr!2stg"
  },

  /* ------------------------------------------------------------------
   * 4. HORAIRES
   * VÉRIFIÉS sur le site officiel.
   * ------------------------------------------------------------------ */
  hours: {
    weekdays: "Lun – Ven : 08h30 – 18h30",
    saturday: "Samedi : 08h30 – 13h00",
    guard: "Sam. dès 13h00, Dim. & Jours fériés (24h/24)"
  },

  /* ------------------------------------------------------------------
   * 5. RÉSEAUX / SITE WEB (facultatif)
   * ------------------------------------------------------------------ */
  social: {
    website: "", // à renseigner avec le site officiel de la clinique s'il existe
    facebook: "",
    linkedin: ""
  },

  /* ------------------------------------------------------------------
   * 6. HÉRO (première section)
   * Titres, description, libellés des boutons, carte d'urgence et
   * cartes flottantes sur l'image.
   * ------------------------------------------------------------------ */
  hero: {
    title: "L'espoir d'une prise en charge attentive, pour toute la famille",
    description: "À Agoè-Nyivé, la Clinique Bonne Espérance vous accompagne avec écoute et sérénité : découvrez nos spécialités et organisez votre consultation en quelques clics.",
    ctaPrimary: "Réserver une consultation",
    ctaSecondary: "Voir nos spécialités",
    emergencyTitle: "Une urgence médicale ?",
    emergencyDesc: "Appelez notre ligne directe pour être orienté rapidement par notre accueil.",
    emergencyCta: "Appeler la clinique",
    /* Diapositives du carrousel du héro. `image` reste le visuel de repli
       si `slides` est vide (compatibilité avec les anciennes configurations). */
    slides: [
      { image: "assets/images/generated/hero-consultation.jpg", alt: "Médecin en consultation avec un patient (photo d'illustration)" },
      { image: "assets/images/generated/hero-maternite.jpg", alt: "Suivi d'une femme enceinte par une sage-femme (photo d'illustration)" },
      { image: "assets/images/generated/hero-accompagnement.jpg", alt: "Accompagnement d'une personne âgée en consultation (photo d'illustration)" }
    ],
    image: "assets/images/generated/hero-consultation.jpg",
    floatingCard1: { title: "Un accueil à l'écoute", subtitle: "Orientation et informations pratiques" },
    floatingCard2: { title: "Votre parcours, simplifié", subtitle: "Choisissez votre spécialité et votre créneau" }
  },

  /* ------------------------------------------------------------------
   * 7. ANNONCES
   * showProposalBanner = false masque le bandeau « Proposition de refonte ».
   * footerBadge = "" masque le badge du pied de page.
   * ------------------------------------------------------------------ */
  announcements: {
    showProposalBanner: true,
    proposalBannerText: "PROPOSITION DE REFONTE — GABARIT MODULAIRE (config.js + data.js)",
    footerBadge: "Proposition de refonte"
  },

  /* ------------------------------------------------------------------
   * 8. INTERRUPTEURS DE SECTIONS
   * true = section affichée, false = section masquée (respecté par les
   * fonctions de rendu du composant).
   * ------------------------------------------------------------------ */
  sections: {
    specialties: true,
    services: false, // liste de services non vérifiée pour cet établissement
    whyUs: true,
    team: true,
    booking: true,
    emergencyBanner: true,
    practicalInfo: true,
    contact: true,
    whatsappFab: true,
    /* Parcours patient : découvrir → réserver → rassurer → contacter. */
    order: ["hero", "specialties", "booking", "whyUs", "team", "practicalInfo", "emergencyBanner", "contact"]
  }
};

/**
 * Presets de démonstration (EXEMPLE).
 * Ils illustrent la réutilisabilité du MÊME gabarit pour plusieurs
 * établissements. Chaque preset hérite de la configuration principale puis
 * surcharge uniquement ce qui change (identité, couleurs, contact).
 * Le sélecteur correspondant est désactivé par défaut dans index.html.
 */
globalThis.CLINIC_PRESETS = {
  "sainte-helene": globalThis.CLINIC_CONFIG,

  "isis": {
    ...globalThis.CLINIC_CONFIG,
    id: "isis",
    identity: {
      ...globalThis.CLINIC_CONFIG.identity,
      name: "Clinique ISIS",
      shortName: "ISIS",
      since: "Lomé · Modèle EXEMPLE",
      badge: "CLINIQUE ISIS · LOMÉ (EXEMPLE)",
      slogan: "Des soins modernes et humains au service de votre santé.",
      accreditation: "",
      logoAccent: "#20BFA9",
      logoPrimary: "#0F6CBD"
    },
    colors: { ...globalThis.CLINIC_CONFIG.colors, primary: "#0F6CBD", primaryDeep: "#0B3258", turquoise: "#14B8A6" },
    contact: {
      ...globalThis.CLINIC_CONFIG.contact,
      phones: ["+228 22 00 00 01 (EXEMPLE)"],
      emergencyPhone: "+228 22 00 00 01",
      whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique ISIS.",
      email: "contact@clinique-isis-exemple.tg",
      address: "Quartier Administratif — Lomé, Togo (EXEMPLE)"
    }
  },

  "bonne-esperance": {
    ...globalThis.CLINIC_CONFIG,
    id: "bonne-esperance",
    identity: {
      ...globalThis.CLINIC_CONFIG.identity,
      name: "Clinique Bonne Espérance",
      shortName: "Bonne Espérance",
      since: "Lomé · Modèle EXEMPLE",
      badge: "CLINIQUE BONNE ESPÉRANCE · LOMÉ (EXEMPLE)",
      slogan: "Votre bien-être et celui de vos proches en toute sérénité.",
      accreditation: "",
      logoAccent: "#20BFA9",
      logoPrimary: "#1565C0"
    },
    colors: { ...globalThis.CLINIC_CONFIG.colors, primary: "#1565C0", primaryDeep: "#0D3B66", turquoise: "#20BFA9" },
    contact: {
      ...globalThis.CLINIC_CONFIG.contact,
      phones: ["+228 22 00 00 02 (EXEMPLE)"],
      emergencyPhone: "+228 22 00 00 02",
      whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique Bonne Espérance.",
      email: "contact@bonne-esperance-exemple.tg",
      address: "Tokoin — Lomé, Togo (EXEMPLE)"
    }
  },

  "sainte-catherine": {
    ...globalThis.CLINIC_CONFIG,
    id: "sainte-catherine",
    identity: {
      ...globalThis.CLINIC_CONFIG.identity,
      name: "Clinique Sainte Catherine",
      shortName: "Ste Catherine",
      since: "Lomé · Modèle EXEMPLE",
      badge: "CLINIQUE SAINTE CATHERINE · LOMÉ (EXEMPLE)",
      slogan: "L'écoute et l'expertise médicale pour toute la famille.",
      accreditation: "",
      logoAccent: "#1FA187",
      logoPrimary: "#7C5CD6"
    },
    colors: { ...globalThis.CLINIC_CONFIG.colors, primary: "#1677C8", primaryDeep: "#123B65", turquoise: "#0EA5E9" },
    contact: {
      ...globalThis.CLINIC_CONFIG.contact,
      phones: ["+228 22 00 00 03 (EXEMPLE)"],
      emergencyPhone: "+228 22 00 00 03",
      whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique Sainte Catherine.",
      email: "contact@sainte-catherine-exemple.tg",
      address: "Bè / Lomé, Togo (EXEMPLE)"
    }
  },

  "st-kisito": {
    ...globalThis.CLINIC_CONFIG,
    id: "st-kisito",
    identity: {
      ...globalThis.CLINIC_CONFIG.identity,
      name: "Clinique St KISITO",
      shortName: "St KISITO",
      since: "Lomé · Modèle EXEMPLE",
      badge: "CLINIQUE ST KISITO · LOMÉ (EXEMPLE)",
      slogan: "Proximité, accueil attentif et soins pluridisciplinaires.",
      accreditation: "",
      logoAccent: "#20BFA9",
      logoPrimary: "#1D4ED8"
    },
    colors: { ...globalThis.CLINIC_CONFIG.colors, primary: "#1D4ED8", primaryDeep: "#1E3A8A", turquoise: "#20BFA9" },
    contact: {
      ...globalThis.CLINIC_CONFIG.contact,
      phones: ["+228 22 00 00 04 (EXEMPLE)"],
      emergencyPhone: "+228 22 00 00 04",
      whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique St KISITO.",
      email: "contact@st-kisito-exemple.tg",
      address: "Agoè — Lomé, Togo (EXEMPLE)"
    }
  }
};
