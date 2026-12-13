// ============================================================
// ARBRE HYPOTHÉTIQUE — Famille Laure
// ------------------------------------------------------------
// Construit à partir de :
//   - Ressource/Gebea.png  (arbre source, lu en zoom)
//   - Ressource/genae2.pdf  (fan chart, noms complets)
//   - confirmations orales de Romain (utilisateur), 13/12/2026
//   - recherches Internet publiques (URL citées dans `note`)
// Toute fiche incertaine a `possiblement: true` + sa source dans `note`.
// Règles : voir contexte.md. Ne JAMAIS inventer : mieux vaut "Inconnu".
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure — arbre hypothétique',

  personnes: {
    // ===== Consolidé avec Romain (13/12/2026) =====
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'F',
      complet: 'Romain Bernard Pierre Louis Christophe Laure',
      naissance: 1991, deces: null, enVie: true, dateNaissance: '10/07/1991',
      parents: ['jean-christophe', 'florence'],
      metier: 'Ingénieur',
      liens: [{ titre: 'Répertoire IESF — profil de Romain Laure', url: 'https://repertoire.iesf.fr/#profile/c9f9e5b12a7a15afef58545a45261594' }],
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Lien IESF fourni par Romain, 13/12/2026. Ingénieure, référencée au répertoire IESF."
    },
    'loys': {
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      complet: 'Loÿs Alex André Marie Laure',
      naissance: 1992, deces: null, dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin ORL',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain. Médecin ORL. Thèse non retrouvée publiquement (13/12/2026)."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null, dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin endocrinologue',
      liens: [
        { titre: 'Inserm U1185 Paris-Saclay — année 2022-2023 (travail de Cécilia Laure)', url: 'https://www.inserm.u1185.universite-paris-saclay.fr/annee-2022-2023/' },
        { titre: 'ScienceDirect — KDM1A et pancréas endocrine chez le rat', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0003426623002639' }
      ],
      possiblement: true,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain. Médecin endocrinologue. Liens = publications en ligne (homonymie possible — à confirmer)."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null, dateNaissance: '26/11/1964',
      parents: ['bernard', 'catherine'],
      metier: 'Médecin ophtalmologue',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain, ophtalmologue. Parents d'après Ressource/Gebea.png + genae2.pdf."
    },
    'florence': {
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      complet: 'Florence Boutroux (épouse Laure)',
      naissance: 1965, deces: null, dateNaissance: '10/07/1965',
      parents: ['pierre-boutroux', 'francoise'],
      metier: 'Médecin généraliste',
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née 10/07/1965. Nom de jeune fille Boutroux confirmé par Romain (image Gebea.png + genae2.pdf indiquent Boutroux), épouse Laure. Médecin généraliste. Parents d'après Gebea.png + genae2.pdf."
    },

    // ===== Grands-parents (Gebea.png + genae2.pdf) =====
    'bernard': {
      prenom: 'Bernard', nom: 'LAURE', sexe: 'M',
      naissance: null, deces: null, enVie: true,
      parents: ['louis-mph', 'odette'],
      note: "Source : Ressource/Gebea.png + Ressource/genae2.pdf."
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: null, deces: null, enVie: true,
      parents: ['andre', 'christiane'],
      note: "Source : Ressource/Gebea.png + Ressource/genae2.pdf."
    },
    'pierre-boutroux': {
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1932, deces: null, enVie: true,
      parents: ['louis-b', 'marie-daniel'],
      metier: 'Ingénieur',
      liens: [{ titre: 'Répertoire IESF (accès restreint — RGPD)', url: 'https://repertoire.iesf.fr/' }],
      note: "Source : Ressource/Gebea.png (1932, en vie) + genae2.pdf. Ingénieur, référencé au répertoire IESF (confirmation de Romain, 13/12/2026)."
    },
    'christophe-boutroux': {
      prenom: 'Christophe', nom: 'BOUTROUX', sexe: 'M',
      parents: ['pierre-boutroux', 'francoise'],
      metier: "Ingénieur (diplômé de l'Institut polytechnique de Grenoble — à confirmer)",
      liens: [{ titre: 'Répertoire IESF (accès restreint — RGPD)', url: 'https://repertoire.iesf.fr/' }],
      possiblement: true,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Oncle de Romain, frère de Florence Boutroux (mêmes parents d'après Gebea.png). Ingénieur, référencé au répertoire IESF ; diplôme Grenoble INP d'après profil LinkedIn public (à confirmer)."
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1939, deces: null, enVie: true,
      parents: ['jean-e', 'marie-aimee'],
      note: "Source : Ressource/Gebea.png + genae2.pdf (1939, en vie)."
    },

    // ===== Arrière-grands-parents (Gebea.png + genae2.pdf) =====
    'louis-mph': {
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      complet: 'Louis Marie Pierre H. Laure',
      naissance: 1914, deces: 1988,
      parents: null,
      note: "Source : Ressource/Gebea.png (1914-1988) ; genae2.pdf indique 1968 — à vérifier."
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      complet: 'Odette Marie Louise Rafoni',
      naissance: 1915, deces: 2010,
      parents: ['luc-antoine', 'adelaide'],
      note: "Source : Ressource/Gebea.png + genae2.pdf."
    },
    'andre': {
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      naissance: 1921, deces: 1952,
      parents: ['emile', 'jeanne'],
      note: "Source : Ressource/Gebea.png + genae2.pdf."
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANIER', sexe: 'F',
      naissance: 1922, deces: 2006,
      parents: null,
      note: "Source : Ressource/Gebea.png (Granier) ; genae2.pdf indique « Grandin » — à vérifier."
    },
    'louis-b': {
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1893, deces: 1977,
      parents: ['leon-b', null],
      note: "Source : Ressource/Gebea.png (1893-1977). Fils de Léon Boutroux (chimiste) selon Wikipédia — homonymie à confirmer."
    },
    'marie-daniel': {
      prenom: 'Marie Thérèse Anna', nom: 'DANIEL', sexe: 'F',
      naissance: 1901, deces: 1970,
      parents: null,
      note: "Source : genae2.pdf (nom complet) + Ressource/Gebea.png (« Marie T. A. »)."
    },
    'jean-e': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1906, deces: 1997,
      parents: null,
      note: "Source : Ressource/Gebea.png + genae2.pdf (1906-1997)."
    },
    'marie-aimee': {
      prenom: 'Marie-Aimée', nom: 'FAVRE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: ['madeleine', 'leon-favre'],
      note: "Source : Ressource/Gebea.png + genae2.pdf ; lien avec Madeleine Berthier + Léon Favre confirmé oralement par Romain, 13/12/2026."
    },

    // ===== Arrière-arrière-grands-parents =====
    'luc-antoine': {
      prenom: 'Luc-Antoine', nom: 'RAFONI', sexe: 'M',
      naissance: 1878, deces: 1931,
      parents: ['ange-pierre', 'marie-graziani'],
      possiblement: true,
      note: "Source : Ressource/Gebea.png (lien marqué « Possiblement »)."
    },
    'adelaide': {
      prenom: 'Adélaïde M.', nom: 'DELAIR', sexe: 'F',
      complet: 'Adélaïde Marguerite Delair',
      naissance: 1882, deces: 1955,
      parents: ['viliat', 'jeannette'],
      possiblement: true,
      note: "Source : Ressource/Gebea.png (lien marqué « Possiblement »)."
    },
    'emile': {
      prenom: 'Émile', nom: 'MARGUET', sexe: 'M',
      parents: ['francois', 'esther'],
      note: "Source : Ressource/Gebea.png."
    },
    'jeanne': {
      prenom: 'Jeanne', nom: 'MIHILLÈRE', sexe: 'F',
      parents: null,
      note: "Source : Ressource/Gebea.png + genae2.pdf."
    },
    'leon-b': {
      prenom: 'Léon', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1851, deces: 1921,
      parents: ['louis-a', 'suzanne-h-blanchard'],
      possiblement: true,
      metier: 'Chimiste, professeur à Besançon',
      liens: [{ titre: 'Wikipédia — Léon Boutroux', url: 'https://fr.wikipedia.org/wiki/L%C3%A9on_Boutroux' }],
      note: "Source : Ressource/Gebea.png (1851-1921). Identification avec le chimiste Léon Boutroux (frère d'Émile Boutroux, père de Louis Boutroux médecin) d'après Wikipédia — homonymie à confirmer. Son père Louis Adrien Boutroux ≈ « Louis A. Boutroux » de l'image."
    },
    'madeleine': {
      prenom: 'Marie-Madeleine A.', nom: 'BERTHIER', sexe: 'F',
      naissance: 1876, deces: 1918,
      parents: null,
      note: "Source : Ressource/Gebea.png. Mariée à Léon Favre (confirmation orale de Romain, 13/12/2026)."
    },
    'leon-favre': {
      prenom: 'Léon', nom: 'FAVRE', sexe: 'M',
      naissance: 1874, deces: 1941,
      parents: [null, 'marie-barras'],
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Marie Barras = mère de Léon Favre)."
    },

    // ===== 3 fois arrière-grands-parents =====
    'ange-pierre': {
      prenom: 'Ange Pierre', nom: 'RAFONI', sexe: 'M',
      naissance: 1854, deces: 1922,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'marie-graziani': {
      prenom: 'Marie J. A.', nom: 'GRAZIANI', sexe: 'F',
      naissance: 1856, deces: 1883,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'viliat': {
      prenom: 'Viliat', nom: 'DELAIR', sexe: 'M',
      naissance: 1852, deces: 1901,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'jeannette': {
      prenom: 'Jeannette M.', nom: 'IBERTO', sexe: 'F',
      naissance: null, deces: 1889,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'francois': {
      prenom: 'François', nom: 'MARGUET', sexe: 'M',
      parents: null,
      note: "Source : Ressource/Gebea.png."
    },
    'esther': {
      prenom: 'Esther', nom: 'COURBET', sexe: 'F',
      parents: null,
      note: "Source : Ressource/Gebea.png."
    },
    'louis-a': {
      prenom: 'Louis A.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1809, deces: null,
      parents: ['jean-b-1767', 'suzanne-m-lauze'],
      note: "Source : Ressource/Gebea.png. ≈ Louis Adrien Boutroux, fonctionnaire de l'octroi, père d'Émile et Léon Boutroux selon Wikipédia — à confirmer."
    },
    'suzanne-h-blanchard': {
      prenom: 'Suzanne H.', nom: 'BLANCHARD', sexe: 'F',
      naissance: 1821, deces: null,
      parents: null,
      note: "Source : Ressource/Gebea.png. Aucun lien avec Louise Le Brument — infirmé par Romain, 13/12/2026. Parents inconnus."
    },
    'marie-barras': {
      prenom: 'Marie', nom: 'BARRAS', sexe: 'F',
      naissance: 1844, deces: 1896,
      parents: [null, 'louise'],
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Louise Le Brument = mère de Marie Barras)."
    },

    // ===== 4 fois arrière-grands-parents =====
    'jean-b-1767': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1767, deces: 1839,
      parents: ['jean-b-1738', 'marguerite'],
      possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'suzanne-m-lauze': {
      prenom: 'Suzanne M.', nom: 'LAUZE DE P.', sexe: 'F',
      naissance: 1774, deces: 1839,
      parents: ['claude-r', 'marie-valmalette'],
      note: "Source : Ressource/Gebea.png."
    },
    'louise': {
      prenom: 'Louise', nom: 'LE BRUMENT', sexe: 'F',
      naissance: null, deces: 1889,
      parents: ['emmanuel', 'adelaide-duchesne'],
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Adélaïde H. Duchesne = mère de Louise)."
    },
    'jean-b-1738': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1738, deces: 1817,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'marguerite': {
      prenom: 'Marguerite', nom: 'BICHEBOIS', sexe: 'F',
      naissance: 1749, deces: 1808,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'emmanuel': {
      prenom: 'Emmanuel M.', nom: 'LEBRUMENT', sexe: 'M',
      naissance: 1771, deces: 1847,
      parents: null, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche Internet : aucune source publique trouvée."
    },
    'adelaide-duchesne': {
      prenom: 'Adélaïde H.', nom: 'DUCHESNE', sexe: 'F',
      naissance: 1779, deces: 1824,
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      possiblement: true,
      note: "Source : Ressource/Gebea.png. Sœur de sainte Philippine Duchesne selon Wikipédia/Geneanet publics — à confirmer par les actes."
    },

    // ===== 5 fois arrière-grands-parents (haut de la source) =====
    'claude-r': {
      prenom: 'Claude R.', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1747, deces: 1793,
      parents: ['pierre-lauze', 'marie-rose'],
      possiblement: true,
      liens: [{ titre: 'BnF Data — Claude Romain Lauze de Perret (1747-1793)', url: 'https://data.bnf.fr/fr/ark:/12148/cb121855345' }],
      note: "Source : Ressource/Gebea.png. ≈ Claude Romain Lauze de Perret (1747-1793), auteur (BnF) — identification d'après dates/nom, à confirmer."
    },
    'marie-valmalette': {
      prenom: 'Marie A.', nom: 'VALMALETTE', sexe: 'F',
      naissance: 1746, deces: null,
      parents: null,
      note: "Source : Ressource/Gebea.png."
    },
    'pierre-lauze': {
      prenom: 'Pierre', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1710, deces: null,
      parents: null,
      note: "Source : Ressource/Gebea.png."
    },
    'marie-rose': {
      prenom: 'Marie-Rose', nom: "d'ESTIENNE", sexe: 'F',
      parents: null,
      note: "Source : Ressource/Gebea.png."
    },
    'pierre-f-duchesne': {
      prenom: 'Pierre F.', nom: 'DUCHESNE', sexe: 'M',
      complet: 'Pierre-François Duchesne (06/10/1743 Romans – 31/03/1814 Grenoble), avocat au Parlement du Dauphiné',
      naissance: 1743, deces: 1814,
      parents: null,
      liens: [{ titre: 'Wikipédia — Pierre-François Duchesne', url: 'https://fr.wikipedia.org/wiki/Pierre-Fran%C3%A7ois_Duchesne' }],
      note: "Source : Ressource/Gebea.png (1743-1814). Identification avec l'avocat grenoblois d'après dates + noms (Wikipédia) — à confirmer."
    },
    'rose-e-perier': {
      prenom: 'Rose E.', nom: 'PÉRIER', sexe: 'F',
      complet: 'Rose-Euphrasine Périer',
      naissance: 1748, deces: 1797,
      parents: null,
      note: "Source : Ressource/Gebea.png (1748-1797). ≈ Rose-Euphrasine Périer, épouse de Pierre-François Duchesne (Wikipédia) — à confirmer."
    },
    'philippine': {
      prenom: 'Rose-Philippine (sainte Philippine)', nom: 'DUCHESNE', sexe: 'F',
      complet: 'Sainte Rose-Philippine Duchesne (29/08/1769 Grenoble – 18/04/1852 Saint-Charles, Missouri, USA)',
      naissance: 1769, deces: 1852,
      dateNaissance: '29/08/1769',
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      possiblement: true,
      metier: 'Religieuse, missionnaire, sainte (canonisée en 1988)',
      liens: [{ titre: 'Wikipédia — Philippine Duchesne', url: 'https://fr.wikipedia.org/wiki/Philippine_Duchesne' }],
      note: "Source : Wikipédia (fr.wikipedia.org/wiki/Philippine_Duchesne). Sœur d'Adélaïde H. Duchesne (1779-1824) selon Wikipédia/Geneanet publics — à confirmer par les actes."
    }
  }
};
