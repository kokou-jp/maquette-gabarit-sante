# Design system

Le design system combine **Tailwind CSS** (CDN) et des tokens définis dans
`src/styles/tailwind.config.js` + `src/styles/design-system.css`.

## Couleurs

| Token | Rôle | Valeur par défaut |
| --- | --- | --- |
| `primary` | Bleu médical principal | `#1677C8` |
| `primary-deep` | Bleu profond (en-tête, pied de page) | `#123B65` |
| `turquoise` | Accent santé | `#20BFA9` |
| `surface` | Fond principal | `#FFFFFF` |
| `surface-tint` | Fond alterné | `#F4F8FC` |
| `on-surface` | Texte principal | `#1C2B3A` |
| `on-surface-variant` | Texte secondaire | `#526277` |
| `whatsapp` | Action WhatsApp | `#25D366` |

Les couleurs de marque sont lues depuis `config.js` au chargement. Elles sont
également exposées en variables CSS (`--clinic-primary`, etc.) pour les styles
non-Tailwind. Les tokens de surface optionnels (`primaryContainer`,
`secondaryContainer`, `outline`, `surfaceContainerHigh`, etc.) permettent à un
établissement d'affiner ses conteneurs sans toucher aux composants ; en leur
absence, les valeurs du gabarit sont utilisées.

## Typographie

Polices pilotées par `config.js` → `design.font` :

| Profil | Titres | Corps |
| --- | --- | --- |
| `medical` | Manrope | Inter |
| `editorial` | Fraunces | Inter |
| `warm` | DM Sans | DM Sans |
| `humanist` | Plus Jakarta Sans | DM Sans |

Échelle principale : `display-lg`, `headline-lg`, `headline-md`, `title-md`,
`body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`, `label-sm`. Les tailles
mobiles `*-mobile` complètent les grands titres.

## Espacements et rayons

- Espacements de section : `section-sm` (48 px) et `section-lg` (80 px).
- Gouttières : `gutter-xs` à `gutter-xl`.
- Rayons : `8px` (petit), `12px` (défaut), `16px` (large), `24px` (cartes),
  `9999px` (pilules).

## Composants UI réutilisables

Les motifs sont volontairement simples et répétés dans les composants :

- **Bouton primaire** : `bg-primary text-on-primary rounded-md`.
- **Bouton secondaire** : `bg-surface text-primary border border-outline`.
- **Bouton d'urgence** : `bg-primary-deep` + icône `text-turquoise`.
- **Carte** : `bg-surface border border-outline-variant rounded-2xl shadow-sm`.
- **Badge** : `rounded-full bg-primary-container text-on-primary-container`.
- **Champ de formulaire** : `rounded-md border border-outline px-4 py-2.5`.

## Accessibilité

- Lien d'évitement (`.skip-link`) vers `#main-content`.
- Focus visible uniforme (`:focus-visible`).
- Contrastes texte/fond issus de la palette.
- `prefers-reduced-motion` respecté.
- Attributs `aria-label`, `role="alert"` pour les erreurs, `alt` sur les images.
- Navigation mobile par bandeau défilable (pas de menu caché).

## Animations

### Profils visuels par établissement

`config.js` → `design` sélectionne les tokens sans modifier les composants :

- `radius` : `sharp` | `soft` | `round`
- `density` : `compact` | `confort` | `ample`
- `shadow` : `flat` | `soft` | `elevated` | `tinted` (ombres bleu/vert)
- `font` : `medical` | `editorial` | `warm` | `humanist`
- `hero` : `split` | `centered` | `showcase` (héro panoramique pleine largeur)
- `specialtyLayout` : `grid` (cartes verticales) | `list` (pôles en lignes)
- `mediaSide` : `left` | `right` (côté du visuel dans « La clinique »)

L'ordre des sections et l'affichage du bloc « Services & plateau technique » sont
pilotés par `config.js` → `sections.order` et `sections.services`.

### Carrousel du héro

- Contrôlé par `heroCarouselGo`, `heroCarouselNext`, `heroCarouselPrev`,
  `heroCarouselToggle`, `heroCarouselStart/Stop` (`src/js/components/hero.js`).
- Diapositives : `.hero-slide` / `.hero-slide.is-active` (fondu 700 ms).
- Pastilles : `.hero-dot` / `.hero-dot[aria-current="true"]`.
- Lecture automatique toutes les 6 s, mise en pause au survol, au focus clavier
  ou via le bouton pause/lecture. Désactivée si `prefers-reduced-motion`.

### Scroll reveal

- Attribut `data-reveal` sur un élément ; `initScrollReveal()` (`core.js`)
  observe les éléments avec `IntersectionObserver`.
- La classe `.js-reveal` est ajoutée au `<html>` uniquement si l'animation est
  possible : sans JavaScript, le contenu reste visible.
- Styles : `.js-reveal [data-reveal]` et `.is-visible` ; délai optionnel via
  `data-reveal-delay` ou la variable CSS `--reveal-delay`.
- Désactivé avec `prefers-reduced-motion: reduce` et à l'impression.

## Modifier le design system

1. Couleurs d'établissement : `config.js` → `colors`.
2. Typographie, échelles, rayons : `src/styles/tailwind.config.js`.
3. Styles globaux, focus, impression : `src/styles/design-system.css`.
