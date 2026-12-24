# Personnaliser le gabarit pour une nouvelle clinique

Objectif : adapter le site à un nouvel établissement **sans modifier les
composants** (`src/js/components/`).

## 1. Identité (`config.js`)

```js
identity: {
  name: "Clinique Exemple",
  shortName: "Exemple",
  since: "Lomé · Depuis 20XX",
  badge: "CLINIQUE EXEMPLE · LOMÉ",
  slogan: "…",
  accreditation: "…",          // laisser "" si non communiqué
  logo: { image: "assets/images/brand/logo.svg", alt: "…", showText: true },
  favicon: "assets/icons/favicon.svg",
  logoAccent: "#20BFA9",
  logoPrimary: "#1677C8"
}
```

## 2. Couleurs (`config.js`)

Modifier `colors.primary`, `primaryDeep`, `turquoise`, `surface`, `surfaceTint`,
`textPrimary`, `textSecondary`, `whatsapp`. Les couleurs alimentent :

1. `src/styles/tailwind.config.js` (classes utilitaires) ;
2. les variables CSS via `applyTheme()` dans `core.js` (styles personnalisés).

## 3. Coordonnées et horaires (`config.js`)

Renseigner `contact` (`phones`, `emergencyPhone`, `whatsappNumber`,
`whatsappMessage`, `email`, `address`, `mapsUrl`, `mapsEmbedUrl`) et `hours`.
Le lien `mapsEmbedUrl` se récupère via Google Maps → **Partager** → **Intégrer
une carte** → copier l'URL de l'iframe.

## 4. Sections (`config.js`)

`announcements` et `sections` permettent de masquer ce qui n'existe pas chez
l'établissement :

```js
sections: {
  specialties: true,
  services: false,      // masque le bloc « Services & plateau technique »
  whyUs: true,
  team: false,          // ex. : pas de photos d'équipe disponibles
  booking: true,
  emergencyBanner: false,
  practicalInfo: true,
  contact: true,
  whatsappFab: true,
  /* Ordre d'affichage des sections dans <main> (les clés sont les noms des slots). */
  order: ["hero", "specialties", "booking", "whyUs", "team", "practicalInfo", "emergencyBanner", "contact"]
}
```

`config.design` permet en outre de choisir la présentation des pôles
(`specialtyLayout: "grid" | "list"`) et le côté du visuel dans la section
« La clinique » (`mediaSide: "left" | "right"`).

## 5. Contenus (`data.js`)

- `specialties` : un objet par pôle (`id`, `name`, `icon` Lucide, `image`,
  `shortDesc`). Icônes : https://lucide.dev/icons.
- `team.members` : garder `isExample: true` tant que les photos et profils
  officiels ne sont pas fournis par l'établissement.
- `booking.dates` / `booking.slots` : créneaux indicatifs. En production, les
  brancher sur le système de rendez-vous de la clinique.
- Textes de sections : `emergencyBanner`, `practicalInfo`, `contactSection`,
  `footer`.

## 6. Images

1. Supprimer les visuels de démonstration de `assets/images/placeholders/`.
2. Ajouter les photos officielles dans `assets/images/` (idéalement `.webp`,
   largeur 1200–1600 px, compressées).
3. Mettre à jour les chemins dans `config.js` et `data.js`.
4. Renseigner `alt` de façon descriptive.

Les placeholders peuvent être régénérés avec :

```bash
npm run placeholders
```

## 7. Ajouter un preset (facultatif)

`config.js` contient `CLINIC_PRESETS`. Un preset hérite de la configuration
principale et surcharge l'identité, les couleurs et le contact. Le sélecteur est
désactivé dans `index.html` ; le décommenter pour une démonstration
multi-établissements.

## 8. Checklist avant mise en production

- [ ] Remplacer toutes les mentions `EXEMPLE` et les placeholders.
- [ ] Faire valider coordonnées, horaires, spécialités et agrément par la clinique.
- [ ] Remplacer les fiches praticiens de démonstration par les données officielles.
- [ ] Connecter le formulaire de contact et le parcours de rendez-vous à un backend.
- [ ] Renseigner `mapsEmbedUrl`, `whatsappNumber` et les liens légaux.
- [ ] Vérifier les contrastes, la navigation clavier et l'affichage mobile.
- [ ] Rédiger les mentions légales et la politique de confidentialité.
- [ ] Lancer `npm test` (smoke test) avant livraison.
