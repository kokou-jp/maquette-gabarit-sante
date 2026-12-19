# Gabarit Santé

Gabarit de site web médical **modulaire, responsive et réutilisable** pour
cliniques et établissements de santé. La maquette globale est construite autour
de la Clinique Sainte-Hélène (Lomé, Togo) et peut être adaptée à un autre
établissement en modifiant uniquement `config.js` et `data.js`.

> Maquette commerciale : les visuels, l'équipe et les créneaux marqués
> `EXEMPLE` sont des données de démonstration. Aucune donnée de patient n'est
> utilisée.

## Démarrage rapide

```bash
npm start          # serveur local : http://localhost:5173
npm test           # smoke test (rendu complet sans navigateur)
```

`index.html` peut aussi être ouvert directement dans un navigateur.
Un serveur local est recommandé pour la carte Google Maps.

Aucune dépendance npm n'est nécessaire : Tailwind, Lucide et les polices sont
chargés via CDN.

## Structure

```
index.html                  Maquette globale (slots de composants)
config.js                   Identité, couleurs, contact, horaires, sections
data.js                     Spécialités, équipe, rendez-vous, textes
package.json                Scripts de développement
assets/
  icons/                    Favicon et icônes
  images/brand/             Logo de l'établissement
  images/generated/         Photos d'illustration (voir CREDITS.md)
  images/placeholders/      Visuels de démonstration identifiés
docs/
  architecture.md           Fonctionnement modulaire
  personnalisation.md       Adapter le gabarit à une nouvelle clinique
  design-system.md          Tokens, typographie, composants UI
  donnees-et-sources.md     Informations vérifiées vs démonstration
legacy/                     Anciens exports conservés pour référence
screens/                    Emplacement pour les futurs écrans
scripts/
  serve.mjs                 Serveur statique local
  smoke-test.mjs            Test de rendu sans navigateur
  generate-placeholders.mjs Régénération des visuels de démonstration
src/
  js/
    core.js                 État, utilitaires, thème, renderAll
    init.js                 Point d'entrée
    components/             Un fichier par composant de rendu
  styles/
    tailwind.config.js      Design system
    design-system.css       Styles globaux et tokens CSS
```

## Fonctionnalités de la maquette

- Héro professionnel avec appel à l'action et bloc urgences.
- **Carrousel d'images** dans le héro (flèches, pastilles, pause/lecture,
  arrêt au survol et au focus, `prefers-reduced-motion`).
- **Scroll reveal** : apparition douce des sections au défilement
  (`IntersectionObserver`, contenu visible sans JavaScript).
- Présentation de la clinique et de ses arguments.
- Spécialités et services médicaux.
- Équipe médicale (fiches de démonstration).
- Prise de rendez-vous en **3 étapes** (spécialité → date/créneau → coordonnées)
  puis confirmation.
- Bandeau urgences 24h/24.
- Horaires et informations pratiques.
- Coordonnées, formulaire de contact, Google Maps.
- Boutons d'appel direct et WhatsApp.
- Pied de page complet.
- Navigation mobile et desktop, accessibilité clavier.

## Architecture configurable

| Fichier | Rôle |
| --- | --- |
| `config.js` | **QUI** est l'établissement : identité, couleurs, contact, sections |
| `data.js` | **QUOI** afficher : spécialités, équipe, créneaux, textes |
| `src/js/components/*` | **COMMENT** l'afficher : composants réutilisables |

Pour déployer chez une nouvelle clinique : voir
[`docs/personnalisation.md`](docs/personnalisation.md).

## Données et sources

Les informations officielles utilisées, les contenus de démonstration et les
données volontairement écartées sont listés dans
[`docs/donnees-et-sources.md`](docs/donnees-et-sources.md).

## Notes sur l'existant

- `legacy/` contient l'ancien export autonome et sa documentation d'origine.
  Il référence d'anciens visuels qui ne font plus partie du projet actif.
- `config.js` et `data.js` restent la source de vérité du gabarit actuel.
- `screens/` est réservé aux futurs écrans (maquettes secondaires).
