// ============================================================
// Données de l'arbre généalogique — Famille Laure (CONSOLIDÉ)
// ------------------------------------------------------------
// ⚠️ Voir contexte.md avant toute modification.
// Site PUBLIC : pour les personnes vivantes, on ne publie que la
// généalogie stricte (noms, dates, liens de parenté) — jamais de
// métier ni de liens personnels (RGPD).
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'F',
      naissance: 1991, deces: null, enVie: true, dateNaissance: '10/07/1991',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'loys': {
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      naissance: 1992, deces: null, enVie: true, dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain (mêmes parents)."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null, enVie: true, dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain (mêmes parents)."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null, enVie: true, dateNaissance: '26/11/1964',
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain."
    },
    'florence': {
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      complet: 'Florence Boutroux (épouse Laure)',
      naissance: 1965, deces: null, enVie: true, dateNaissance: '10/07/1965',
      parents: null,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Mère de Romain. Nom de jeune fille Boutroux, épouse Laure."
    }
  }
};
