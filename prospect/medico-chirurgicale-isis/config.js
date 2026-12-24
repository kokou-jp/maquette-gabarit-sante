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
  id: "medico-chirurgicale-isis",

  /* ------------------------------------------------------------------
   * 1. IDENTITÉ
   * Nom, nom court, ancienneté, badge, slogan, logo et favicon.
   * - logo.image : image importée affichée dans l'en-tête (PNG/SVG).
   *   Laisser "" pour revenir à la croix SVG générique.
   * - logo.showText : true pour afficher le nom à côté du logo.
   * - favicon : icône de l'onglet du navigateur (PNG/SVG/ICO).
   * ------------------------------------------------------------------ */
  identity: {
    name: "Clinique Medico-Chirurgicale ISIS",
    // shortName: "Ste-Hélène",
    // since: "Lomé · Depuis 1984", // VÉRIFIÉ : ouverture en février 1984
    badge: "CLINIQUE MÉDICO-CHIRURGICALE ISIS · LOMÉ",
    slogan: "Une prise en charge médico-chirurgicale accessible, au plus près de vous à Adidogomé.",
    /* VÉRIFIÉ (site officiel) : agrément du ministère de la Santé. */
    accreditation: "",
    logo: {
      image: "assets/images/brand/logo-isis.png", // remplacer par le logo de l'établissement
      alt: "Clinique Medico-Chirurgicale ISIS",
      showText: true
    },
    favicon: "assets/icons/favicon-isis.png", // remplacer par le favicon de l'établissement
    logoAccent: "#20BFA9",
    logoPrimary: "#1677C8"
  },

  /* ------------------------------------------------------------------
   * 2. COULEURS DE LA MARQUE
   * Ces valeurs alimentent le thème (variables CSS + tailwind.config.js).
   * Aucune couleur d'établissement n'est codée en dur dans les composants.
   * ------------------------------------------------------------------ */
  colors: {
    primary: "#1677C8",
    primaryDeep: "#123B65",
    turquoise: "#20BFA9",
    surface: "#FFFFFF",
    surfaceTint: "#F4F8FC",
    textPrimary: "#1C2B3A",
    textSecondary: "#526277",
    whatsapp: "#25D366"
  },

  /* Profil visuel médical et direct : angles arrondis, densité confortable,
     ombres douces, typographie Manrope, héro scindé, accès rapide aux urgences. */
  design: {
    radius: "soft",
    density: "confort",
    shadow: "soft",
    font: "medical",
    hero: "split",
    specialtyLayout: "grid",
    mediaSide: "left"
  },

  /* ------------------------------------------------------------------
   * 3. CONTACT
   * Téléphones, urgences, WhatsApp, e-mail, adresse et Google Maps.
   * Coordonnées VÉRIFIÉES sur le site officiel (voir docs/donnees-et-sources.md).
   * ------------------------------------------------------------------ */
  contact: {
    phones: ["+228 79 52 56 23"],
    emergencyPhone: "+228 79 52 56 23",
    whatsappNumber: "+228 79 52 56 23",
    whatsappMessage: "Bonjour, je souhaite obtenir des informations sur la Clinique Medico-Chirurgicale ISIS.",
    email: "contact@cliniquemedicochirurgicaleisis.com",
    address: "Adidogomé, derrière le Lycée Technique, non loin du Magasin, ANSAT, Lomé, Togo",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=6.1969124,1.1622576",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.504944043956!2d1.1622576!3d6.1969124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10215f67d622cba5%3A0x7439c0267719d51!2sCLINIQUE%20MEDICO-CHIRURGICALE%20ISIS!5e0!3m2!1sfr!2stg!4v1798037689067!5m2!1sfr!2stg",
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
    website: "", // à renseigner avec le site officiel d'ISIS s'il existe
    facebook: "",
    linkedin: ""
  },

  /* ------------------------------------------------------------------
   * 6. HÉRO (première section)
   * Titres, description, libellés des boutons, carte d'urgence et
   * cartes flottantes sur l'image.
   * ------------------------------------------------------------------ */
  hero: {
    title: "Des soins médico-chirurgicaux proches de vous, à Adidogomé",
    description: "Un accueil direct, une orientation claire et un accompagnement à chaque étape : consultez nos pôles ou contactez-nous sans attendre.",
    ctaPrimary: "Demander un rendez-vous",
    ctaSecondary: "Explorer nos spécialités",
    emergencyTitle: "Besoin d'une prise en charge rapide ?",
    emergencyDesc: "Appelez notre ligne directe pour connaître les modalités d'accueil et de garde.",
    emergencyCta: "Appeler la clinique",
    /* Diapositives du carrousel du héro. `image` reste le visuel de repli
       si `slides` est vide (compatibilité avec les anciennes configurations). */
    slides: [
      { image: "assets/images/generated/hero-consultation.jpg", alt: "Médecin en consultation avec un patient (photo d'illustration)" },
      { image: "assets/images/generated/hero-maternite.jpg", alt: "Suivi d'une femme enceinte par une sage-femme (photo d'illustration)" },
      { image: "assets/images/generated/hero-accompagnement.jpg", alt: "Accompagnement d'une personne âgée en consultation (photo d'illustration)" }
    ],
    image: "assets/images/generated/hero-consultation.jpg",
    floatingCard1: { title: "Ligne directe", subtitle: "Un accueil à votre écoute" },
    floatingCard2: { title: "Parcours simplifié", subtitle: "Orientation & rendez-vous" }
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
    /* Parcours « accès rapide » : ligne directe et pôles dès le début. */
    order: ["hero", "emergencyBanner", "specialties", "booking", "whyUs", "team", "practicalInfo", "contact"]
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
      logoAccent: "#20BFA9",
      logoPrimary: "#1677C8"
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
