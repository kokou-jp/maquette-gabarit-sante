/**
 * data.js — Contenu de la Clinique Medico-Chirurgicale ISIS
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
  /* Navigation principale : l'urgence et le rendez-vous sont mis en avant. */
  navigation: [
    { id: "accueil", label: "Accueil" },
    { id: "urgences", label: "Accès rapide" },
    { id: "specialites", label: "Spécialités" },
    { id: "rendez-vous", label: "Rendez-vous" },
    { id: "clinique", label: "La clinique" },
    { id: "equipe", label: "L'équipe" },
    { id: "pratique", label: "Infos pratiques" },
    { id: "contact", label: "Contact" }
  ],

  specialtiesSection: {
    title: "Vos spécialités, en un seul endroit",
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
    title: "Une clinique pensée pour un accès direct et clair",
    image: "assets/images/generated/clinic-environment.jpg",
    arguments: [
      {
        title: "Une localisation facile à trouver",
        desc: "Située à Adidogomé, la clinique est accessible depuis les quartiers environnants de Lomé.",
        icon: "map-pin"
      },
      {
        title: "Une orientation dès l'accueil",
        desc: "Un point d'entrée unique pour vous diriger vers le bon pôle et préparer votre consultation.",
        icon: "compass"
      },
      {
        title: "Un parcours de rendez-vous simplifié",
        desc: "Choisissez une spécialité et un créneau indicatif avant votre venue (simulation de démonstration).",
        icon: "calendar-check"
      },
      {
        title: "Une ligne directe pour vos questions",
        desc: "Appelez-nous pour confirmer les horaires, la garde et les modalités de prise en charge.",
        icon: "phone-call"
      }
    ]
  },

  team: {
    title: "Une équipe à votre service",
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
    badge: "PARCOURS INDICATIF · EXEMPLE",
    title: "Demandez votre rendez-vous en 3 étapes",
    description: "Sélectionnez un pôle, une date indicative puis vos coordonnées pour visualiser le parcours.",
    demoNotice: "Ce parcours est une simulation visuelle de démonstration. Aucune donnée personnelle ou médicale réelle n'est enregistrée.",
    stepLabels: ["Pôle", "Créneau", "Coordonnées"],
    dates: ["Jeudi 17 déc. 2026", "Vendredi 18 déc. 2026", "Samedi 19 déc. 2026"],
    slots: ["09h00", "10h30", "11h30", "14h30", "15h30", "16h30"],
    confirmationTitle: "Demande de rendez-vous simulée",
    confirmationNotice: "Simulation terminée : aucun rendez-vous réel n'a été pris.",
    restartLabel: "Recommencer"
  },

  emergencyBanner: {
    title: "Besoin d'un accueil rapide ?",
    description: "Appelez la ligne directe de la clinique pour être orienté selon vos besoins.",
    cta: "Appeler la clinique"
  },

  practicalInfo: {
    title: "Infos pratiques",
    subtitle: "Adresse, téléphones et horaires issus de config.js — à confirmer avant publication."
  },

  contactSection: {
    title: "Contactez notre accueil",
    description: "Pour toute question sur nos horaires, votre venue ou les modalités de consultation, notre équipe vous répond.",
    demoNotice: "Formulaire de démonstration non fonctionnel"
  },

  footer: {
    description: "Clinique Medico-Chirurgicale à Adidogomé, Lomé. Informations de démonstration à valider avec l'établissement.",
    emergencyLabel: "Ligne d'urgence",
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
