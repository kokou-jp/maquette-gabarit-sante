# Architecture Modulaire & Personnalisable du Gabarit Santé

Ce projet repose sur une séparation stricte entre **la présentation (composants réutilisables)** et **les données propres à chaque établissement de santé** (`config.js` et `data.js`).

## 1. Principe fondamental

Aucune donnée propre à une clinique (nom, téléphone, adresse, couleurs, spécialités, médecins ou créneaux) n'est codée en dur dans les composants du gabarit (`screens/gabarit-modulaire/GabaritModulaire.html`).

Pour déployer le site pour un nouvel établissement (**ISIS**, **Bonne Espérance**, **Sainte-Hélène**, **Sainte Catherine**, **St KISITO**, etc.) :
1. Remplacer ou adapter **`config.js`** (identité, logo, couleurs, téléphone, WhatsApp, urgences, Google Maps, visibilité des sections).
2. Remplacer ou adapter **`data.js`** (spécialités, arguments, équipe médicale, créneaux de rendez-vous, textes de démonstration).
3. Conserver à l'identique le design system (`DESIGN.md`, `tailwind.config.js`), la structure des composants et la logique du parcours de rendez-vous.

## 2. Structure de `config.js`

- `identity` : `name`, `shortName`, `since`, `badge`, `slogan`, couleurs de logo.
- `colors` : `primary`, `primaryDeep`, `turquoise`, `surface`, `surfaceTint`, `textPrimary`, `textSecondary`, `whatsapp`.
- `contact` : `phones`, `emergencyPhone`, `whatsappNumber`, `whatsappMessage`, `email`, `address`, `mapsUrl`, `mapsEmbedUrl`.
- `hours` : `weekdays`, `saturday`, `guard`.
- `hero` : titres, description, libellés des boutons, carte d'urgence et cartes flottantes.
- `announcements` : bandeau *Proposition de refonte* et badge de pied de page.
- `sections` : interrupteurs booléens (`true`/`false`) pour activer ou masquer chaque bloc (`specialties`, `whyUs`, `team`, `booking`, `emergencyBanner`, `practicalInfo`, `contact`, `whatsappFab`).

## 3. Structure de `data.js`

- `navigation` : liens du menu principal.
- `specialties` : liste des pôles médicaux (icône Lucide, image, description).
- `whyUs` : visuel d'environnement médical et 4 arguments clés.
- `team` : fiches praticiens (avec marqueur `isExample` pour les profils de démonstration).
- `booking` : dates et créneaux horaires indicatifs (`EXEMPLE`).
- `practicalInfo`, `contactSection`, `footer` : libellés et notices de démonstration.

## 4. Composants pilotés par configuration

Le gabarit (`GabaritModulaire.html`) expose 11 fonctions de rendu indépendantes :
`renderHeader`, `renderHero`, `renderSpecialties`, `renderWhyUs`, `renderTeam`, `renderBooking`, `renderEmergencyBanner`, `renderPracticalInfo`, `renderContact`, `renderFooter` et `renderWhatsappFab`.
