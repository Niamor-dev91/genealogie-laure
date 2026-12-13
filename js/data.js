// ============================================================
// Données de l'arbre généalogique — Famille Laure
// ------------------------------------------------------------
// RÈGLE (voir contexte.md) : toute fiche doit citer sa source
// dans `note`. En cas de doute → poser la question à
// l'utilisateur avant d'écrire. Mieux vaut "Inconnu" qu'un lien faux.
// ------------------------------------------------------------
// Champs d'une fiche :
//   metier        : métier / profession (optionnel, affiché sur la fiche)
//   liens         : [{titre, url}] — ex. page Wikipédia, publications
//   dateNaissance : date complète JJ/MM/AAAA si connue (optionnel)
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'F',
      complet: 'Romain Bernard Pierre Louis Christophe Laure',
      naissance: 1991, deces: null, enVie: true,
      dateNaissance: '10/07/1991',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née le 10/07/1991. Prénoms complets à confirmer."
    },
    'loys': {
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      complet: 'Loÿs Alex André Marie Laure',
      naissance: 1992, deces: null,
      dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain (mêmes parents). Né le 22/11/1992."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null,
      dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain (mêmes parents). Née le 23/06/1995. Prénoms secondaires autrefois évoqués (Marie-Cécile / Catherine Françoise) : à confirmer."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null,
      dateNaissance: '26/11/1964',
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain. Né le 26/11/1964."
    },
    'florence': {
      prenom: 'Florence', nom: 'LAURE', sexe: 'F',
      naissance: 1965, deces: null,
      dateNaissance: '10/07/1965',
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026 : « Florence Laure », mère de Romain, née le 10/07/1965. L'image Ressource/Gebea.png indique « Boutroux » — à vérifier."
    }
  }
};
