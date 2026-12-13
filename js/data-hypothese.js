// ============================================================
// ARBRE HYPOTHÉTIQUE — Famille Laure
// ------------------------------------------------------------
// Construit à partir de :
//   - Ressource/Gebea.png  (arbre source, lu en zoom)
//   - Ressource/genae2.pdf  (fan chart, noms complets)
//   - confirmations orales de Romain (utilisateur), 13/12/2026
//   - recherches Internet PUBLIQUES du 13/12/2026 (URL dans `note`)
//   (Wikipédia, BnF Data, Persée, Inserm, ScienceDirect, Olympics.com,
//    archives départementales en ligne, acte-deces.fr, theses.fr)
// ------------------------------------------------------------
// `confiance` = pourcentage de confiance de la fiche (0-100) :
//   badge ROUGE < 50, ORANGE < 80, VERT >= 80.
// `possiblement: true` = la source image dit « Possiblement ».
// Personnes vivantes : pas de recherche en ligne (RGPD), source image uniquement.
// Règles : voir contexte.md. Ne JAMAIS inventer : mieux vaut "Inconnu".
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure — arbre hypothétique',

  personnes: {
    // ===== Consolidé avec Romain (13/12/2026) — confiance 100 =====
    'romain': {
      prenom: 'Romain', nom: 'LAURE', sexe: 'F',
      complet: 'Romain Bernard Pierre Louis Christophe Laure',
      naissance: 1991, deces: null, enVie: true, dateNaissance: '10/07/1991',
      parents: ['jean-christophe', 'florence'],
      metier: 'Ingénieur',
      liens: [{ titre: 'Répertoire IESF — profil de Romain Laure', url: 'https://repertoire.iesf.fr/#profile/c9f9e5b12a7a15afef58545a45261594' }],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Lien IESF fourni par Romain."
    },
    'loys': {
      prenom: 'Loÿs', nom: 'LAURE', sexe: 'M',
      complet: 'Loÿs Alex André Marie Laure',
      naissance: 1992, deces: null, dateNaissance: '22/11/1992',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin ORL',
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain. Médecin ORL. Thèse non retrouvée sur theses.fr (13/12/2026)."
    },
    'cecilia': {
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null, dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      metier: 'Médecin endocrinologue',
      liens: [
        { titre: 'Inserm U1185 Paris-Saclay — année 2022-2023 (travail de Cécilia Laure)', url: 'https://www.inserm.u1185.universite-paris-saclay.fr/annee-2022-2023/' },
        { titre: 'ScienceDirect — KDM1A et pancréas endocrine chez le rat (2023)', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0003426623002639' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain. Publications confirmées par Romain."
    },
    'jean-christophe': {
      prenom: 'Jean-Christophe', nom: 'LAURE', sexe: 'M',
      naissance: 1964, deces: null, dateNaissance: '26/11/1964',
      parents: ['bernard', 'catherine'],
      metier: 'Médecin ophtalmologue',
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain, ophtalmologue. Parents d'après Gebea.png + genae2.pdf."
    },
    'florence': {
      prenom: 'Florence', nom: 'BOUTROUX', sexe: 'F',
      complet: 'Florence Boutroux (épouse Laure)',
      naissance: 1965, deces: null, dateNaissance: '10/07/1965',
      parents: ['pierre-boutroux', 'francoise'],
      metier: 'Médecin généraliste',
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née Boutroux (image Gebea.png/genae2.pdf), épouse Laure. Mère de Romain. Parents d'après Gebea.png + genae2.pdf."
    },
    'christophe-boutroux': {
      prenom: 'Christophe', nom: 'BOUTROUX', sexe: 'M',
      parents: ['pierre-boutroux', 'francoise'],
      metier: "Ingénieur (diplômé de l'Institut polytechnique de Grenoble — à confirmer)",
      liens: [{ titre: 'Répertoire IESF (accès restreint — RGPD)', url: 'https://repertoire.iesf.fr/' }],
      confiance: 80,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Oncle de Romain, frère de Florence (mêmes parents d'après Gebea.png). Ingénieur IESF ; diplôme Grenoble INP d'après profil LinkedIn public (à confirmer)."
    },

    // ===== Grands-parents (Gebea.png + genae2.pdf) — pas de recherche web (vivants) =====
    'bernard': {
      prenom: 'Bernard', nom: 'LAURE', sexe: 'M',
      naissance: null, deces: null, enVie: true,
      parents: ['louis-mph', 'odette'],
      confiance: 70,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Personne vivante : pas de recherche en ligne (RGPD)."
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: null, deces: null, enVie: true,
      parents: ['andre', 'christiane'],
      confiance: 70,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Personne vivante : pas de recherche en ligne (RGPD)."
    },
    'pierre-boutroux': {
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1932, deces: null, enVie: true,
      parents: ['louis-b', 'marie-daniel'],
      metier: 'Ingénieur',
      liens: [{ titre: 'Répertoire IESF (accès restreint — RGPD)', url: 'https://repertoire.iesf.fr/' }],
      confiance: 80,
      note: "Source : Ressource/Gebea.png (1932, en vie) + genae2.pdf. Ingénieur IESF (confirmation Romain, 13/12/2026). Personne vivante : pas d'autre recherche en ligne (RGPD)."
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1939, deces: null, enVie: true,
      parents: ['jean-e', 'marie-aimee'],
      confiance: 70,
      note: "Source : Ressource/Gebea.png + genae2.pdf (1939, en vie). Personne vivante : pas de recherche en ligne (RGPD)."
    },

    // ===== Arrière-grands-parents =====
    'louis-mph': {
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      complet: 'Louis Marie Pierre Henri Laure',
      naissance: 1914, deces: 1988,
      dateNaissance: '01/09/1914', dateDeces: '28/05/1988',
      lieu: 'Marseille',
      parents: null,
      liens: [
        { titre: 'Archives13 — état civil en ligne (Bouches-du-Rhône)', url: 'https://www.archives13.fr/archive/recherche/etatcivil/' },
        { titre: 'acte-deces.fr — famille Laure (actes publics)', url: 'https://www.acte-deces.fr/recherche-deces-famille-laure' }
      ],
      confiance: 75,
      note: "Source : Gebea.png (1914-1988) + genae2.pdf. Né 01/09/1914 à Marseille, mort 28/05/1988 à Marseille d'après acte-deces.fr (13/12/2026) — à recouper sur archives13.fr. Acte de naissance à chercher dans les tables décennales Marseille 1913-1922 (lettre L)."
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      complet: 'Odette Marie Louise Rafoni',
      naissance: 1915, deces: 2010,
      parents: ['luc-antoine', 'adelaide'],
      liens: [
        { titre: 'Archives départementales de Corse — état civil en ligne (2A/2B)', url: 'https://archives-genealogiques.com/dept.php?dept=2B' }
      ],
      confiance: 70,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Branche corse (Rafoni) — actes à chercher sur archives 2A/2B (13/12/2026)."
    },
    'andre': {
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      naissance: 1921, deces: 1952,
      parents: ['emile', 'jeanne'],
      confiance: 65,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Recherche web du 13/12/2026 : aucune source publique concluante (homonymes seulement)."
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANIER', sexe: 'F',
      naissance: 1922, deces: 2006,
      parents: null,
      confiance: 65,
      note: "Source : Ressource/Gebea.png (Granier) ; genae2.pdf indique « Grandin » — à vérifier."
    },
    'louis-b': {
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      complet: 'Louis Désiré Léon Boutroux',
      naissance: 1893, deces: 1977,
      parents: ['leon-b', 'amelie-bene'],
      metier: 'Médecin (Besançon)',
      liens: [{ titre: 'Mémoirevive Besançon — actes d’état civil en ligne (nés avant 1926)', url: 'https://memoirevive.besancon.fr' }],
      confiance: 75,
      note: "Source : Ressource/Gebea.png (1893-1977). Fils de Léon Boutroux (chimiste) selon Wikipédia/Geneanet (13/12/2026) — homonymie à confirmer. Mère : Amélie Marie Béné (une source mentionne Marie Béranger — à vérifier). Mariage avec Marie Thérèse Anna Daniel en 1922 (acte à Besançon)."
    },
    'marie-daniel': {
      prenom: 'Marie Thérèse Anna', nom: 'DANIEL', sexe: 'F',
      naissance: 1901, deces: 1970,
      parents: null,
      liens: [{ titre: 'Mémoirevive Besançon — actes d’état civil en ligne', url: 'https://memoirevive.besancon.fr' }],
      confiance: 70,
      note: "Source : genae2.pdf (nom complet) + Ressource/Gebea.png (« Marie T. A. »). Mariage avec Louis Boutroux en 1922 d'après sources généalogiques publiques (13/12/2026) — acte à vérifier sur memoirevive.besancon.fr."
    },
    'jean-e': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1906, deces: 1997,
      parents: null,
      metier: 'Rugbyman — médaillé d’argent, JO de Paris 1924 (équipe de France)',
      liens: [{ titre: 'Olympics.com — profil Jean Etcheberry', url: 'https://www.olympics.com/en/athletes/jean-etcheberry' }],
      confiance: 65,
      possiblement: true,
      note: "Source : Ressource/Gebea.png + genae2.pdf (1906-1997). Identification avec le rugbyman olympique d'après Olympics.com (13/12/2026) — homonymie possible, à confirmer."
    },
    'marie-aimee': {
      prenom: 'Marie-Aimée', nom: 'FAVRE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: ['madeleine', 'leon-favre'],
      confiance: 80,
      note: "Source : Ressource/Gebea.png + genae2.pdf ; lien avec Marie-Madeleine Berthier + Léon Favre confirmé oralement par Romain, 13/12/2026."
    },

    // ===== Arrière-arrière-grands-parents =====
    'luc-antoine': {
      prenom: 'Luc-Antoine', nom: 'RAFONI', sexe: 'M',
      naissance: 1878, deces: 1931,
      parents: ['ange-pierre', 'marie-graziani'],
      possiblement: true,
      liens: [{ titre: 'Archives départementales de Corse — état civil en ligne (2A/2B)', url: 'https://archives-genealogiques.com/dept.php?dept=2B' }],
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Branche corse — actes à chercher sur archives 2A/2B (13/12/2026)."
    },
    'adelaide': {
      prenom: 'Adélaïde M.', nom: 'DELAIR', sexe: 'F',
      complet: 'Adélaïde Marguerite Delair',
      naissance: 1882, deces: 1955,
      parents: ['viliat', 'jeannette'],
      possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche web 13/12/2026 : aucune source publique concluante (Delair/Iberto)."
    },
    'emile': {
      prenom: 'Émile', nom: 'MARGUET', sexe: 'M',
      parents: ['francois', 'esther'],
      confiance: 60,
      note: "Source : Ressource/Gebea.png."
    },
    'jeanne': {
      prenom: 'Jeanne', nom: 'MIHILLÈRE', sexe: 'F',
      parents: null,
      confiance: 60,
      note: "Source : Ressource/Gebea.png + genae2.pdf."
    },
    'leon-b': {
      prenom: 'Léon', nom: 'BOUTROUX', sexe: 'M',
      complet: 'Léon Boutroux',
      naissance: 1851, deces: 1921,
      dateNaissance: '16/04/1851', dateDeces: '24/04/1921',
      lieu: 'né à Montrouge, mort à Besançon',
      parents: ['louis-a', 'suzanne-h-blanchard'],
      metier: 'Chimiste, professeur à la faculté des sciences de Besançon (élève de Pasteur)',
      liens: [
        { titre: 'Wikipédia — Léon Boutroux', url: 'https://fr.wikipedia.org/wiki/L%C3%A9on_Boutroux' },
        { titre: 'BnF Data — Léon Boutroux (1851-1921)', url: 'https://data.bnf.fr/13475523/leon_boutroux/' }
      ],
      confiance: 85,
      possiblement: true,
      note: "Source : Ressource/Gebea.png (1851-1921). Identification avec le chimiste Léon Boutroux (frère d'Émile Boutroux, père de Louis Boutroux médecin) d'après Wikipédia/BnF (13/12/2026) — homonymie à confirmer. Thèse ès sciences 1880 (« Sur une fermentation nouvelle du glucose », labo Pasteur)."
    },
    'amelie-bene': {
      prenom: 'Amélie Marie', nom: 'BÉNÉ', sexe: 'F',
      parents: null,
      possiblement: true,
      confiance: 50,
      note: "Source : recherche web 13/12/2026 (Geneanet/Persée) : épouse de Léon Boutroux (chimiste), mère de Louis Désiré Léon Boutroux (né 1893 Besançon). Une autre source mentionne « Marie Béranger » — à vérifier dans les actes de Besançon."
    },
    'emile-boutroux': {
      prenom: 'Étienne Émile Marie', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1845, deces: 1921,
      dateNaissance: '28/07/1845', dateDeces: '22/11/1921',
      lieu: 'né à Montrouge, mort à Paris 16e',
      parents: ['louis-a', 'suzanne-h-blanchard'],
      metier: 'Philosophe, membre de l’Académie française (1912), professeur à la Sorbonne',
      liens: [{ titre: 'Wikipédia — Émile Boutroux', url: 'https://fr.wikipedia.org/wiki/%C3%89mile_Boutroux' }],
      confiance: 95,
      note: "Source : Wikipédia (13/12/2026). Frère de Léon Boutroux (chimiste) — ajouté à l'arbre car même parents (Louis Adrien Boutroux × Suzanne Hortense Blanchard). Épouse Aline Poincaré (09/10/1878) ; enfants : Pierre Boutroux (1880-1922, mathématicien — ne pas confondre avec le grand-père Pierre Boutroux 1932) et Louise Boutroux (épouse Pierre Villey)."
    },
    'madeleine': {
      prenom: 'Marie-Madeleine A.', nom: 'BERTHIER', sexe: 'F',
      naissance: 1876, deces: 1918,
      parents: null,
      confiance: 60,
      note: "Source : Ressource/Gebea.png. Mariée à Léon Favre (confirmation orale de Romain, 13/12/2026)."
    },
    'leon-favre': {
      prenom: 'Léon', nom: 'FAVRE', sexe: 'M',
      naissance: 1874, deces: 1941,
      parents: [null, 'marie-barras'],
      confiance: 60,
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Marie Barras = mère de Léon Favre). Profession non trouvée (recherche 13/12/2026 infructueuse)."
    },

    // ===== 3 fois arrière-grands-parents =====
    'ange-pierre': {
      prenom: 'Ange Pierre', nom: 'RAFONI', sexe: 'M',
      naissance: 1854, deces: 1922,
      parents: null, possiblement: true,
      liens: [{ titre: 'Archives de Corse — état civil en ligne', url: 'https://archives-genealogiques.com/dept.php?dept=2B' }],
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Corse — actes 2A/2B (13/12/2026)."
    },
    'marie-graziani': {
      prenom: 'Marie J. A.', nom: 'GRAZIANI', sexe: 'F',
      naissance: 1856, deces: 1883,
      parents: null, possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Corse (Île-Rousse/Bastia ?) — actes 2A/2B (13/12/2026)."
    },
    'viliat': {
      prenom: 'Viliat', nom: 'DELAIR', sexe: 'M',
      naissance: 1852, deces: 1901,
      parents: null, possiblement: true,
      confiance: 40,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche web 13/12/2026 : aucune source publique trouvée."
    },
    'jeannette': {
      prenom: 'Jeannette M.', nom: 'IBERTO', sexe: 'F',
      naissance: null, deces: 1889,
      parents: null, possiblement: true,
      confiance: 40,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche web 13/12/2026 : aucune source publique trouvée."
    },
    'francois': {
      prenom: 'François', nom: 'MARGUET', sexe: 'M',
      parents: null,
      confiance: 55,
      note: "Source : Ressource/Gebea.png."
    },
    'esther': {
      prenom: 'Esther', nom: 'COURBET', sexe: 'F',
      parents: null,
      confiance: 55,
      note: "Source : Ressource/Gebea.png."
    },
    'louis-a': {
      prenom: 'Louis A.', nom: 'BOUTROUX', sexe: 'M',
      complet: 'Louis Adrien Boutroux',
      naissance: 1809, deces: null,
      parents: ['jean-b-1767', 'suzanne-m-lauze'],
      metier: 'Fonctionnaire de l’octroi',
      confiance: 80,
      note: "Source : Ressource/Gebea.png. = Louis Adrien Boutroux, fonctionnaire de l'octroi, père d'Émile et Léon Boutroux d'après Persée/Geneanet (13/12/2026) — à confirmer."
    },
    'suzanne-h-blanchard': {
      prenom: 'Suzanne H.', nom: 'BLANCHARD', sexe: 'F',
      complet: 'Suzanne Hortense Blanchard',
      naissance: 1821, deces: null,
      parents: null,
      confiance: 85,
      note: "Source : Ressource/Gebea.png. = Suzanne Hortense Blanchard, épouse de Louis Adrien Boutroux, mère d'Émile et Léon Boutroux (Persée/Geneanet, 13/12/2026). AUCUN lien avec Louise Le Brument — infirmé par Romain, 13/12/2026."
    },
    'marie-barras': {
      prenom: 'Marie', nom: 'BARRAS', sexe: 'F',
      naissance: 1844, deces: 1896,
      parents: [null, 'louise'],
      confiance: 60,
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Louise Le Brument = mère de Marie Barras)."
    },

    // ===== 4 fois arrière-grands-parents =====
    'jean-b-1767': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1767, deces: 1839,
      parents: ['jean-b-1738', 'marguerite'],
      possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'suzanne-m-lauze': {
      prenom: 'Suzanne M.', nom: 'LAUZE DE P.', sexe: 'F',
      naissance: 1774, deces: 1839,
      parents: ['claude-r', 'marie-valmalette'],
      confiance: 55,
      note: "Source : Ressource/Gebea.png."
    },
    'louise': {
      prenom: 'Louise', nom: 'LE BRUMENT', sexe: 'F',
      naissance: null, deces: 1889,
      parents: ['emmanuel', 'adelaide-duchesne'],
      confiance: 60,
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Adélaïde H. Duchesne = mère de Louise). Aucun lien avec Suzanne H. Blanchard (infirmé par Romain, 13/12/2026)."
    },
    'jean-b-1738': {
      prenom: 'Jean B.', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1738, deces: 1817,
      parents: null, possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'marguerite': {
      prenom: 'Marguerite', nom: 'BICHEBOIS', sexe: 'F',
      naissance: 1749, deces: 1808,
      parents: null, possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche acte-deces.fr 13/12/2026 : rien."
    },
    'emmanuel': {
      prenom: 'Emmanuel M.', nom: 'LEBRUMENT', sexe: 'M',
      naissance: 1771, deces: 1847,
      parents: null, possiblement: true,
      confiance: 40,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche web 13/12/2026 : homonyme possible « Michel Nicolas Brument-Lebrument » (1771, Normandie) — lien NON confirmé."
    },
    'adelaide-duchesne': {
      prenom: 'Adélaïde H.', nom: 'DUCHESNE', sexe: 'F',
      naissance: 1779, deces: 1824,
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      possiblement: true,
      confiance: 75,
      note: "Source : Ressource/Gebea.png. Sœur de sainte Philippine Duchesne selon Wikipédia/Geneanet publics (13/12/2026) — à confirmer par les actes de Grenoble."
    },

    // ===== 5 fois arrière-grands-parents (haut de la source) =====
    'claude-r': {
      prenom: 'Claude R.', nom: 'LAUZE DE P.', sexe: 'M',
      complet: 'Claude Romain Lauze de Perret',
      naissance: 1747, deces: 1793,
      dateNaissance: '28/02/1747', dateDeces: '31/10/1793',
      lieu: 'né à Apt (Vaucluse), guillotiné à Paris',
      parents: ['pierre-lauze', 'marie-rose'],
      metier: 'Avocat, député des Bouches-du-Rhône à la Convention (Girondin), guillotiné en 1793',
      liens: [
        { titre: 'Wikipédia — Claude Romain Lauze de Perret', url: 'https://fr.wikipedia.org/wiki/Claude_Romain_Lauze_de_Perret' },
        { titre: 'BnF Data — Claude Romain Lauze de Perret (1747-1793)', url: 'https://data.bnf.fr/fr/ark:/12148/cb121855345' }
      ],
      confiance: 85,
      possiblement: true,
      note: "Source : Ressource/Gebea.png. Identification avec Claude Romain Lauze de Perret d'après Wikipédia/BnF (dates + nom, 13/12/2026) — à confirmer. Famille noble des Cévennes (château de Perret, Saint-Étienne-Vallée-Française)."
    },
    'marie-valmalette': {
      prenom: 'Marie A.', nom: 'VALMALETTE', sexe: 'F',
      naissance: 1746, deces: null,
      parents: null,
      confiance: 55,
      note: "Source : Ressource/Gebea.png."
    },
    'pierre-lauze': {
      prenom: 'Pierre', nom: 'LAUZE DE P.', sexe: 'M',
      naissance: 1710, deces: null,
      parents: null,
      confiance: 40,
      note: "Source : Ressource/Gebea.png. Famille Lauze de Perret (noblesse des Cévennes, Ardèche/Gard/Lozère) d'après Wikipédia — lien avec Claude Romain à préciser."
    },
    'marie-rose': {
      prenom: 'Marie-Rose', nom: "d'ESTIENNE", sexe: 'F',
      parents: null,
      confiance: 45,
      note: "Source : Ressource/Gebea.png."
    },
    'pierre-f-duchesne': {
      prenom: 'Pierre F.', nom: 'DUCHESNE', sexe: 'M',
      complet: 'Pierre-François Duchesne (06/10/1743 Romans – 31/03/1814 Grenoble), avocat au Parlement du Dauphiné, député de la Drôme',
      naissance: 1743, deces: 1814,
      dateNaissance: '06/10/1743', dateDeces: '31/03/1814',
      lieu: 'né à Romans-sur-Isère, mort à Grenoble',
      parents: ['antoine-duchesne', 'marie-louise-enfantin'],
      metier: 'Avocat au Parlement du Dauphiné (bâtonnier 1788), homme politique',
      liens: [{ titre: 'Wikipédia — Pierre-François Duchesne', url: 'https://fr.wikipedia.org/wiki/Pierre-Fran%C3%A7ois_Duchesne' }],
      confiance: 90,
      note: "Source : Ressource/Gebea.png (1743-1814) + Wikipédia (13/12/2026) : dates/lieux exacts, parents Antoine Duchesne × Marie-Louise Enfantin. Gendre de Jacques II Périer. Marié à Rose-Euphrasine Périer le 01/10/1766 à Grenoble."
    },
    'antoine-duchesne': {
      prenom: 'Antoine', nom: 'DUCHESNE', sexe: 'M',
      parents: null,
      confiance: 75,
      note: "Source : Wikipédia (page Pierre-François Duchesne, 13/12/2026) : père de Pierre-François."
    },
    'marie-louise-enfantin': {
      prenom: 'Marie-Louise', nom: 'ENFANTIN', sexe: 'F',
      parents: null,
      confiance: 75,
      note: "Source : Wikipédia (page Pierre-François Duchesne, 13/12/2026) : mère de Pierre-François."
    },
    'rose-e-perier': {
      prenom: 'Rose E.', nom: 'PÉRIER', sexe: 'F',
      complet: 'Rose-Euphrasine Périer',
      naissance: 1748, deces: 1797,
      dateNaissance: '04/06/1748',
      parents: ['jacques-perier', 'elisabeth-dupuy'],
      confiance: 80,
      note: "Source : Ressource/Gebea.png (1748-1797) + Geneanet publics (13/12/2026) : née 04/06/1748 à Grenoble, mariée à Pierre-François Duchesne le 01/10/1766 (Grenoble, église Saint-Louis). Fille de Jacques II Périer × Élisabeth Dupuy."
    },
    'jacques-perier': {
      prenom: 'Jacques II', nom: 'PÉRIER', sexe: 'M',
      naissance: 1703, deces: 1782,
      parents: null,
      metier: 'Négociant et manufacturier grenoblois, consul de Grenoble',
      liens: [{ titre: 'Wikipédia — Jacques II Perier', url: 'https://fr.wikipedia.org/wiki/Jacques_II_Perier' }],
      confiance: 90,
      note: "Source : Wikipédia + Geneanet publics (13/12/2026). Père de Rose-Euphrasine Périer. Famille Périer (dynastie de banquiers/industriels du Dauphiné, dont Casimir Perier)."
    },
    'elisabeth-dupuy': {
      prenom: 'Élisabeth', nom: 'DUPUY', sexe: 'F',
      naissance: 1719, deces: 1798,
      parents: null,
      confiance: 80,
      note: "Source : Geneanet publics (13/12/2026). Mère de Rose-Euphrasine Périer."
    },
    'philippine': {
      prenom: 'Rose-Philippine (sainte Philippine)', nom: 'DUCHESNE', sexe: 'F',
      complet: 'Sainte Rose-Philippine Duchesne (29/08/1769 Grenoble – 18/04/1852 Saint-Charles, Missouri, USA)',
      naissance: 1769, deces: 1852,
      dateNaissance: '29/08/1769', dateDeces: '18/04/1852',
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      metier: 'Religieuse de la congrégation des Sœurs de Saint-Joseph de Cluny, missionnaire aux USA, sainte (canonisée 1988)',
      liens: [{ titre: 'Wikipédia — Philippine Duchesne', url: 'https://fr.wikipedia.org/wiki/Philippine_Duchesne' }],
      confiance: 95,
      possiblement: true,
      note: "Source : Wikipédia (13/12/2026). Sœur d'Adélaïde H. Duchesne (1779-1824) selon sources publiques — à confirmer par les actes de Grenoble."
    }
  }
};
