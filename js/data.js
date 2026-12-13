// ============================================================
// Données de l'arbre généalogique — extraites de Ressource/Gebea.png
// ------------------------------------------------------------
// Chaque personne :
//   id        : identifiant unique
//   prenom    : prénom
//   nom       : nom de famille (null si non renseigné sur la source)
//   sexe      : 'M' | 'F'
//   naissance : année de naissance (null si inconnue)
//   deces     : année de décès (null si inconnue ou en vie)
//   enVie     : true si "En vie" sur la source
//   possiblement : true si la fiche est marquée "Possiblement" sur la source
//   parents   : [idPere, idMere] — null = inconnu
//   lienIncertain : true si le raccordement à l'arbre est à vérifier
//   note      : commentaire libre
// Les personnes de `aRaccorder` sont présentes sur la source mais
// leur branche n'est pas encore reliée à l'arbre principal.
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure',

  personnes: {
    // ----- Génération 0 -----
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'M',
      naissance: 1991, deces: null, enVie: true,
      parents: ['jean-charles', 'florence']
    },

    // ----- Génération 1 : parents -----
    'jean-charles': {
      prenom: 'Jean-Charles', nom: 'LAURE', sexe: 'M',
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
      parents: ['louis-mp', 'odette']
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: null, deces: null, enVie: true,
      parents: ['andre', 'christiane']
    },
    'pierre-boutroux': {
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1922, deces: null, enVie: false,
      parents: ['louis-b', 'marie-ta'],
      note: 'Année de décès non renseignée sur la source'
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1929, deces: null, enVie: true,
      parents: ['jean-e', 'marie-almee']
    },

    // ----- Génération 3 : arrière-grands-parents -----
    'louis-mp': {
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      naissance: 1914, deces: 1968,
      parents: null
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      naissance: 1915, deces: 2010,
      parents: ['luc-antoine', 'adelaide']
    },
    'andre': {
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      naissance: 1921, deces: 1952,
      parents: ['emile', 'jeanne']
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANDIN', sexe: 'F',
      naissance: 1922, deces: 2006,
      parents: null
    },
    'louis-b': {
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1890, deces: 1977,
      parents: ['leon-b', null]
    },
    'marie-ta': {
      prenom: 'Marie', nom: 'T. A.', sexe: 'F',
      naissance: 1901, deces: 1970,
      parents: ['louis-a', 'suzanne-blanchard'],
      lienIncertain: true,
      note: 'Nom de famille non renseigné sur la source'
    },
    'jean-e': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1905, deces: 1997,
      parents: null
    },
    'marie-almee': {
      prenom: 'Marie-Almée', nom: 'FAURE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: ['madeleine', 'leon-favre']
    },

    // ----- Génération 4 : arrière-arrière-grands-parents -----
    'luc-antoine': {
      prenom: 'Luc-Antoine', nom: 'RAFONI', sexe: 'M',
      naissance: 1878, deces: 1931,
      parents: ['ange-pierre', 'marie-graziani'],
      lienIncertain: true
    },
    'adelaide': {
      prenom: 'Adélaïde M.', nom: 'DELAIR', sexe: 'F',
      naissance: 1882, deces: 1955,
      parents: ['villiat', 'jeannette'],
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
      naissance: 1891, deces: 1921,
      parents: null
    },
    'madeleine': {
      prenom: 'Madeleine A.', nom: 'BERTHIER', sexe: 'F',
      naissance: 1879, deces: 1918,
      parents: [null, 'marie-bartas']
    },
    'leon-favre': {
      prenom: 'Léon', nom: 'FAVRE', sexe: 'M',
      naissance: 1874, deces: 1941,
      parents: null
    },

    // ----- Génération 5 : 3 fois arrière-grands-parents -----
    'ange-pierre': {
      prenom: 'Ange Pierre', nom: 'RAFONI', sexe: 'M',
      naissance: 1894, deces: 1922,
      parents: null, possiblement: true
    },
    'marie-graziani': {
      prenom: 'Marie J. A.', nom: 'GRAZIANI', sexe: 'F',
      naissance: 1895, deces: 1903,
      parents: null, possiblement: true
    },
    'villiat': {
      prenom: 'Villiat', nom: 'DELAIR', sexe: 'M',
      naissance: 1852, deces: 1931,
      parents: null, possiblement: true
    },
    'jeannette': {
      prenom: 'Jeannette M.', nom: 'BENTO', sexe: 'F',
      naissance: 1868, deces: null,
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
      naissance: 1890, deces: null,
      parents: null
    },
    'suzanne-blanchard': {
      prenom: 'Suzanne H.', nom: 'BLANCHARD', sexe: 'F',
      naissance: 1927, deces: null,
      parents: null
    },
    'marie-bartas': {
      prenom: 'Marie', nom: 'BARTAS', sexe: 'F',
      naissance: 1844, deces: 1895,
      parents: null
    },

    // ----- Branches du haut de la source : à raccorder -----
    'pierre-lauze': {
      prenom: 'Pierre', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1710, deces: null, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'marie-rose': {
      prenom: 'Marie-Rose', nom: "d'ESTIENNE", sexe: 'F',
      naissance: 1719, deces: null, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'pierre-f': {
      prenom: 'Pierre F.', nom: 'P.', sexe: 'M',
      naissance: 1743, deces: 1814, parents: null,
      note: 'Nom partiel sur la source — branche à raccorder'
    },
    'rose-e': {
      prenom: 'Rose E.', nom: 'P.', sexe: 'F',
      naissance: 1748, deces: 1797, parents: null,
      note: 'Nom partiel sur la source — branche à raccorder'
    },
    'claude-r': {
      prenom: 'Claude R.', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1742, deces: 1793, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'marie-valmalette': {
      prenom: 'Marie A.', nom: 'VALMALETTE', sexe: 'F',
      naissance: 1745, deces: null, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'jean-b-boutroux': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1767, deces: 1839, parents: null, possiblement: true,
      note: 'Branche à raccorder (haut de la source)'
    },
    'marguerite': {
      prenom: 'Marguerite', nom: 'BICHET…', sexe: 'F',
      naissance: 1769, deces: 1819, parents: null, possiblement: true,
      note: 'Nom partiel sur la source — branche à raccorder'
    },
    'jean-b': {
      prenom: 'Jean B.', nom: null, sexe: 'M',
      naissance: 1767, deces: 1839, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'suzanne-m': {
      prenom: 'Suzanne M.', nom: null, sexe: 'F',
      naissance: 1774, deces: 1839, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'emmanuel': {
      prenom: 'Emmanuel M.', nom: 'LE…', sexe: 'M',
      naissance: 1771, deces: 1847, parents: null, possiblement: true,
      note: 'Nom partiel sur la source — branche à raccorder'
    },
    'adelaide-duchesne': {
      prenom: 'Adélaïde H.', nom: 'DUCHESNE', sexe: 'F',
      naissance: 1779, deces: 1824, parents: null,
      note: 'Branche à raccorder (haut de la source)'
    },
    'louise': {
      prenom: 'Louise', nom: 'LE BRUMENT', sexe: 'F',
      naissance: null, deces: 1889, parents: null,
      note: 'Née avant 1889 — branche à raccorder (haut de la source)'
    }
  },

  // Personnes présentes sur la source mais dont la branche n'est pas
  // encore reliée à l'arbre principal (calculé aussi automatiquement :
  // toute personne non atteinte en partant de la racine).
  aRaccorder: [
    'pierre-lauze', 'marie-rose', 'pierre-f', 'rose-e',
    'claude-r', 'marie-valmalette',
    'jean-b-boutroux', 'marguerite', 'jean-b', 'suzanne-m',
    'emmanuel', 'adelaide-duchesne', 'louise'
  ]
};
