/**
 * data.js — Contenu de la Clinique Sainte-Hélène
 * ------------------------------------------------------------------
 * Centralise tout ce qui est affiché : navigation, spécialités, arguments,
 * équipe médicale, créneaux de rendez-vous et textes de démonstration.
 * Aucune donnée spécifique n'est écrite en dur dans les composants.
 *
 * Les pôles et services ci-dessous correspondent aux informations publiées
 * sur le site officiel de la Clinique Sainte-Hélène (voir
 * docs/donnees-et-sources.md). Les profils et créneaux marqués « EXEMPLE » /
 * `isExample: true` restent des données de démonstration à remplacer.
 */
globalThis.CLINIC_DATA = {
  /* Navigation principale (le header génère les ancres à partir de ces liens). */
  navigation: [
    { id: "accueil", label: "Accueil" },
    { id: "clinique", label: "La clinique" },
    { id: "specialites", label: "Nos pôles" },
    { id: "equipe", label: "Notre équipe" },
    { id: "rendez-vous", label: "Rendez-vous" },
    { id: "contact", label: "Nous contacter" }
  ],

  /* Titre et description de la section « Spécialités ». */
  specialtiesSection: {
    title: "Cinq pôles pour accompagner chaque étape de la vie",
    description: "Pédiatrie, médecine générale, gynécologie-obstétrique, examens et soins d'accompagnement : une prise en charge coordonnée au sein de l'établissement."
  },

  /* Liste des pôles médicaux : icône Lucide, image, description courte. */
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

  /* Services et plateau technique (informations publiées par l'établissement). */
  servicesSection: {
    title: "Services & plateau technique",
    description: "Une prise en charge complète, coordonnée au sein de l'établissement."
  },

  services: [
    { label: "Consultations", icon: "stethoscope" },
    { label: "Urgences 24h/24", icon: "ambulance" },
    { label: "Hospitalisation", icon: "bed-double" },
    { label: "Chirurgie", icon: "scissors" },
    { label: "Circoncision", icon: "shield-plus" },
    { label: "Échographie", icon: "scan-line" },
    { label: "Électrocardiogramme", icon: "activity" },
    { label: "Radiographie", icon: "bone" },
    { label: "Laboratoire d'analyses", icon: "flask-conical" },
    { label: "Suivi médical", icon: "clipboard-check" },
    { label: "Soins d'accompagnement", icon: "heart-handshake" }
  ],

  /* Section « Pourquoi nous choisir » : visuel + 4 arguments clés. */
  whyUs: {
    title: "Une maison de santé ouverte en 1984, toujours à votre écoute",
    image: "assets/images/generated/clinic-environment.jpg",
    arguments: [
      {
        title: "Une expérience médicale reconnue",
        desc: "Une pratique médicale structurée et reconnue au service des patients et des familles.",
        icon: "award"
      },
      {
        title: "Une prise en charge multidisciplinaire",
        desc: "Consultations, imagerie, laboratoire d'analyses et hospitalisation coordonnés au même endroit.",
        icon: "layers"
      },
      {
        title: "Un accompagnement humain et attentif",
        desc: "Écoute, pédagogie et accueil chaleureux pour rassurer chaque patient à chaque visite.",
        icon: "smile"
      },
      {
        title: "Une disponibilité pour les urgences",
        desc: "Une équipe de garde mobilisée 24h/24 et 7j/7 pour répondre sans délai aux situations urgentes.",
        icon: "shield-plus"
      }
    ]
  },

  /* Équipe médicale : `isExample: true` affiche le badge « EXEMPLE » sur la fiche. */
  team: {
    title: "Des professionnels engagés pour votre santé",
    description: "Une équipe médicale et paramédicale mobilisée pour vous accompagner avec attention et professionnalisme.",
    demoNotice: "Fiches de démonstration (EXEMPLE) · photos d'illustration",
    members: [
      { name: "Dr. Camille Démo", role: "Pédiatre (Exemple)", specialty: "Pédiatrie", availability: "Lun – Ven · 08h30 – 16h30 (Exemple)", image: "assets/images/generated/doctor-1.jpg", isExample: true },
      { name: "Dr. Sacha Exemple", role: "Médecin généraliste (Exemple)", specialty: "Médecine générale", availability: "Lun – Sam · 08h30 – 13h00 (Exemple)", image: "assets/images/generated/doctor-2.jpg", isExample: true },
      { name: "Dr. Léa Maquette", role: "Gynécologue-obstétricien (Exemple)", specialty: "Gynécologie-obstétrique", availability: "Mar – Sam · Sur rendez-vous (Exemple)", image: "assets/images/generated/doctor-3.jpg", isExample: true },
      { name: "Dr. Noé Provisoire", role: "Biologie & Examens (Exemple)", specialty: "Centre d'examens", availability: "Lun – Ven · 07h30 – 17h00 (Exemple)", image: "assets/images/generated/doctor-4.jpg", isExample: true }
    ]
  },

  /* Parcours de rendez-vous : dates et créneaux indicatifs (EXEMPLE). */
  booking: {
    badge: "SIMULATION INTERACTIVE · EXEMPLE",
    title: "Prenez rendez-vous en quelques étapes",
    description: "Simplifiez votre parcours de soins en choisissant votre spécialité et votre créneau de consultation.",
    demoNotice: "Ce parcours est une simulation visuelle de démonstration. Aucune donnée personnelle ou médicale réelle n'est enregistrée.",
    stepLabels: ["Spécialité", "Date & créneau", "Coordonnées"],
    dates: ["Jeudi 17 déc. 2026", "Vendredi 18 déc. 2026", "Samedi 19 déc. 2026"],
    slots: ["09h00", "10h30", "11h30", "14h30", "15h30", "16h30"],
    confirmationTitle: "Votre demande de rendez-vous a bien été enregistrée",
    confirmationNotice: "Simulation terminée : aucun rendez-vous réel n'a été pris.",
    restartLabel: "Nouvelle simulation"
  },

  /* Bandeau d'urgence (le numéro vient de config.js). */
  emergencyBanner: {
    title: "Une urgence médicale ? Nous sommes là pour vous.",
    description: "Notre service des urgences est disponible 24h/24 et 7j/7.",
    cta: "Appeler les urgences"
  },

  /* Informations pratiques (adresse, téléphones et horaires viennent de config.js). */
  practicalInfo: {
    title: "Informations pratiques",
    subtitle: "Coordonnées et horaires configurés dans config.js — à confirmer avant mise en ligne."
  },

  /* Section contact : textes et notice du formulaire de démonstration. */
  contactSection: {
    title: "Nous sommes à votre écoute",
    description: "Une question sur nos spécialités, nos horaires ou votre venue ? Notre accueil vous répond avec attention.",
    demoNotice: "Formulaire de démonstration non fonctionnel"
  },

  /* Pied de page. */
  footer: {
    description: "Établissement médical pluridisciplinaire à Lomé depuis 1984, au service de la santé de l'enfant, de la femme et de toute la famille.",
    emergencyLabel: "Urgences 24h/24",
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
