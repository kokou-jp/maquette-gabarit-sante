# Données et sources

Ce document distingue **les informations vérifiées** de **contenus de
démonstration**, conformément à la règle : ne pas inventer de données
médicales, de statistiques, de témoignages ou d'informations officielles.

Source principale : site officiel de la Clinique Sainte-Hélène,
<https://www.cliniquesaintehelene.com/> (consulté le 19 décembre 2026).

## 1. Informations vérifiées sur le site officiel

| Information | Valeur reprise |
| --- | --- |
| Nom | Clinique Sainte-Hélène |
| Ouverture | Février 1984 |
| Adresse | 03, Rue Sédomé, Tokoin Doulassamé, Lomé (Togo) |
| Téléphones principaux | +228 22 21 65 39 · +228 92 18 57 04 |
| WhatsApp | +228 90 08 54 49 |
| E-mail | contact@cliniquesaintehelene.com |
| Horaires | Lun–Ven 08h30–18h30 · Sam 08h30–13h00 · garde samedi après-midi, dimanche et jours fériés |
| Urgences | Accueil 24h/24 et 7j/7 |
| Pôles | Pédiatrie · Médecine générale · Gynécologie-obstétrique · Centre d'examens · Soins d'accompagnement |
| Agrément | N° 376/2022/MSHPAUS/CAB/SG/DGAS/DESR/DSREP |

Le site officiel mentionne également d'autres numéros (90 08 54 49, 91 44 02 24,
91 92 28 56 selon les pages), des services (hospitalisation, chirurgie,
circoncision, échographie, électrocardiogramme, radiographie, laboratoire…) et
une capacité d'hospitalisation. Ces éléments ne sont pas tous affichés dans la
maquette : ils doivent être confirmés par l'établissement avant publication.

## 2. Contenus de démonstration (à remplacer)

| Élément | Emplacement | Marqueur |
| --- | --- | --- |
| Fiches praticiens (noms, rôles, disponibilités, portraits) | `data.js` → `team.members` | `isExample: true` + badge « EXEMPLE » |
| Dates et créneaux de rendez-vous | `data.js` → `booking` | mention « EXEMPLE » |
| Visuels du héro, des spécialités et de l'équipe | `assets/images/generated/` | photos d'illustration sous licence libre, **non officielles** (voir `assets/images/CREDITS.md`) |
| Coordonnées des presets ISIS, Bonne Espérance, Sainte Catherine, St KISITO | `config.js` → `CLINIC_PRESETS` | suffixe « (EXEMPLE) » |
| Textes éditoriaux du héro et des arguments | `config.js`, `data.js` | à faire valider par la clinique |
| Pôles de ISIS et Bonne Espérance | `prospect/*/data.js` → `specialties` | mention « EXEMPLE » dans `specialtiesSection.description`, à valider avec chaque établissement |

Les informations vérifiées ci-dessus (agrément, site officiel, services et
pôles) ne concernent que la **Clinique Sainte-Hélène**. Les configurations
d'ISIS et de Bonne Espérance ne reprennent plus son agrément, son site web
ni sa liste de services (`sections.services: false`) ; leurs horaires,
coordonnées et modalités de garde sont à confirmer avec chaque clinique.

## 3. Éléments volontairement non repris

- **Statistiques et compteurs** non contextualisés.
- **Indicateurs de qualité** en pourcentage publiés sur le site, faute de
  méthodologie et de période vérifiables.
- **Témoignages** et noms de patients ou de proches.
- **Noms, photos et données personnelles** de praticiens réels sans
  validation de l'établissement.
- **Logos d'assureurs partenaires** (droits d'usage).
- **Actualités** : aucune annonce n'est inventée ; seules les actualités
  officielles fournies par l'établissement doivent être ajoutées.
- Toute donnée médicale ou personnelle de patient.

## 4. Confidentialité

Le parcours de rendez-vous est une **simulation** : les champs saisis restent en
mémoire dans la page et ne sont ni envoyés ni enregistrés. Le formulaire de
contact est non fonctionnel. Une mise en production devra prévoir un backend,
un consentement explicite et une politique de confidentialité adaptée à la
réglementation applicable.

## 5. Mise à jour

Lorsqu'une information change chez la clinique, la corriger dans `config.js`
ou `data.js` puis mettre à jour ce document. En cas de doute, ne pas publier :
signaler la question à l'établissement.
