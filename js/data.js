// ============================================================
// Données de l'arbre généalogique — Famille Laure
// ------------------------------------------------------------
// RÈGLE (voir contexte.md) : toute fiche doit citer sa source
// dans `note`. En cas de doute → poser la question à
// l'utilisateur avant d'écrire. Mieux vaut "Inconnu" qu'un lien faux.
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'M',
      complet: 'Romain Bernard Pierre Louis Christophe Laure',
      naissance: null, deces: null, enVie: true,
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Prénoms complets à confirmer."
    },
    'lois': {
      prenom: 'Loïs', nom: 'LAURE', sexe: 'M',
      complet: 'Loïs S. Louis André Laure (à confirmer)',
      naissance: null, deces: null,
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain. Orthographe « Loïs » (tréma) confirmée. Autres prénoms à confirmer."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: null, deces: null,
      parents: ['jean-christophe', 'florence'],
      possiblement: true,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain. Prénoms possibles : Marie-Cécile / Catherine Françoise — à confirmer. Nom de famille Laure — à confirmer."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: null, deces: null,
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain."
    },
    'florence': {
      prenom: 'Florence', nom: 'LAURE', sexe: 'F',
      naissance: null, deces: null,
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026 : « Florence Laure ». La mère de Romain. (L'image Ressource/Gebea.png indique « Boutroux » — à vérifier.)"
    }
  }
};
