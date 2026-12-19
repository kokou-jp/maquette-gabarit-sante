# Architecture du gabarit santé

Le gabarit repose sur une séparation stricte entre **la présentation** (composants
réutilisables) et **les données propres à chaque établissement** (`config.js`,
`data.js`).

```
index.html                       Structure de la page (slots uniquement)
config.js                        QUI : identité, couleurs, contact, sections
data.js                          QUOI : spécialités, équipe, créneaux, textes
src/
  js/
    core.js                      État, utilitaires, thème, orchestration
    init.js                      Point d'entrée (DOMContentLoaded)
    components/                  Un fichier par composant de rendu
  styles/
    tailwind.config.js           Design system (lit les couleurs de config.js)
    design-system.css            Tokens CSS, focus, impression, accessibilité
assets/
  images/brand/                  Logo et déclinaisons
  images/placeholders/           Visuels de démonstration identifiés
  icons/                         Favicon et icônes
docs/                            Documentation du gabarit
scripts/                         Serveur local, smoke test, placeholders
legacy/                          Anciens exports conservés pour référence
```

## 1. Principe fondamental

Aucune donnée propre à une clinique (nom, téléphone, adresse, couleurs,
spécialités, médecins ou créneaux) n'est codée en dur dans les composants.
Chaque composant reçoit la configuration active et les données en paramètres :

```js
renderHeader(cfg, data);
renderBooking(cfg, data);
```

## 2. `config.js` — l'établissement

| Clé | Contenu |
| --- | --- |
| `id` | Identifiant technique (presets) |
| `identity` | Nom, nom court, ancienneté, badge, slogan, agrément, logo, favicon |
| `colors` | Couleurs de marque injectées dans Tailwind et les variables CSS |
| `contact` | Téléphones, urgences, WhatsApp, e-mail, adresse, Google Maps |
| `hours` | Horaires de consultation et de garde |
| `social` | Site officiel et réseaux |
| `hero` | Titres, description, CTA, carte d'urgence, image, cartes flottantes |
| `announcements` | Bandeau « proposition de refonte » et badge de pied de page |
| `sections` | Interrupteurs `true`/`false` de chaque section |

## 3. `data.js` — les contenus

- `navigation` : liens du menu principal.
- `specialties` : pôles médicaux (icône Lucide, image, description).
- `whyUs` : visuel d'environnement médical et arguments clés.
- `team` : fiches praticiens (`isExample: true` = donnée de démonstration).
- `booking` : libellés des 3 étapes, dates et créneaux indicatifs.
- `emergencyBanner`, `practicalInfo`, `contactSection`, `footer` : textes de sections.

`updateClinicData(patch)` permet de modifier le contenu à chaud sans réécrire
le fichier.

## 4. Composants de rendu

| Fichier | Fonction |
| --- | --- |
| `header.js` | `renderHeader` |
| `hero.js` | `renderHero` + carrousel (`heroCarouselGo/Next/Prev/Toggle`) |
| `specialties.js` | `renderSpecialties` |
| `why-us.js` | `renderWhyUs` |
| `team.js` | `renderTeam` |
| `booking.js` | `renderBooking`, `bookingGo`, `bookingNext`, `bookingReset` |
| `emergency-banner.js` | `renderEmergencyBanner` |
| `practical-info.js` | `renderPracticalInfo` |
| `contact.js` | `renderContact` |
| `footer.js` | `renderFooter` |
| `whatsapp-fab.js` | `renderWhatsappFab` |

`core.js` fournit l'état (`activeConfig`, `activeData`, `bookingState`), les
utilitaires (`esc`, `phoneHref`, `whatsappUrl`), le thème (`applyTheme`), le
scroll reveal (`initScrollReveal`) et l'orchestrateur `renderAll`.

## 5. Conventions

- **Échappement** : toute valeur injectée dans du HTML passe par `esc()`.
- **Événements** : pas de valeur métier interpolée dans un `onclick` ; on utilise
  `data-*` + `this.dataset`.
- **Images** : chemins relatifs à `index.html` (`assets/images/...`).
- **Accessibilité** : lien d'évitement, focus visible, contrastes, `aria-label`,
  navigation clavier, `prefers-reduced-motion`.
- **Données de démonstration** : toujours signalées (`EXEMPLE`, `isExample`,
  placeholders).
