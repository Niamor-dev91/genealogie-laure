// ============================================================
// Données de l'arbre généalogique — Famille Laure
// ------------------------------------------------------------
// Sources : Ressource/Gebea.png (arbre principal, lu en zoom)
//          + Ressource/genae2.pdf (fan chart, noms complets)
// ------------------------------------------------------------
// Chaque personne :
//   id        : identifiant unique
//   prenom    : prénom (affiché sur la carte)
//   nom       : nom de famille (null si non renseigné)
//   complet   : nom complet si connu (panneau de détail)
//   sexe      : 'M' | 'F'
//   naissance : année de naissance (null si inconnue)
//   deces     : année de décès (null si inconnue ou en vie)
//   enVie     : true si "En vie" sur la source
//   possiblement : true si la fiche est marquée "Possiblement" sur la source
//   parents   : [idPere, idMere] — null = inconnu
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    // ----- Génération 0 -----
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'M',
      naissance: 1991, deces: null, enVie: true,
      parents: ['jean-christophe', 'florence']
    },

    // ----- Génération 1 : parents -----
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1965, deces: null, enVie: true,
      parents: ['bernard', 'catherine']
    },
    'florence': {
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      naissance: 1965, deces: null, enVie: true,
      parents: ['pierre-boutroux', 'francoise']
    },

    // ----- Génération 2 : grands-parents -----
    'bernard': {
      prenom: 'Bernard', nom: 'LAURE', sexe: 'M',
      naissance: null, deces: null, enVie: true,
      parents: ['louis-mph', 'odette']
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: null, deces: null, enVie: true,
      parents: ['andre', 'christiane']
    },
    'pierre-boutroux': {
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1932, deces: null, enVie: true,
      parents: ['louis-b', 'marie-daniel']
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1939, deces: null, enVie: true,
      parents: ['jean-e', 'marie-aimee']
    },

    // ----- Génération 3 : arrière-grands-parents -----
    'louis-mph': {
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      complet: 'Louis Marie Pierre H. Laure',
      naissance: 1914, deces: 1988,
      parents: null
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      complet: 'Odette Marie Louise Rafoni',
      naissance: 1915, deces: 2010,
      parents: ['luc-antoine', 'adelaide']
    },
    'andre': {
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      naissance: 1921, deces: 1952,
      parents: ['emile', 'jeanne']
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANIER', sexe: 'F',
      naissance: 1922, deces: 2006,
      parents: null
    },
    'louis-b': {
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1893, deces: 1977,
      parents: ['leon-b', null]
    },
    'marie-daniel': {
      prenom: 'Marie Thérèse Anna', nom: 'DANIEL', sexe: 'F',
      naissance: 1901, deces: 1970,
      parents: null
    },
    'jean-e': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1906, deces: 1997,
      parents: null
    },
    'marie-aimee': {
      prenom: 'Marie-Aimée', nom: 'FAVRE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: ['madeleine', 'leon-favre']
    },

    // ----- Génération 4 : arrière-arrière-grands-parents -----
    'luc-antoine': {
      prenom: 'Luc-Antoine', nom: 'RAFONI', sexe: 'M',
      naissance: 1878, deces: 1931,
      parents: ['ange-pierre', 'marie-graziani'],
      possiblement: true
    },
    'adelaide': {
      prenom: 'Adélaïde M.', nom: 'DELAIR', sexe: 'F',
      complet: 'Adélaïde Marguerite Delair',
      naissance: 1882, deces: 1955,
      parents: ['viliat', 'jeannette'],
      possiblement: true
    },
    'emile': {
      prenom: 'Émile', nom: 'MARGUET', sexe: 'M',
      naissance: null, deces: null,
      parents: ['francois', 'esther']
    },
    'jeanne': {
      prenom: 'Jeanne', nom: 'MIHILLÈRE', sexe: 'F',
      naissance: null, deces: null,
      parents: null
    },
    'leon-b': {
      prenom: 'Léon', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1851, deces: 1921,
      parents: ['louis-a', 'suzanne-h-blanchard']
    },
    'madeleine': {
      prenom: 'Marie-Madeleine A.', nom: 'BERTHIER', sexe: 'F',
      naissance: 1876, deces: 1918,
      parents: null
    },
    'leon-favre': {
      prenom: 'Léon', nom: 'FAVRE', sexe: 'M',
      naissance: 1874, deces: 1941,
      parents: [null, 'marie-barras']
    },

    // ----- Génération 5 : 3 fois arrière-grands-parents -----
    'ange-pierre': {
      prenom: 'Ange Pierre', nom: 'RAFONI', sexe: 'M',
      naissance: 1854, deces: 1922,
      parents: null, possiblement: true
    },
    'marie-graziani': {
      prenom: 'Marie J. A.', nom: 'GRAZIANI', sexe: 'F',
      naissance: 1856, deces: 1883,
      parents: null, possiblement: true
    },
    'viliat': {
      prenom: 'Viliat', nom: 'DELAIR', sexe: 'M',
      naissance: 1852, deces: 1901,
      parents: null, possiblement: true
    },
    'jeannette': {
      prenom: 'Jeannette M.', nom: 'IBERTO', sexe: 'F',
      naissance: null, deces: 1889,
      parents: null, possiblement: true
    },
    'francois': {
      prenom: 'François', nom: 'MARGUET', sexe: 'M',
      naissance: null, deces: null,
      parents: null
    },
    'esther': {
      prenom: 'Esther', nom: 'COURBET', sexe: 'F',
      naissance: null, deces: null,
      parents: null
    },
    'louis-a': {
      prenom: 'Louis A.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1809, deces: null,
      parents: ['jean-b-1767', 'suzanne-m-lauze']
    },
    'suzanne-h-blanchard': {
      prenom: 'Suzanne H.', nom: 'BLANCHARD', sexe: 'F',
      naissance: 1821, deces: null,
      parents: [null, 'louise']
    },
    'marie-barras': {
      prenom: 'Marie', nom: 'BARRAS', sexe: 'F',
      naissance: 1844, deces: 1896,
      parents: [null, 'louise']
    },

    // ----- Génération 6 : 4 fois arrière-grands-parents -----
    'jean-b-1767': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1767, deces: 1839,
      parents: ['jean-b-1738', 'marguerite'],
      possiblement: true
    },
    'suzanne-m-lauze': {
      prenom: 'Suzanne M.', nom: 'LAUZE DE P.', sexe: 'F',
      naissance: 1774, deces: 1839,
      parents: ['claude-r', 'marie-valmalette']
    },
    'louise': {
      prenom: 'Louise', nom: 'LE BRUMENT', sexe: 'F',
      naissance: null, deces: 1889,
      parents: ['emmanuel', 'adelaide-duchesne']
    },
    'jean-b-1738': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1738, deces: 1817,
      parents: null, possiblement: true
    },
    'marguerite': {
      prenom: 'Marguerite', nom: 'BICHEBOIS', sexe: 'F',
      naissance: 1749, deces: 1808,
      parents: null, possiblement: true
    },
    'emmanuel': {
      prenom: 'Emmanuel M.', nom: 'LEBRUMENT', sexe: 'M',
      naissance: 1771, deces: 1847,
      parents: null,
      possiblement: true
    },
    'adelaide-duchesne': {
      prenom: 'Adélaïde H.', nom: 'DUCHESNE', sexe: 'F',
      naissance: 1779, deces: 1824,
      parents: ['pierre-f-duchesne', 'rose-e-perier']
    },
    'philippine': {
      prenom: 'Sainte Philippine', nom: 'DUCHESNE', sexe: 'F',
      naissance: null, deces: null,
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      possiblement: true,
      note: 'Sœur d\'Adélaïde H. Duchesne — probablement Sainte Philippine Duchesne (1769-1852), à vérifier'
    },

    // ----- Génération 7 : 5 fois arrière-grands-parents (haut de la source) -----
    'claude-r': {
      prenom: 'Claude R.', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1747, deces: 1793,
      parents: ['pierre-lauze', 'marie-rose']
    },
    'marie-valmalette': {
      prenom: 'Marie A.', nom: 'VALMALETTE', sexe: 'F',
      naissance: 1746, deces: null,
      parents: null
    },
    'pierre-lauze': {
      prenom: 'Pierre', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1710, deces: null,
      parents: null
    },
    'marie-rose': {
      prenom: 'Marie-Rose', nom: "d'ESTIENNE", sexe: 'F',
      naissance: null, deces: null,
      parents: null
    },
    'pierre-f-duchesne': {
      prenom: 'Pierre F.', nom: 'DUCHESNE', sexe: 'M',
      naissance: 1743, deces: 1814,
      parents: null
    },
    'rose-e-perier': {
      prenom: 'Rose E.', nom: 'PÉRIER', sexe: 'F',
      naissance: 1748, deces: 1797,
      parents: null
    }
  }
};
