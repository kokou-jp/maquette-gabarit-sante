/**
 * data.js — Contenu de la Clinique Bonne Espérance
 * ------------------------------------------------------------------
 * Centralise tout ce qui est affiché : navigation, spécialités, arguments,
 * équipe médicale, créneaux de rendez-vous et textes de démonstration.
 * Aucune donnée spécifique n'est écrite en dur dans les composants.
 *
 * Les pôles, fiches praticiens et créneaux marqués « EXEMPLE » /
 * `isExample: true` sont des contenus de démonstration : les remplacer par
 * les informations validées par l'établissement avant toute mise en production.
 */
globalThis.CLINIC_DATA = {
  /* Navigation principale : ordre aligné sur le parcours patient. */
  navigation: [
    { id: "accueil", label: "Accueil" },
    { id: "specialites", label: "Nos spécialités" },
    { id: "rendez-vous", label: "Rendez-vous" },
    { id: "clinique", label: "Pourquoi nous" },
    { id: "equipe", label: "Notre équipe" },
    { id: "pratique", label: "Infos pratiques" },
    { id: "contact", label: "Contact" }
  ],

  specialtiesSection: {
    title: "Des soins pour chaque membre de la famille",
    description: "Pôles et descriptions de démonstration (EXEMPLE) — à confirmer et remplacer par les spécialités officielles de la clinique."
  },

  /* Pôles de démonstration (à valider avec l'établissement). */
  specialties: [
    {
      id: "pediatrie",
      name: "Pédiatrie",
      icon: "baby",
      image: "assets/images/generated/spec-pediatrie.jpg",
      shortDesc: "Suivi du nourrisson, de l'enfant et de l'adolescent : consultations pédiatriques et accompagnement des parents."
    },
    {
      id: "medecine-generale",
      name: "Médecine générale",
      icon: "stethoscope",
      image: "assets/images/generated/spec-medecine-generale.jpg",
      shortDesc: "Prise en charge globale du patient adulte et de la famille : consultations, bilans de santé et suivi durable."
    },
    {
      id: "gynecologie",
      name: "Gynécologie-obstétrique",
      icon: "heart-pulse",
      image: "assets/images/generated/spec-gynecologie.jpg",
      shortDesc: "Suivi gynécologique, bilans, dépistages et accompagnement obstétrical avant et après la naissance."
    },
    {
      id: "examens",
      name: "Centre d'examens",
      icon: "microscope",
      image: "assets/images/generated/spec-examens.jpg",
      shortDesc: "Laboratoire d'analyses médicales, imagerie, radiographie, échographie et électrocardiogramme sur place."
    },
    {
      id: "soins-accompagnement",
      name: "Soins d'accompagnement",
      icon: "heart-handshake",
      image: "assets/images/generated/spec-soins-accompagnement.jpg",
      shortDesc: "Accompagnement, écoute et confort du patient tout au long de son parcours de soins."
    }
  ],

  servicesSection: {
    title: "Services & plateau technique",
    description: "Informations à renseigner avec l'établissement."
  },
  services: [],

  whyUs: {
    title: "Un accompagnement serein, de la première visite au suivi",
    image: "assets/images/generated/clinic-environment.jpg",
    arguments: [
      {
        title: "Une écoute attentive",
        desc: "Prendre le temps d'entendre chaque patient et de répondre à ses questions, sans précipitation.",
        icon: "heart-handshake"
      },
      {
        title: "Un parcours clair",
        desc: "De l'orientation à la consultation, chaque étape est expliquée pour vous mettre à l'aise.",
        icon: "compass"
      },
      {
        title: "Des soins pour toute la famille",
        desc: "Une approche pensée pour accompagner les enfants, les adultes et les aînés.",
        icon: "users"
      },
      {
        title: "Un contact facile",
        desc: "Une ligne directe et une prise de rendez-vous simplifiée pour organiser votre venue.",
        icon: "phone-call"
      }
    ]
  },

  team: {
    title: "À vos côtés, avec attention",
    description: "Présentation de démonstration : les praticiens et disponibilités ci-dessous sont des exemples à remplacer par les profils officiels.",
    demoNotice: "Fiches de démonstration (EXEMPLE) · photos d'illustration",
    members: [
      { name: "Dr. Camille Démo", role: "Pédiatre (Exemple)", specialty: "Pédiatrie", availability: "Lun – Ven · 08h30 – 16h30 (Exemple)", image: "assets/images/generated/doctor-1.jpg", isExample: true },
      { name: "Dr. Sacha Exemple", role: "Médecin généraliste (Exemple)", specialty: "Médecine générale", availability: "Lun – Sam · 08h30 – 13h00 (Exemple)", image: "assets/images/generated/doctor-2.jpg", isExample: true },
      { name: "Dr. Léa Maquette", role: "Gynécologue-obstétricien (Exemple)", specialty: "Gynécologie-obstétrique", availability: "Mar – Sam · Sur rendez-vous (Exemple)", image: "assets/images/generated/doctor-3.jpg", isExample: true },
      { name: "Dr. Noé Provisoire", role: "Biologie & Examens (Exemple)", specialty: "Centre d'examens", availability: "Lun – Ven · 07h30 – 17h00 (Exemple)", image: "assets/images/generated/doctor-4.jpg", isExample: true }
    ]
  },

  booking: {
    badge: "SIMULATION · EXEMPLE",
    title: "Organisez votre consultation sereinement",
    description: "Choisissez votre spécialité, un créneau indicatif puis vos coordonnées pour découvrir le parcours.",
    demoNotice: "Ce parcours est une simulation visuelle de démonstration. Aucune donnée personnelle ou médicale réelle n'est enregistrée.",
    stepLabels: ["Spécialité", "Moment", "Coordonnées"],
    dates: ["Jeudi 17 déc. 2026", "Vendredi 18 déc. 2026", "Samedi 19 déc. 2026"],
    slots: ["09h00", "10h30", "11h30", "14h30", "15h30", "16h30"],
    confirmationTitle: "Votre demande est prête",
    confirmationNotice: "Simulation terminée : aucun rendez-vous réel n'a été pris.",
    restartLabel: "Nouvelle simulation"
  },

  emergencyBanner: {
    title: "Une urgence ? Parlons-en tout de suite.",
    description: "Notre ligne directe vous oriente selon la situation et les modalités de garde de l'établissement.",
    cta: "Appeler la clinique"
  },

  practicalInfo: {
    title: "Informations pratiques",
    subtitle: "Adresse, téléphones et horaires issus de config.js — à confirmer avant publication."
  },

  contactSection: {
    title: "Nous vous répondons avec attention",
    description: "Une question sur nos spécialités, nos horaires ou votre venue ? Contactez notre accueil à Agoè-Nyivé.",
    demoNotice: "Formulaire de démonstration non fonctionnel"
  },

  footer: {
    description: "Clinique Bonne Espérance à Agoè-Nyivé, Lomé. Des soins attentifs pour vous et vos proches.",
    emergencyLabel: "Ligne directe",
    legal: "Mentions légales",
    privacy: "Politique de confidentialité"
  }
};

/**
 * updateClinicData(patch) — modifie le contenu sans réécrire data.js.
 * ------------------------------------------------------------------
 * Fusionne en profondeur `patch` dans CLINIC_DATA :
 *   - les objets sont fusionnés clé par clé ;
 *   - les tableaux et les valeurs simples sont remplacés.
 * Si le gabarit est déjà chargé, l'affichage est re-rendu automatiquement.
 *
 * Exemples :
 *   updateClinicData({ team: { title: "Notre équipe" } });
 *   updateClinicData({ booking: { slots: ["08h00", "09h00", "10h00"] } });
 *   updateClinicData({ specialties: [{ id: "cardio", name: "Cardiologie", icon: "heart-pulse", image: "assets/images/placeholders/spec-pediatrie.svg", shortDesc: "..." }] });
 *
 * @param {object} patch - Portion de données à mettre à jour.
 * @returns {object} La donnée complète mise à jour.
 */
(function () {
  /* Fusion récursive : mute CLINIC_DATA en place pour conserver la référence
     utilisée par le composant (activeData). */
  function merge(target, source) {
    Object.keys(source).forEach(function (key) {
      const value = source[key];
      if (Array.isArray(value)) {
        target[key] = value.slice(); // un tableau est remplacé, jamais fusionné
      } else if (value && typeof value === "object") {
        if (!target[key] || typeof target[key] !== "object" || Array.isArray(target[key])) {
          target[key] = {};
        }
        merge(target[key], value);
      } else {
        target[key] = value;
      }
    });
    return target;
  }

  globalThis.updateClinicData = function (patch) {
    merge(globalThis.CLINIC_DATA, patch || {});
    /* Re-rendu automatique si le composant est déjà chargé. */
    if (typeof renderAll === "function" && typeof activeConfig !== "undefined") {
      renderAll(activeConfig, globalThis.CLINIC_DATA);
    }
    return globalThis.CLINIC_DATA;
  };
})();
