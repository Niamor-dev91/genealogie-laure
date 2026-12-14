// ============================================================
// Données de l'arbre généalogique — Famille Laure (CONSOLIDÉ)
// ------------------------------------------------------------
// ⚠️ Voir contexte.md avant toute modification.
// Toutes les fiches ici sont validées par Romain (utilisateur),
// 13/12/2026 → confiance 100%.
// Site PUBLIC : personnes vivantes = généalogie seule (pas de
// métier, liens uniquement avec accord explicite de Romain).
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    // ===== Fratrie (Romain) =====
    'romain': {
      metier: 'Ingénieur (lien IESF, consentement Romain 13/12/2026)',
      prenom: 'Romain', nom: 'LAURE', sexe: 'F',
      naissance: 1991, deces: null, enVie: true, dateNaissance: '10/07/1991',
      parents: ['jean-christophe', 'florence'],
      liens: [{ titre: 'Répertoire IESF — profil de Romain Laure', url: 'https://repertoire.iesf.fr/#profile/c9f9e5b12a7a15afef58545a45261594' }],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Lien IESF publié avec l'accord explicite de Romain, 13/12/2026."
    },
    'loys': {
      metier: 'ORL (thèse DUMAS, consentement Romain 13/12/2026)',
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      naissance: 1992, deces: null, enVie: true, dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      liens: [
        { titre: 'Thèse de médecine (2021, Montpellier) — « Hypnoanalgésie en chirurgie cervico-faciale : étude rétrospective de 80 cas » (DUMAS)', url: 'https://dumas.ccsd.cnrs.fr/dumas-03468445' },
        { titre: 'PDF intégral de la thèse (DUMAS)', url: 'https://dumas.ccsd.cnrs.fr/dumas-03468445/document' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain (mêmes parents). Lien thèse publié avec l'accord explicite de Romain, 14/12/2026. Personne vivante : pas d'autre donnée (RGPD). (mêmes parents)."
    },
    'cecilia': {
      metier: 'Endocrinologue (publications, consentement Romain 13/12/2026)',
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null, enVie: true, dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      liens: [
        { titre: 'Inserm U1185 Paris-Saclay — travail de Cécilia Laure (2022-2023)', url: 'https://www.inserm.u1185.universite-paris-saclay.fr/annee-2022-2023/' },
        { titre: 'ScienceDirect — KDM1A et pancréas endocrine chez le rat (2023)', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0003426623002639' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain (mêmes parents). Liens publications publiés avec l'accord de Romain, 13/12/2026."
    },

    // ===== Parents =====
    'jean-christophe': {
      metier: 'Ophtalmologue (consentement Romain 14/12/2026)',
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null, enVie: true, dateNaissance: '26/11/1964',
      parents: ['bernard', 'catherine'],
      liens: [
        { titre: 'PubMed — Milazzo S, Turut P, Malthieu D, Laure JC. « Congenital pit of the optic disk in indocyanine green », J Fr Ophtalmol 1997 (PMID 9238474)', url: 'https://pubmed.ncbi.nlm.nih.gov/9238474/' },
        { titre: 'theses.fr — recherche « Laure Jean-Christophe » (aucune thèse retrouvée à ce nom ; thèse d’Amiens probablement uniquement dans le SUDOC)', url: 'https://theses.fr/?q=%22Laure%20Jean-Christophe%22' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain. Ophtalmologue. Thèse de médecine soutenue à Amiens (selon Romain, 14/12/2026) : NON retrouvée sur theses.fr (aucune personne/thèse « Jean-Christophe Laure » à Amiens en médecine) — piste SUDOC : thèse « Décollements de l’épithélium pigmentaire et angiographie au vert d’indocyanine » (Amiens, service Milazzo, ~1997, à confirmer). Publication retrouvée : J Fr Ophtalmol 1997 avec Milazzo S et al. (PMID 9238474). Liens ajoutés avec le consentement explicite de Romain (14/12/2026)."
    },
    'florence': {
      metier: 'Médecin généraliste (consentement Romain 14/12/2026)',
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      complet: 'Florence Boutroux (épouse Laure)',
      naissance: 1965, deces: null, enVie: true, dateNaissance: '10/07/1965',
      parents: ['pierre-boutroux', 'francoise'],
      liens: [
        { titre: 'theses.fr — thèse 1993AIX20063 : « Suivi des nodules froids thyroïdiens non opérés sur 107 cas » (Aix-Marseille 2, 1993, dir. Marc Heim)', url: 'https://theses.fr/1993AIX20063' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Mère de Romain. Née Boutroux, épouse Laure. Thèse de médecine soutenue en 1993 à la faculté de médecine de Marseille (Aix-Marseille 2), dir. Marc Heim, sur les nodules thyroïdiens — retrouvée sur theses.fr (1993AIX20063, auteure « BOUTROUX LAURE Florence »), 14/12/2026. Médecin généraliste (Aix-en-Provence). Lien thèse ajouté avec le consentement explicite de Romain (14/12/2026)."
    },

    // ===== Grands-parents =====
    'bernard': {
      prenom: 'Bernard', nom: 'LAURE', sexe: 'M',
      naissance: 1944, deces: null, enVie: true,
      parents: ['louis-mph', 'odette'],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Né en 1944."
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: 1943, deces: null, enVie: true,
      parents: ['andre', 'christiane'],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née en 1943."
    },
    'pierre-boutroux': {
      metier: 'Ingénieur d’essais aéronautique (IESF/Aerostories, consentement Romain 13/12/2026)',
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1932, deces: null, enVie: true,
      parents: ['louis-b', 'marie-daniel'],
      liens: [
        { titre: 'Répertoire IESF — profil de Pierre Boutroux', url: 'https://repertoire.iesf.fr/#profile/8961388d5906972a21eb8bf405f6933b' },
        { titre: 'Aerostories — PDF SE3210 / SA321 Super Frelon (ingénieur d’essais, 1er vol 07/04/1967)', url: 'http://aerostories2.free.fr/acrobat/helico/liron/heli_france/SE3210.pdf' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Né en 1932. Liens publiés avec l'accord explicite de Romain (petit-fils), 13/12/2026."
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1939, deces: null, enVie: true,
      parents: ['jean-e', 'marie-aimee'],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née en 1939."
    },

    // ===== Arrière-grands-parents =====
    'louis-mph': {
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      complet: 'Louis Marie Pierre Henri Laure',
      naissance: 1914, deces: 1988,
      dateNaissance: '01/09/1914', dateDeces: '28/05/1988', lieu: 'Marseille',
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Né 01/09/1914 à Marseille, mort 28/05/1988 (acte-deces.fr). Parents inconnus dans les ressources."
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      complet: 'Odette Marie Louise Rafoni',
      naissance: 1915, deces: 2010,
      dateNaissance: '12/05/1915', dateDeces: '21/07/2010',
      lieu: 'née à Pourrières (Var), décédée à Marseille 1er',
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026 + acte-deces.fr. Parents non consolidés (marqués « possiblement » dans l'hypothétique)."
    },
    'andre': {
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      naissance: 1921, deces: 1952,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANIER', sexe: 'F',
      naissance: 1922, deces: 2006,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'louis-b': {
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1893, deces: 1977,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'marie-daniel': {
      prenom: 'Marie Thérèse Anna', nom: 'DANIEL', sexe: 'F',
      naissance: 1901, deces: 1970,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'jean-e': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1906, deces: 1997,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    },
    'marie-aimee': {
      prenom: 'Marie-Aimée', nom: 'FAVRE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: null,
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026."
    }
  }
};
