// ============================================================
// Données de l'arbre généalogique — Famille Laure (CONSOLIDÉ)
// ------------------------------------------------------------
// ⚠️ Voir contexte.md avant toute modification :
// Règle d'or : ne rien écrire ici sans source citée dans `note`
// (confirmation explicite de l'utilisateur, ou ressource citée).
// En cas de doute → poser la question à l'utilisateur.
// ------------------------------------------------------------
// Champs d'une fiche :
//   metier        : métier / profession (optionnel, affiché sur la fiche)
//   liens         : [{titre, url}] — ex. page Wikipédia, publications, répertoires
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
      metier: 'Ingénieur',
      liens: [{ titre: 'Répertoire IESF — profil de Romain Laure', url: 'https://repertoire.iesf.fr/#profile/c9f9e5b12a7a15afef58545a45261594' }],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Lien IESF fourni par Romain, 13/12/2026. Née le 10/07/1991. Ingénieure, référencée au répertoire IESF. Prénoms complets à confirmer."
    },
    'loys': {
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      complet: 'Loÿs Alex André Marie Laure',
      naissance: 1992, deces: null,
      dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin ORL',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain (mêmes parents). Né le 22/11/1992. Médecin ORL. Thèse non retrouvée publiquement (recherche theses.fr infructueuse, 13/12/2026)."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null,
      dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin endocrinologue',
      liens: [
        { titre: 'Inserm U1185 Paris-Saclay — année 2022-2023 (travail de Cécilia Laure, endocrinologie)', url: 'https://www.inserm.u1185.universite-paris-saclay.fr/annee-2022-2023/' },
        { titre: 'ScienceDirect — « Histone déméthylase KDM1A et régulation épigénétique des fonctions du pancréas endocrine chez le rat »', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0003426623002639' }
      ],
      possiblement: true,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain (mêmes parents). Née le 23/06/1995. Médecin endocrinologue. Liens = publications trouvées en ligne (homonymie possible — à confirmer). Prénoms secondaires autrefois évoqués (Marie-Cécile / Catherine Françoise) : à confirmer."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null,
      dateNaissance: '26/11/1964',
      parents: null,
      metier: 'Médecin ophtalmologue',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain. Né le 26/11/1964. Ophtalmologue. Thèse non retrouvée publiquement (recherche theses.fr infructueuse, 13/12/2026)."
    },
    'florence': {
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      complet: 'Florence Boutroux (épouse Laure)',
      naissance: 1965, deces: null,
      dateNaissance: '10/07/1965',
      parents: null,
      metier: 'Médecin généraliste',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Mère de Romain, née le 10/07/1965. Nom de jeune fille Boutroux confirmé par Romain (13/12/2026), épouse Laure. Médecin généraliste."
    },
    'christophe-boutroux': {
      prenom: 'Christophe', nom: 'BOUTROUX', sexe: 'M',
      parents: null,
      metier: "Ingénieur (diplômé de l'Institut polytechnique de Grenoble — à confirmer)",
      liens: [{ titre: 'Répertoire IESF (accès restreint — RGPD)', url: 'https://repertoire.iesf.fr/' }],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Oncle de Romain, frère de Florence (parents : Pierre Boutroux × Françoise Etcheberry — à ajouter dans l'arbre consolidé). Ingénieur, référencé au répertoire IESF ; diplôme Grenoble INP d'après profil LinkedIn public (à confirmer)."
    }
  }
};
