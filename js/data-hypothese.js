// ============================================================
// ARBRE HYPOTHÉTIQUE — Famille Laure
// ------------------------------------------------------------
// Sources : Ressource/Gebea.png, Ressource/genae2.pdf,
//   confirmations orales de Romain (13/12/2026),
//   recherches Internet PUBLIQUES du 13/12/2026 (URL dans `note`).
// ------------------------------------------------------------
// RÈGLES (contexte.md) :
// - Site public : personnes VIVANTES = généalogie seule (pas de
//   métier, pas de liens personnels — RGPD).
// - Au-delà de l'arbre direct, on ne garde que les personnes ayant
//   une page Wikipédia/BnF publique (avec leur métier/lien).
// - `confiance` = % de confiance de la fiche (badge rouge <50,
//   orange <80, vert >=80). `possiblement` = la source image dit
//   « Possiblement ». Ne JAMAIS inventer : mieux vaut "Inconnu".
// ============================================================

const DATA = {
  racine: 'romain',
  titre: 'Famille Laure — arbre hypothétique',

  personnes: {
    // ===== Arbre direct (données validées par Romain, 13/12/2026) =====
    'romain': {
      metier: 'Ingénieur (lien IESF publié avec consentement Romain 13/12/2026)',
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
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Frère de Romain (mêmes parents). Lien thèse publié avec l'accord explicite de Romain, 14/12/2026. Personne vivante : pas d'autre donnée (RGPD).."
    },
    'cecilia': {
      metier: 'Endocrinologue (publications Inserm/ScienceDirect, consentement Romain 13/12/2026)',
      prenom: 'Cécilia', nom: 'LAURE', sexe: 'F',
      naissance: 1995, deces: null, enVie: true, dateNaissance: '23/06/1995',
      parents: ['jean-christophe', 'florence'],
      liens: [
        { titre: 'Inserm U1185 Paris-Saclay — travail de Cécilia Laure (2022-2023)', url: 'https://www.inserm.u1185.universite-paris-saclay.fr/annee-2022-2023/' },
        { titre: 'ScienceDirect — KDM1A et pancréas endocrine chez le rat (2023)', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0003426623002639' }
      ],
      confiance: 100,
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Sœur de Romain. Liens publications publiés avec l'accord de Romain, 13/12/2026."
    },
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
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Père de Romain. Parents d'après Ressource/Gebea.png + genae2.pdf. Ophtalmologue. Thèse de médecine soutenue à Amiens (selon Romain, 14/12/2026) : NON retrouvée sur theses.fr (aucune personne/thèse « Jean-Christophe Laure » à Amiens en médecine) — piste SUDOC : thèse « Décollements de l’épithélium pigmentaire et angiographie au vert d’indocyanine » (Amiens, service Milazzo, ~1997, à confirmer). Publication retrouvée : J Fr Ophtalmol 1997 avec Milazzo S et al. (PMID 9238474). Liens ajoutés avec le consentement explicite de Romain (14/12/2026)."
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
      note: "Source : confirmation de Romain (utilisateur), 13/12/2026. Née Boutroux (Gebea.png/genae2.pdf), épouse Laure. Mère de Romain. Thèse de médecine soutenue en 1993 à la faculté de médecine de Marseille (Aix-Marseille 2), dir. Marc Heim, sur les nodules thyroïdiens — retrouvée sur theses.fr (1993AIX20063, auteure « BOUTROUX LAURE Florence »), 14/12/2026. Médecin généraliste (Aix-en-Provence). Lien thèse ajouté avec le consentement explicite de Romain (14/12/2026)."
    },

    // ===== Grands-parents (Gebea.png + genae2.pdf ; vivants = généalogie seule) =====
    'bernard': {
      prenom: 'Bernard', nom: 'LAURE', sexe: 'M',
      naissance: 1944, deces: null, enVie: true,
      parents: ['louis-mph', 'odette'],
      confiance: 100,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Né en 1944 (confirmation de Romain, 13/12/2026). Validé par Romain (utilisateur), 13/12/2026. Liens publiés avec l'accord explicite de Romain (petit-fils), 13/12/2026. Le PDF Aerostories mentionne Pierre Boutroux comme ingénieur d'essais au 1er vol du SA 321 F 01 le 07/04/1967 (vérifié dans le texte du PDF, 13/12/2026). Vivant : pas de recherche en ligne (RGPD)."
    },
    'catherine': {
      prenom: 'Catherine', nom: 'MARGUET', sexe: 'F',
      naissance: 1943, deces: null, enVie: true,
      parents: ['andre', 'christiane'],
      confiance: 100,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Née en 1943 (correction de Romain, 13/12/2026 — 1942 était une première estimation erronée). Validée par Romain (utilisateur), 13/12/2026. Vivante : pas de recherche en ligne (RGPD)."
    },
    'pierre-boutroux': {
      metier: 'Ingénieur d’essais aéronautique (IESF/Aerostories, consentement Romain 13/12/2026)',
      prenom: 'Pierre', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1932, deces: null, enVie: true,
      parents: ['louis-b', 'marie-daniel'],
      liens: [
        { titre: 'Répertoire IESF — profil de Pierre Boutroux', url: 'https://repertoire.iesf.fr/#profile/8961388d5906972a21eb8bf405f6933b' },
        { titre: 'Aerostories — PDF SE3210 / SA321 Super Frelon (Pierre Boutroux, ingénieur d’essais, 1er vol 07/04/1967)', url: 'http://aerostories2.free.fr/acrobat/helico/liron/heli_france/SE3210.pdf' }
      ],
      confiance: 100,
      note: "Source : Ressource/Gebea.png (1932, en vie) + genae2.pdf. Année 1932 confirmée par Romain (utilisateur), 13/12/2026. Ne pas confondre avec Pierre Léon Boutroux (1880-1922), mathématicien, fils d'Émile Boutroux (voir fiche pierre-boutroux-math). Vivant : pas de recherche en ligne (RGPD)."
    },
    'francoise': {
      prenom: 'Françoise', nom: 'ETCHEBERRY', sexe: 'F',
      naissance: 1939, deces: null, enVie: true,
      parents: ['jean-e', 'marie-aimee'],
      confiance: 100,
      note: "Source : Ressource/Gebea.png + genae2.pdf (1939, en vie). Validée par Romain (utilisateur), 13/12/2026. Vivante : pas de recherche en ligne (RGPD)."
    },

    // ===== Arrière-grands-parents (ponts de l'arbre, Gebea.png + genae2.pdf) =====
    'louis-mph': {
      metier: 'Avocat',
      prenom: 'Louis M. P. H.', nom: 'LAURE', sexe: 'M',
      complet: 'Louis Marie Pierre Henri Laure',
      naissance: 1914, deces: 1988,
      dateNaissance: '01/09/1914', dateDeces: '28/05/1988', lieu: 'Marseille',
      parents: ['laure-lml', 'villaret-juliette'], possiblement: true, lienIncertain: true,
      liens: [
        { titre: 'Archives municipales de Marseille — acte de naissance n° 13055, 1914 (image ARK)', url: 'https://archives.marseille.fr/ark:/82766/506167.3382305/img:AC13055_4E217_088_C' },
        { titre: 'Archives municipales de Marseille — état civil en ligne', url: 'https://archives.marseille.fr/n/etat-civil/n:161' },
        { titre: 'acte-deces.fr — famille Laure (actes publics)', url: 'https://www.acte-deces.fr/recherche-deces-famille-laure' },
        { titre: 'Archives municipales de Marseille — fonds FRAC13055 état civil, naissances 1904-1923 (recherche LAURE)', url: 'https://archives.marseille.fr/archives/archives/fonds/FRAC13055_etat_civil/view:all?RECH_TYPE_ACTE_Libel=Naissance%7C&RECH_unitdate_debut=1904&RECH_unitdate_fin=1923' }
      ],
      confiance: 100,
      note: "Sources (13/12/2026) : Gebea.png (1914-1988 ; la source indique « Ajouter le père / Ajouter la mère » au-dessus de lui = parents inconnus dans les ressources) ; acte-deces.fr confirme « Louis Marie Pierre Henri LAURE, décédé 28/05/1988 à Marseille, 73 ans, né 01/09/1914 à Marseille » ; acte de naissance n° 13055 (Marseille 10e, 1914) repéré aux Archives municipales de Marseille (lien ARK ci-dessus) — les parents y figurent, à lire manuellement (site protégé anti-robot). ATTENTION homonymie : ne PAS confondre avec la famille du vice-amiral Henri Laure (né 03/12/1914, fils du général Émile Laure 1881-1957 × Eugénie Marguerite de Gasquet 1884-1955) — aucun lien confirmé avec notre Louis. Mariage avec Odette Rafoni : acte à chercher dans les tables de mariages de Marseille (archives.marseille.fr). Validé par Romain (utilisateur), 13/12/2026. Recherche 14/12/2026 : père « Léonce » = Louis Marie Léonce LAURE (12/12/1882-22/01/1940, acte de décès lu 14/12/2026), mère pressentie = Juliette Louise VILLARET (née 01/08/1884 à Nîmes, acte de mariage 05/02/1914) — lien père/mère marqué « possiblement » en attendant l'acte de naissance n° 13055 (parents y figurent, image ARK ci-dessus)."
    },
    'laure-lml': {
      metier: 'Confiseur, conseiller municipal à Marseille',
      prenom: 'Louis Marie Léonce (Léonce-Louis-Marie)', nom: 'LAURE', sexe: 'M',
      naissance: 1882, deces: 1940, dateNaissance: '12/12/1882', dateDeces: '22/01/1940',
      lieu: 'né à Marseille, confiseur, 150 rue Lebon ; marié le 05/07/1910 à Marseille (acte n° 321) à Juliette Louise Villaret (née 01/08/1884 à Nîmes) ; décédé le 22/01/1940 à 150 rue Lebon (Marseille)',
      parents: ['laure-plf', 'barbaroux-berthe'],
      liens: [
        { titre: 'Geneanet registres — Marseille naissances L-O, page 14 (Léonce Laure repéré par Romain)', url: 'https://www.geneanet.org/registres/view/2211458/14?individu_filter=60914278' },
        { titre: 'Geneanet — LAURE Léonce-Louis-Marie, Journal officiel 1900-1950 (Marseille)', url: 'https://www.geneanet.org/fonds/individus/?go=1&nom=LAURE&prenom=L%C3%A9once-Louis-Marie&size=20' }
      ],
      confiance: 100,
      note: "Acte de décès (Marseille 1940, image lue par Romain 14/12/2026) : né 12/12/1882 à Marseille, confiseur, fils de Pierre Louis Frédéric Laure × Berthe Léonie Barbaroux, époux de Juliette Louise Villaret, décédé 22/01/1940 à 24h, 150 rue Lebon. Acte de mariage (Marseille 05/07/1910, acte n° 321 — date confirmée par la recherche archives.marseille.fr, image lue par Romain) : épouse Juliette Louise Villaret, née 01/08/1884 à Nîmes (30), fille de Clément Léonce Villaret et Louise Eugénie Paul (rentiers) ; le père y est déclaré « confiseur, conseiller municipal ». Corroboré par Geneanet (arbre laurentgrangier ; JO 1900-1950 ; hypothèques n°104 ; registre 2211458 p.14). Père pressenti de Louis M. P. H. Laure (1914-1988) : mariage 07/1910, naissance de Louis 09/1914."
    },
    'villaret-juliette': {
      prenom: 'Juliette Louise', nom: 'VILLARET', sexe: 'F',
      naissance: 1884, deces: null, dateNaissance: '01/08/1884',
      lieu: 'née à Nîmes (30), rentière ; mariée le 05/07/1910 à Marseille (acte n° 321) à Louis Marie Léonce Laure',
      parents: ['villaret-clement', 'paul-louise-eugenie'],
      confiance: 95,
      note: "Source : acte de mariage de Louis Marie Léonce Laure (Marseille 05/07/1910, acte n° 321, image lue par Romain 14/12/2026) + acte de décès de l’époux (Marseille 1940)."
    },
    'villaret-clement': {
      prenom: 'Clément Léonce', nom: 'VILLARET', sexe: 'M',
      naissance: null, deces: null,
      lieu: 'Nîmes (30), rentier',
      parents: null,
      confiance: 90,
      note: "Source : acte de mariage (Marseille 05/02/1914, image lue par Romain 14/12/2026) : Clément Léonce Villaret, rentier, père de Juliette Louise (1884-)."
    },
    'paul-louise-eugenie': {
      prenom: 'Louise Eugénie', nom: 'PAUL', sexe: 'F',
      naissance: null, deces: null,
      lieu: 'Nîmes (30), rentière',
      parents: null,
      confiance: 90,
      note: "Source : acte de mariage (Marseille 05/02/1914, image lue par Romain 14/12/2026) : Louise Eugénie Paul, rentière, mère de Juliette Louise (1884-)."
    },
    'laure-plf': {
      prenom: 'Pierre Louis Frederic', nom: 'LAURE', sexe: 'M',
      naissance: 1852, deces: 1934, dateNaissance: '23/06/1852', dateDeces: '21/08/1934',
      lieu: 'né à Alban (81), pâtissier, marié le 24/04/1879 à Berthe Léonie Barbaroux, mort à Marseille 3e',
      parents: ['laure-pf', 'malaterre-rose'],
      confiance: 85,
      note: "Source : Geneanet 14/12/2026 (arbre laurentgrangier + fonds) : Pierre Louis Frederic Laure, né 23/06/1852 à Alban (Tarn), pâtissier, marié 24/04/1879 à Berthe Léonie Barbaroux (1853-1917), 3 enfants (dont Louis Marie Leonce), décédé 21/08/1934 à Marseille 3e. Parents : Pierre François Laure (1817) × Marie Rose Malaterre (1829-1898)."
    },
    'barbaroux-berthe': {
      prenom: 'Berthe Léonie', nom: 'BARBAROUX', sexe: 'F',
      naissance: 1853, deces: 1917,
      lieu: 'mariée le 24/04/1879 à Pierre Louis Frederic Laure',
      parents: null,
      liens: [
        { titre: 'Geneanet — relevé systématique des actes de Marseille XIXe (BARBAROUX)', url: 'https://gw.geneanet.org/marseillexix?lang=fr&m=N&v=barbaroux' },
        { titre: 'Geneanet — photos anciennes (LAURE Pierre Louis Frédéric)', url: 'https://www.geneanet.org/photos-anciennes/search/?go=1&nom=LAURE&page=2&size=30' }
      ],
      confiance: 85,
      note: "Source : Geneanet 14/12/2026 (arbre laurentgrangier) : Berthe Léonie Barbaroux 1853-1917, mariée 1879 à Pierre Louis Frederic Laure (1852-1934)."
    },
    'laure-pf': {
      prenom: 'Pierre François', nom: 'LAURE', sexe: 'M',
      naissance: 1817, deces: null,
      lieu: 'Alban (81), marié en 1849 à Marie Rose Malaterre',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre laurentgrangier, branche LAURE) : Pierre François Laure 1817-, marié 1849 à Marie Rose Malaterre 1829-1898, père de Pierre Louis Frederic (1852-1934)."
    },
    'malaterre-rose': {
      prenom: 'Marie Rose', nom: 'MALATERRE', sexe: 'F',
      naissance: 1829, deces: 1898,
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre laurentgrangier) : Marie Rose Malaterre 1829-1898, mariée 1849 à Pierre François Laure (1817-)."
    },
    'odette': {
      prenom: 'Odette M. L.', nom: 'RAFONI', sexe: 'F',
      complet: 'Odette Marie Louise Rafoni',
      naissance: 1915, deces: 2010,
      dateNaissance: '12/05/1915', dateDeces: '21/07/2010',
      lieu: 'née à Pourrières (Var), décédée à Marseille 1er',
      parents: ['luc-antoine', 'adelaide'],
      possiblement: true,
      liens: [
        { titre: 'acte-deces.fr — famille Rafoni (actes publics)', url: 'https://www.acte-deces.fr/recherche-deces-famille-rafoni' },
        { titre: 'Linternaute — avis de décès famille Rafoni', url: 'https://avis-deces.linternaute.com/nom/famille-rafoni' },
        { titre: 'Archives départementales du Var — état civil en ligne (acte de naissance n° 78, Pourrières 1915)', url: 'https://archives.var.fr/chercher/document/etat-civil' }
      ],
      confiance: 100,
      note: "Sources (13/12/2026) : Gebea.png/genae2.pdf (1915-2010) ; acte-deces.fr + Linternaute confirment : née 12/05/1915 à Pourrières (Var), acte n° 78, décédée 21/07/2010 à Marseille 1er (95 ans). Parents : Luc-Antoine Rafoni × Adélaïde Delair = « Possiblement » sur l'image — à confirmer via l'acte n° 78 de Pourrières 1915 (archives.var.fr). Frère : Serge Francis Rafoni (voir fiche). Mariage avec Louis M.P.H. Laure : acte à chercher (Marseille ou Pourrières, ~1940-1943). NB : la famille Rafoni est varoise (Pourrières), pas corse. Parents remis dans l'arbre car présents dans la source image (validé par Romain, 13/12/2026), marqués « possiblement » comme sur la source — à confirmer via l'acte n° 78. Validé par Romain (utilisateur), 13/12/2026."
    },
    'serge-rafoni': {
      prenom: 'Serge Francis', nom: 'RAFONI', sexe: 'M',
      naissance: 1916, deces: 1996,
      dateNaissance: '11/07/1916', dateDeces: '06/01/1996',
      lieu: 'né à Pourrières (Var), décédé à Marseille 2e',
      parents: null,
      confiance: 70,
      note: "Source : acte-deces.fr (13/12/2026), acte n° 7/R1. Frère d'Odette Rafoni (même lieu de naissance, Pourrières) — lien de fratrie à confirmer par les actes. Non rattaché à l'arbre (parents inconnus)."
    },
    // ===== Parents d'Odette Rafoni et leurs parents (présents dans Ressource/Gebea.png, marqués « Possiblement ») =====
    'luc-antoine': {
      prenom: 'Luc-Antoine', nom: 'RAFONI', sexe: 'M',
      naissance: 1878, deces: 1931,
      parents: ['ange-pierre', 'marie-graziani'],
      possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Père d'Odette Rafoni — remis dans l'arbre car présent dans la source image (validé par Romain, 13/12/2026)."
    },
    'adelaide': {
      prenom: 'Adélaïde M.', nom: 'DELAIR', sexe: 'F',
      complet: 'Adélaïde Marguerite Delair',
      naissance: 1882, deces: 1955,
      parents: ['viliat', 'jeannette'],
      possiblement: true,
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Mère d'Odette Rafoni — idem."
    },
    'ange-pierre': {
      prenom: 'Ange Pierre', nom: 'RAFONI', sexe: 'M',
      naissance: 1854, deces: 1922,
      parents: null, possiblement: true,
      confiance: 45,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'marie-graziani': {
      prenom: 'Marie J. A.', nom: 'GRAZIANI', sexe: 'F',
      naissance: 1856, deces: 1883,
      parents: null, possiblement: true,
      confiance: 45,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'viliat': {
      prenom: 'Viliat', nom: 'DELAIR', sexe: 'M',
      naissance: 1852, deces: 1901,
      parents: null, possiblement: true,
      confiance: 45,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },
    'jeannette': {
      prenom: 'Jeannette M.', nom: 'IBERTO', sexe: 'F',
      naissance: null, deces: 1889,
      parents: null, possiblement: true,
      confiance: 45,
      note: "Source : Ressource/Gebea.png (« Possiblement »)."
    },

    'andre': {
      fratrieTexte: 'Yvonne Nathalie Lucienne (15/01/1921 – 04/11/1921, Marseille)',
      prenom: 'André', nom: 'MARGUET', sexe: 'M',
      complet: 'André François Auguste Marguet',
      naissance: 1921, deces: 1952, dateNaissance: '29/08/1921',
      lieu: 'né le 29/08/1921 à Marseille (13), marié le 05/11/1942 à Alger à Christiane Granier, décédé en 1952 (lieu exact inconnu, probablement Algérie — absent du fichier INSEE des décès France)',
      parents: ['marguet-jem', 'mondou-mj'],
      liens: [
        { titre: 'Geneanet registres — Marseille naissances L-O 1913-1922, p. 206 : acte de naissance MARGUET André François Auguste, 29/08/1921 (lu par Romain)', url: 'https://www.geneanet.org/registres/view/2211458/206?individu_filter=60925565' },
        { titre: 'Geneanet — arbre dsammut (Christiane Granier × André F. A. Marguet, 1942)', url: 'https://gw.geneanet.org/dsammut?lang=fr&n=granier&p=christiane' },
        { titre: 'Geneanet — arbre pierrebenoliel (André F. A. Marguet)', url: 'https://gw.geneanet.org/pierrebenoliel?lang=fr&n=marguet&p=andre+francois+auguste' }
      ],
      confiance: 100,
      note: "Source : Ressource/Gebea.png + genae2.pdf. Validé par Romain, 13/12/2026. Recherches 14/12/2026 (Geneanet : registre gntreg2211458 = Naissances Marseille lettres L-O 1913-1922 ; arbres dsammut et pierrebenoliel) : nom complet André François Auguste, né 29/08/1921 à Marseille, marié 05/11/1942 à Alger à Christiane Granier, décédé en 1952 (probablement Algérie — absent du fichier INSEE). PARENTS (confirmés par Romain 14/12/2026) : Joseph Émile Médard MARGUET × Marie-Jeanne MONDOU (mariage Marseille 08/04/1919). Acte de naissance (registre 2211458 p. 206) : « fils de Émile Médard » — le nom de famille du père n’y est pas écrit car identique à celui de l’enfant (MARGUET). Romain précise que la famille était originaire du centre de la France (Jura) avant Alger. Sœur : Yvonne Nathalie Lucienne Marguet (née 15/01/1921, décédée 04/11/1921 — même page du registre)."
    },

    'yvonne-marguet': {
      prenom: 'Yvonne Nathalie Lucienne', nom: 'MARGUET', sexe: 'F',
      naissance: 1921, deces: 1921, dateNaissance: '15/01/1921', dateDeces: '04/11/1921',
      lieu: 'née à Marseille, décédée à Marseille à 9 mois (lecture partielle de l’acte)',
      parents: ['marguet-jem', 'mondou-mj'],
      liens: [
        { titre: 'Geneanet registres — Marseille naissances L-O 1913-1922, p. 206 (MARGUET Yvonne Nathalie Lucienne, 15/01/1921)', url: 'https://www.geneanet.org/registres/view/2211458/206' }
      ],
      confiance: 60,
      note: "Sœur d’André François Auguste Marguet. Registre 2211458 p. 206 (lu par Romain 14/12/2026) : « MARGUET Yvonne Nathalie Lucienne », née le 15/01/1921 à Marseille, « décédée le 4 nov [1921] » (lecture partielle). Transcription Geneanet (tables décennales 1913-1922, p. 206) confirme le nom complet et la naissance du 15/01/1921 à Marseille."
    },
    
    'marguet-jem': {
      prenom: 'Joseph Émile Médard', nom: 'MARGUET', sexe: 'M',
      naissance: 1891, deces: 1968, dateDeces: '17/03/1968',
      lieu: 'né en 1891 (lieu exact à confirmer — Jura selon Romain) ; marié le 08/04/1919 à Marseille à Marie-Jeanne MONDOU (née 17/02/1899) ; décédé le 17/03/1968',
      parents: ['marguet-fja', 'corbet-mfe'],
      possiblement: true, lienIncertain: true,
      confiance: 70,
      note: "PÈRE D’ANDRÉ MARGUET (1921-1952), confirmé : acte de naissance d’André (Marseille, registre 2211458 p. 206, lu par Romain 14/12/2026) indique « fils de Émile Médard » (nom de famille omis car identique à celui de l’enfant) + confirmation de Romain. Né en 1891 (Geneanet arbre zlc061, 15/12/2026 — à vérifier sur son acte de naissance), décédé le 17/03/1968. Marié le 08/04/1919 à Marseille à Marie-Jeanne MONDOU (arbre pampero21 + index Geneanet ; nicoleb658 indique 1891, date erronée). Parents : François Joseph Augustin MARGUET × Marie Françoise Esther CORBET (mariage à Ranchot, Jura — acte à lire, archives39 cote 3E/6323), source arbre pampero21. Famille originaire du centre de la France (Jura) avant Alger, selon Romain."
    },
    'mondou-mj': {
      prenom: 'Marie-Jeanne', nom: 'MONDOU', sexe: 'F',
      naissance: 1899, deces: 1991, dateNaissance: '17/02/1899', dateDeces: '04/06/1991',
      lieu: 'née à Marseille, mariée le 08/04/1919 à Joseph Émile Médard Marguet, décédée à Mayenne (53)',
      parents: ['mondou-cj', 'mihiere-hh'],
      confiance: 85,
      note: "Née le 17/02/1899 à Marseille, décédée le 04/06/1991 à Mayenne (53). Mariée le 08/04/1919 à Joseph Émile Médard MARGUET (Marseille). Parents : Clément Joseph MONDOU (graveur à Marseille, décédé le 14/10/1899 — confirmé 15/12/2026, index Geneanet + témoignage Romain/grand-mère) et Hortense Henriette MIHIÈRE (voir homonymie en note). Source : index Geneanet fonds MONDOU Marseille (14/12/2026) + témoignage Romain."
    },
    'mondou-cj': {
      prenom: 'Clément Joseph', nom: 'MONDOU', sexe: 'M',
      naissance: null, deces: 1899, dateDeces: '14/10/1899',
      metier: 'Graveur à Marseille (confirmé : index Geneanet fonds MONDOU Marseille + témoignage Romain/grand-mère)',
      lieu: 'décédé à Marseille le 14/10/1899 (acte de décès : archives.marseille.fr, décès lettres K-M 1899)',
      parents: ['mondou-pj', 'senilh-ac'], possiblement: true,
      confiance: 60,
      note: "Père de Marie-Jeanne Mondou (1899-1991). Source : index Geneanet fonds MONDOU Marseille (14/12/2026) : Clément Joseph Mondou, graveur, décédé à Marseille le 14/10/1899, fils de Pierre Joseph Mondou (1819-1902, maître menuisier, Montauban 82) × Adèle Clémence Senilh (1821-1908, Montauban, mariage 06/09/1841 — arbre zlc061, 15/12/2026) : la branche Mondou semble originaire de Montauban avant Marseille. HOMONYMIE (15/12/2026) : l’arbre Geneanet zlc061 mentionne un autre Clément Joseph Mondou (1872-1941) présenté comme père de Marie-Jeanne — homonyme probable ; à démêler sur l’acte de naissance de Marie-Jeanne (17/02/1899) et l’acte de mariage Marguet-Mondou (08/04/1919), archives.marseille.fr."
    },
    'mihiere-hh': {
      prenom: 'Hortense Henriette', nom: 'MIHIÈRE', sexe: 'F',
      parents: null, possiblement: true,
      confiance: 60,
      note: "Mère de Marie-Jeanne Mondou (1899-1991), épouse de Clément Joseph Mondou. Source : index Geneanet fonds MONDOU Marseille (14/12/2026). Geneanet (15/12/2026) la mentionne née vers 1872-1884 à Marseille, décédée 1941-1965 selon les arbres (dates contradictoires) ; zlc061/nicoleb658 la rattachent à un mariage avec Auguste Jean MONDOU en 1924 — homonyme probable. À vérifier sur les actes de Marseille (naissance Marie-Jeanne 1899, mariage 1919)."
    },
    'mondou-pj': {
      prenom: 'Pierre Joseph', nom: 'MONDOU', sexe: 'M',
      naissance: 1819, deces: 1902,
      metier: 'Maître menuisier',
      lieu: 'Montauban (82) ; marié le 06/09/1841 à Montauban à Adèle Clémence Senilh (1821-1908)',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — arbre zlc061 (Lionel Le Tallec), fiche Adèle Clémence Senilh × Pierre Joseph Mondou', url: 'https://gw.geneanet.org/zlc061?lang=fr&n=senilh&oc=0&p=adele+clemence' },
        { titre: 'Archives départementales du Tarn-et-Garonne — état civil en ligne (Montauban)', url: 'http://www.archives82.fr/rechercher-et-consulter/etat-des-fonds/toutes-periodes/etat-civil.html' }
      ],
      confiance: 70,
      note: "Grand-père maternel de Marie-Jeanne Mondou, père de Clément Joseph Mondou. Source : arbre Geneanet zlc061 + a.gaudin.free.fr (15/12/2026) : Pierre Joseph Mondou, maître menuisier, né en 1819, décédé en 1902, marié le 06/09/1841 à Montauban (82) à Adèle Clémence Senilh (née 1821 à Montauban, décédée 1908). Actes à vérifier : archives82.fr (Montauban, naissances 1819, mariage 1841, décès 1902)."
    },
    'senilh-ac': {
      prenom: 'Adèle Clémence', nom: 'SENILH', sexe: 'F',
      naissance: 1821, deces: 1908,
      lieu: 'née à Montauban (82) ; mariée le 06/09/1841 à Montauban à Pierre Joseph Mondou (maître menuisier)',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — arbre zlc061, fiche Adèle Clémence Senilh', url: 'https://gw.geneanet.org/zlc061?lang=fr&n=senilh&oc=0&p=adele+clemence' },
        { titre: 'Archives du Tarn-et-Garonne — état civil (Montauban)', url: 'http://www.archives82.fr/rechercher-et-consulter/etat-des-fonds/toutes-periodes/etat-civil.html' },
        { titre: 'Moteur de recherche archives82 — document FRAD082_IR_01051', url: 'https://recherche.archives82.fr/document/FRAD082_IR_01051' }
      ],
      confiance: 70,
      note: "Grand-mère maternelle de Marie-Jeanne Mondou, mère de Clément Joseph Mondou. Source : arbre Geneanet zlc061 (15/12/2026) : née en 1821 à Montauban, décédée en 1908, mariée le 06/09/1841 à Montauban à Pierre Joseph Mondou (1819-1902, maître menuisier). Actes à vérifier sur archives82.fr."
    },
    'marguet-fja': {
      prenom: 'François Joseph Augustin', nom: 'MARGUET', sexe: 'M',
      parents: null, possiblement: true,
      confiance: 40,
      note: "Père de Joseph Émile Médard Marguet. Source : Geneanet arbre pampero21 (14/12/2026). Naissance dans le Jura selon Romain — à confirmer."
    },
    'corbet-mfe': {
      lieu: 'Ranchot (Jura) — mariage avec François Joseph Augustin Marguet à Ranchot selon Romain (14/12/2026)',
      prenom: 'Marie Françoise Esther', nom: 'CORBET', sexe: 'F',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Archives du Jura — registres de Ranchot (naissances, mariages, décès)', url: 'https://archives39.fr/ark:/36595/pnvf1h2ztmb7' },
        { titre: 'Archives du Jura — recherche ciblée', url: 'https://archives39.fr/search/form/1eb1f0a3-b7ba-4c8a-bdae-395b322800e4' }
      ],
      confiance: 40,
      note: "Mère de Joseph Émile Médard Marguet. Mariage avec François Joseph Augustin Marguet à Ranchot (Jura) selon Romain (14/12/2026) — acte à lire : archives39.fr, Ranchot, cote 3E/6323 (mariages 1863-1872). Source : arbre pampero21."
    },
    'christiane': {
      prenom: 'Christiane', nom: 'GRANIER', sexe: 'F',
      naissance: 1922, deces: 2006, dateNaissance: '25/06/1922', dateDeces: '16/11/2006',
      lieu: 'née à Alger, mariée le 05/11/1942 à Alger (A. F. A. Marguet), remariée le 23/02/1963 (A. E. Dufaud), décédée à Marseille 5e',
      parents: ['granier-louis-ja', 'sciaccaluga-andrea'],
      liens: [
        { titre: 'Geneanet — fiche GRANIER Christiane (arbres dsammut, nicoleb658, pierrebenoliel)', url: 'https://www.geneanet.org/fonds/individus/?go=1&nom=GRANIER&prenom=Christiane&place__0__=Alger&size=50' },
        { titre: 'Arbre dsammut — fiche Christiane Granier (ascendance jusqu’aux grands-parents)', url: 'https://gw.geneanet.org/dsammut?lang=fr&n=granier&p=christiane' }
      ],
      confiance: 95,
      note: "Parents trouvés le 14/12/2026 : Geneanet (3 arbres concordants : dsammut, nicoleb658, pierrebenoliel) + fichier décès INSEE (deces.matchid.io : née 25/06/1922 Alger, décédée 16/11/2006 Marseille 5e, acte n°1204). Père : Louis Justin Alexis Granier ; mère : Andréa Assomption Sciaccaluga. Source image : Ressource/Gebea.png (Granier) ; genae2.pdf indique « Grandin »."
    },

    // ===== Branche GRANIER / SCIACCALUGA (recherche 14/12/2026) =====
    'granier-louis-ja': {
      prenom: 'Louis Justin Alexis', nom: 'GRANIER', sexe: 'M',
      naissance: 1897, dateNaissance: '03/12/1897',
      lieu: 'né à Douera (16054, Alger), décédé à Alger',
      parents: ['granier-henri-louis', 'lescornel-catherine-helene'],
      confiance: 85,
      note: "Source : Geneanet 14/12/2026 (arbres dsammut et nicoleb658 concordants) : né 03/12/1897 à Douera, marié 11/08/1921 à Andréa Assomption Sciaccaluga, 1 enfant (Christiane). Année de décès inconnue."
    },
    'sciaccaluga-andrea': {
      prenom: 'Andréa Assomption', nom: 'SCIACCALUGA', sexe: 'F',
      naissance: 1896, dateNaissance: '04/08/1896',
      lieu: 'née à Mustapha (Alger), décédée à Alger',
      parents: ['sciaccaluga-jean-louis', 'marquet-angele-marie'],
      confiance: 85,
      note: "Source : Geneanet 14/12/2026 (arbres dsammut et nicoleb658 concordants) : née 04/08/1896 à Mustapha, mariée 11/08/1921 à Louis Justin Alexis Granier, 1 enfant (Christiane). Année de décès inconnue."
    },
    'granier-henri-louis': {
      prenom: 'Henri Louis', nom: 'GRANIER', sexe: 'M',
      naissance: 1858, deces: 1913,
      lieu: 'Algérie, marié en 1889',
      parents: null,
      confiance: 80,
      note: "Source : Geneanet 14/12/2026 (arbre dsammut, fiche Christiane Granier, grands-parents paternels : Henri Louis Granier 1858-1913 (m. 1889) × Catherine Hélène Lescornel 1867-1960 ; père de Louis Justin Alexis 1897). Grands-parents non trouvés. Oncles/tantes : Fernand Auguste Granier 1890-1941, Adèle Mathilde Paule Granier 1892-1974, Henri Louis Emile Granier 1894-."
    },
    'lescornel-catherine-helene': {
      prenom: 'Catherine Hélène', nom: 'LESCORNEL', sexe: 'F',
      naissance: 1867, deces: 1960,
      lieu: 'Algérie, mariée en 1889',
      parents: null,
      confiance: 80,
      note: "Source : Geneanet 14/12/2026 (arbre dsammut, fiche Christiane Granier : Catherine Hélène Lescornel 1867-1960, mariée 1889 à Henri Louis Granier 1858-1913)."
    },
    'sciaccaluga-jean-louis': {
      prenom: 'Jean-Louis', nom: 'SCIACCALUGA', sexe: 'M',
      naissance: 1855, deces: null,
      lieu: 'Algérie, marié en 1887',
      parents: null,
      confiance: 80,
      note: "Source : Geneanet 14/12/2026 (arbre dsammut, fiche Christiane Granier, grands-parents maternels : Jean-Louis Sciaccaluga 1855- (m. 1887) × Angèle Marie Marquet 1860- ; père d'Andréa Assomption (1896)."
    },
    'marquet-angele-marie': {
      prenom: 'Angèle Marie', nom: 'MARQUET', sexe: 'F',
      naissance: 1860, deces: null,
      lieu: 'Algérie, mariée en 1887',
      parents: null,
      confiance: 80,
      note: "Source : Geneanet 14/12/2026 (arbre dsammut, fiche Christiane Granier : Angèle Marie Marquet 1860-, mariée 1887 à Jean-Louis Sciaccaluga 1855-)."
    },
    'louis-b': {
      metier: 'Docteur en médecine, stomatologue',
      prenom: 'Louis', nom: 'BOUTROUX', sexe: 'M',
      complet: 'Louis Désiré Léon Boutroux',
      naissance: 1893, deces: 1977,
      lieu: 'docteur en médecine, stomatologue ; marié le 17/04/1922 à Cordemais (44) à Marie Thérèse Anna Daniel du Mortier',
      parents: ['leon-b', 'marie-berranger'],
      liens: [
        { titre: 'Geneanet — arbre luciel02, fiche Louis Boutroux (1893-1977)', url: 'https://gw.geneanet.org/luciel02?lang=fr&n=boutroux&p=louis' }
      ],
      confiance: 95,
      note: "Source : Ressource/Gebea.png (1893-1977). Validé par Romain, 13/12/2026. Recherche 14/12/2026 (Geneanet, arbres luciel02 / pilif57 / gebane86 / jobertth concordants) : fils de Louis Désiré Léon « Léon » Boutroux (1851-1921, chimiste) et de Marie BERRANGER (1862-), mariés le 05/09/1888 à Nantes (acte n° 121). NB : Amélie Marie BÉNÉ (1859-1885) était la PREMIÈRE épouse du père (m. 1880, décédée 1885) — ce n’est PAS la mère de Louis (né 1893). Fratrie : Thérèse 1890-1960, Paul 1891-1915, Henri Marie 1894-1916, Anne 1896-, Adélaïde 1900-1981, Elisabeth 1902-1997, Geneviève Marie 1904-2001 ; demi-sœur Henriette Hortense 1882- (fille d’Amélie Béné). Mariage le 17/04/1922 à Cordemais (44) avec Marie Thérèse Anna Daniel du Mortier."
    },
    // --- Fratrie de Louis Boutroux (1893-1977), enfants de Léon Boutroux × Marie Berranger (arbre luciel02) ---
    // (masquées de l'arbre, listées dans la section « Fratrie »)
    'b-therese': { prenom: 'Thérèse', nom: 'BOUTROUX', sexe: 'F', naissance: 1890, deces: 1960, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux (1893-1977). Source : arbre Geneanet luciel02 (14/12/2026)." },
    'b-paul': { prenom: 'Paul', nom: 'BOUTROUX', sexe: 'M', naissance: 1891, deces: 1915, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'b-henri-marie': { prenom: 'Henri Marie', nom: 'BOUTROUX', sexe: 'M', naissance: 1894, deces: 1916, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'b-anne': { prenom: 'Anne', nom: 'BOUTROUX', sexe: 'F', naissance: 1896, deces: null, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'b-adelaide': { prenom: 'Adélaïde', nom: 'BOUTROUX', sexe: 'F', naissance: 1900, deces: 1981, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'b-elisabeth': { prenom: 'Elisabeth', nom: 'BOUTROUX', sexe: 'F', naissance: 1902, deces: 1997, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'b-genevieve': { prenom: 'Geneviève Marie', nom: 'BOUTROUX', sexe: 'F', naissance: 1904, deces: 2001, parents: ['leon-b', 'marie-berranger'], possiblement: true, confiance: 70, note: "Fratrie de Louis Boutroux. Source : arbre luciel02 (14/12/2026)." },
    'bene-amelie': { prenom: 'Amélie Marie', nom: 'BÉNÉ', sexe: 'F', naissance: 1859, deces: 1885, parents: null, possiblement: true, confiance: 70, note: "Première épouse de Louis Désiré Léon Boutroux (m. 1880, décédée 1885). Source : arbres Geneanet luciel02/pilif57 (14/12/2026)." },
    'b-henriette-hortense': { prenom: 'Henriette Hortense', nom: 'BOUTROUX', sexe: 'F', naissance: 1882, deces: null, parents: ['leon-b', 'bene-amelie'], possiblement: true, confiance: 70, note: "Demi-sœur de Louis Boutroux (fille d’Amélie Béné, 1re épouse du père). Source : arbre luciel02 (14/12/2026)." },
    // --- Fratrie de Léon Boutroux (1851-1921), enfants de Louis Adrien Boutroux ---
    'boutroux-alfred': { prenom: 'Alfred Louis Léon', nom: 'BOUTROUX', sexe: 'M', naissance: 1847, deces: null, parents: ['louis-a', 'suzanne-h-blanchard'], possiblement: true, confiance: 75, note: "Frère d’Émile et de Léon Boutroux. Source : arbres Geneanet luciel02/pierredriout (14/12/2026)." },
    'boutroux-timoleon': { prenom: 'Timoléon Adrien', nom: 'BOUTROUX', sexe: 'M', naissance: 1853, deces: 1921, parents: ['louis-a', 'suzanne-h-blanchard'], possiblement: true, confiance: 75, note: "Frère d’Émile et de Léon Boutroux. Source : arbres luciel02/pierredriout (14/12/2026)." },
    'boutroux-mcl': { prenom: 'Marie Christine Louise', nom: 'BOUTROUX', sexe: 'F', naissance: 1863, deces: 1896, parents: ['louis-a', 'du-villard-cf'], possiblement: true, confiance: 70, note: "Fille de Louis Adrien Boutroux × Christine Du Villard (2e mariage 1862). Source : arbres pierredriout/luciel02 (14/12/2026)." },
    'boutroux-la': { prenom: 'Louise Adrienne', nom: 'BOUTROUX', sexe: 'F', naissance: 1881, deces: 1973, parents: ['louis-a', 'du-villard-cf'], possiblement: true, confiance: 75, note: "Fille de Louis Adrien Boutroux × Christine Du Villard ; mariée 1910 à Pierre Joseph Louis Villey-Desmeserets (1879-1933). Source : arbres pilif57/pierredriout (14/12/2026)." },
    'marie-berranger': {
      prenom: 'Marie', nom: 'BERRANGER', sexe: 'F',
      naissance: 1862, dateNaissance: '26/04/1862',
      lieu: 'née à Nantes (44)',
      parents: ['paul-berranger', 'marie-desvignes'],
      liens: [
        { titre: 'Geneanet — arbre luciel02, fiche Marie Berranger (acte de mariage Nantes 1888 n° 121)', url: 'https://gw.geneanet.org/luciel02?lang=fr&n=berranger&p=marie' }
      ],
      confiance: 90,
      note: "Mère de Louis Boutroux (1893-1977). Source : Geneanet arbre luciel02 (14/12/2026), fiche sourcée par l’acte de mariage (AM Nantes 1888, 5e canton, p. 62/88, n° 121) : née le 26/04/1862 à Nantes, fille de Paul Emile Marie Camille Berranger (1815-1896) et Marie Desvignes (ca 1832), mariée le 05/09/1888 à Nantes à Louis Désiré Léon Boutroux (1851-1921)."
    },
    'paul-berranger': {
      prenom: 'Paul Emile Marie Camille', nom: 'BERRANGER', sexe: 'M',
      naissance: 1815, deces: 1896,
      parents: null, possiblement: true,
      confiance: 60,
      note: "Père de Marie Berranger (1862-). Source : Geneanet arbre luciel02 (14/12/2026). Ses propres parents non trouvés."
    },
    'marie-desvignes': {
      prenom: 'Marie', nom: 'DESVIGNES', sexe: 'F',
      naissance: 1832, deces: null,
      parents: null, possiblement: true,
      confiance: 60,
      note: "Mère de Marie Berranger (1862-), « ca 1832- ». Source : Geneanet arbre luciel02 (14/12/2026)."
    },
    'marie-daniel': {
      prenom: 'Marie Thérèse Anna', nom: 'DANIEL du MORTIER', sexe: 'F',
      naissance: 1901, deces: 1970, dateNaissance: '29/10/1901', dateDeces: '06/07/1970',
      lieu: 'née à Nantes (44), mariée le 17/04/1922 à Louis Boutroux, décédée à Cordemais (44), demeurant à Préfailles',
      parents: ['daniel-amable', 'halot-marie-emma'],
      liens: [{ titre: 'Geneanet — fiche DANIEL du MORTIER Marie Thérèse Anna (arbres luciel02, pascalino11, vesseron, richbam1)', url: 'https://www.geneanet.org/fonds/individus/?go=1&nom=DANIEL+du+MORTIER&prenom=Marie+Th%C3%A9r%C3%A8se+Anna&size=50' }],
      confiance: 95,
      note: "Identité validée par Romain (utilisateur), 13/12/2026 (genae2.pdf « Marie Thérèse Anna Daniel » + Gebea.png « Marie T. A. »). Recherche 14/12/2026 (Geneanet, 5 arbres concordants) : née 29/10/1901 à Nantes, mariée 17/04/1922 à Louis Boutroux, décédée 06/07/1970 à Cordemais (44). Cause du décès non publique (acte de décès réservé à la famille en France)."
    },
    'daniel-amable': {
      prenom: 'Amable Marie Charles', nom: 'DANIEL du MORTIER', sexe: 'M',
      naissance: 1873, deces: null,
      lieu: 'Cordemais (44) — date exacte inconnue (ca 1873)',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre luciel02, branche DANIEL du MORTIER) : Amable Marie Charles Daniel du Mortier ca 1873-, marié à Marie Emma Halot ca 1876-, père de Marie Thérèse Anna (1901-1970). Ses propres parents non trouvés."
    },
    'halot-marie-emma': {
      prenom: 'Marie Emma', nom: 'HALOT', sexe: 'F',
      naissance: 1876, deces: null,
      lieu: 'ca 1876 — lieu et date exacts inconnus',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre luciel02, branche HALOT) : Marie Emma Halot ca 1876-, mariée à Amable Marie Charles Daniel du Mortier ca 1873-, mère de Marie Thérèse Anna (1901-1970)."
    },
    'jean-e': {
      prenom: 'Jean Eugène', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1906, deces: 1997, dateNaissance: '30/04/1906', dateDeces: '13/12/1997',
      lieu: 'né à Pau (64), marié le 07/06/1932 à Salindres (30) à Marie-Aimée Favre, décédé à Aix-en-Provence (13), acte n° 01357',
      parents: ['etcheberry-jacques', 'cabanne-marie'],
      liens: [{ titre: 'Geneanet — fiche ETCHEBERRY Jean Eugène (arbres jean8404, str115)', url: 'https://www.geneanet.org/fonds/individus/?go=1&nom=ETCHEBERRY&prenom=Jean+Eug%C3%A8ne&size=30' }],
      confiance: 95,
      note: "Identité validée par Romain (utilisateur), 13/12/2026 (Gebea.png + genae2.pdf, 1906-1997 ; ce n'est PAS le rugbyman né 1901). Recherche 14/12/2026 : INSEE/acte-deces.fr acte n° 01357 (né 30/04/1906 Pau, décédé 13/12/1997 Aix-en-Provence) + Geneanet arbres jean8404 et str115 concordants (mariage 07/06/1932 Salindres avec Marie-Aimée Joséphine Favre)."
    },
    'etcheberry-jacques': {
      prenom: 'Jacques', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1865, deces: 1919,
      lieu: 'marié en 1895 à Marie Cabanné',
      parents: ['etcheberry-bernard', 'iribe-felicie'],
      confiance: 85,
      note: "Source : Geneanet 14/12/2026 (arbres jean8404 et str115, branche ETCHEBERRY) : Jacques Etcheberry 1865-1919, marié 1895 à Marie Cabanné 1871-1964, père de Jean Eugène (1906-1997) et de Jeanne/Jules/Charles/Jacques."
    },
    'cabanne-marie': {
      prenom: 'Marie', nom: 'CABANNÉ', sexe: 'F',
      naissance: 1871, deces: 1964,
      parents: ['cabanne-jean', 'supervielle-catherine'], lienIncertain: true,
      liens: [
        { titre: 'Geneanet — fiche CABANNÉ Marie (arbre jean8404, parents indiqués)', url: 'https://gw.geneanet.org/jean8404?lang=fr&n=cabanne&p=marie' },
        { titre: 'Geneanet — fiche CABANNÉ Marie (arbre mauleon64, même filiation)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=cabanne&p=marie' },
        { titre: 'Gen&O — mariage ETCHEBERRY Jacques × CABANNÉ Marie, Oloron 1895 (AD64 5 MI 422/14)', url: 'https://geneoweb.fr/actes/acte_mari.php?xid=132830&xct=5832' }
      ],
      confiance: 85,
      note: "Source initiale : Geneanet 14/12/2026 (arbres jean8404, str115, geneango, vasseurguy) : Marie Cabanné 1871-1964, mariée 1895 à Jacques Etcheberry (1865-1919). Recherche 19/12/2026 : les arbres jean8404 et mauleon64 indiquent Jean Cabanné (1834-1883) × Catherine Supervielle (1840-1922) comme parents ; geneango reprend cette filiation mais cite jean8404/str115 comme sources, donc sans confirmation indépendante supplémentaire. Gen&O confirme le mariage à Oloron en 1895 (AD64 5 MI 422/14, image FRAD064012_2MIEC422_0211.jpg), sans transcription des parents. Filiation ajoutée dans l'hypothétique avec accord de Romain 19/12/2026 ; lien incertain, À CONFIRMER sur l'acte de naissance de Marie (13/11/1871 à Oloron selon jean8404/mauleon64) ou l'acte de mariage du 16/02/1895. Ne pas consolider sans lecture de l'acte."
    },
    'cabanne-jean': {
      prenom: 'Jean', nom: 'CABANNÉ', sexe: 'M',
      naissance: 1834, deces: 1883, dateNaissance: '08/02/1834', dateDeces: '12/07/1883',
      lieu: 'né à Cardesse (64), boulanger, décédé à Oloron-Sainte-Marie (64)',
      parents: ['cabanne-pierre-1796', 'mirande-david-marie-1800'], possiblement: true, lienIncertain: true,
      liens: [
        { titre: 'Geneanet — fiche CABANNÉ Jean (arbre jean8404)', url: 'https://gw.geneanet.org/jean8404?lang=fr&n=cabanne&p=jean' },
        { titre: 'Geneanet — fiche CABANNÉ Jean (arbre mauleon64)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=cabanne&p=jean' },
        { titre: 'Geneanet — fiche de Marie Mirande dit David (arbre jeannotzippo, enfants et actes)', url: 'https://gw.geneanet.org/jeannotzippo?lang=fr&n=mirande+dit+david&oc=1&p=marie' }
      ],
      confiance: 70,
      note: "Source : Geneanet 19/12/2026 (arbres concordants jean8404 et mauleon64) : Jean Cabanné, né le 08/02/1834 à Cardesse, boulanger, mort en 1883 ; jean8404 précise le 12/07/1883 à Oloron-Sainte-Marie. Marié à Catherine Supervielle et père de Marie Cabanné selon ces arbres. Recherche complémentaire 19/12/2026 : jeannotzippo et lfabrice2 rattachent Jean à Pierre Cabanné × Marie Mirande dit David, mariés le 16/10/1824 à Cardesse ; jeannotzippo reproduit les transcriptions des actes de Marie. Filiation avec Marie À CONFIRMER sur l'acte de naissance de Marie ou son acte de mariage ; ajout hypothétique validé par Romain 19/12/2026."
    },
    'cabanne-pierre-1796': {
      prenom: 'Pierre', nom: 'CABANNÉ', sexe: 'M',
      naissance: 1796, deces: null,
      lieu: 'né à Monein (64) le 9 vendémiaire an V, vigneron métayer ; marié le 16/10/1824 à Cardesse (64) à Marie Mirande dit David',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche de Marie Mirande dit David (arbre jeannotzippo, mariage transcrit)', url: 'https://gw.geneanet.org/jeannotzippo?lang=fr&n=mirande+dit+david&oc=1&p=marie' },
        { titre: 'Geneanet — fiche de Marie Mirande-David (arbre lfabrice2, enfants dont Jean)', url: 'https://gw.geneanet.org/lfabrice2?lang=fr&n=mirande-david&p=marie' },
        { titre: 'Geneanet — fiche Pierre Cabanné junior (arbre mauleon64, version divergente sur ses parents)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=cabanne&p=pierre+junior' }
      ],
      confiance: 75,
      note: "Source : Geneanet 19/12/2026 (jeannotzippo, lfabrice2, mauleon64) et transcription de l'acte de mariage du 16/10/1824 à Cardesse (AD64 Cardesse an IV-1889 p386/1185, reproduite sur la fiche jeannotzippo de Marie Mirande dit David) : Pierre Cabanné, né à Monein le 9 vendémiaire an V (1796 ; jeannotzippo convertit en 29/09/1796, conversion à vérifier), vigneron métayer, marié à Marie Mirande dit David. Jean Cabanné (08/02/1834) figure parmi les enfants du couple dans jeannotzippo et lfabrice2. PARENTS DE PIERRE NON AJOUTÉS : l'acte de mariage transcrit Michel Cabanné × Jeanne Pedepeyrau, alors que mauleon64 indique Pierre Cabanné senior × Marie Plante ; contradiction à trancher sur les actes."
    },
    'mirande-david-marie-1800': {
      prenom: 'Marie', nom: 'MIRANDE dit DAVID', sexe: 'F',
      naissance: 1800, deces: 1873, dateNaissance: '15/05/1800', dateDeces: '10/10/1873',
      lieu: 'née à Cardesse (64), laboureuse, décédée à Cardesse (64) ; mariée le 16/10/1824 à Pierre Cabanné',
      parents: ['mirande-david-jean-1778', 'guilhem-catherine-1776'], possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche de Marie Mirande dit David (arbre jeannotzippo, naissance et mariage transcrits)', url: 'https://gw.geneanet.org/jeannotzippo?lang=fr&n=mirande+dit+david&oc=1&p=marie' },
        { titre: 'Geneanet — fiche de Marie Mirande-David (arbre lfabrice2)', url: 'https://gw.geneanet.org/lfabrice2?lang=fr&n=mirande-david&p=marie' }
      ],
      confiance: 85,
      note: "Source : acte de naissance retranscrit sur Geneanet jeannotzippo (AD64 Cardesse 1642-1835 p1078/1372) : née le 15/05/1800 (25 floréal an VIII) à Cardesse, fille de Jean Mirande dit David et Catherine Guilhem ; acte de mariage du 16/10/1824 (AD64 Cardesse an IV-1889 p386/1185). Décès le 10/10/1873 à Cardesse selon lfabrice2 et plusieurs arbres concordants. Jean Cabanné (08/02/1834) figure parmi les enfants du couple dans jeannotzippo et lfabrice2. Branche conservée hypothétique tant que l'acte de naissance de Jean n'a pas été lu."
    },
    'mirande-david-jean-1778': {
      prenom: 'Jean', nom: 'MIRANDE dit DAVID', sexe: 'M',
      naissance: 1778, deces: 1847,
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche de Marie Mirande dit David (arbre jeannotzippo)', url: 'https://gw.geneanet.org/jeannotzippo?lang=fr&n=mirande+dit+david&oc=1&p=marie' },
        { titre: 'Geneanet — fiche de Marie Mirande-David (arbre lfabrice2)', url: 'https://gw.geneanet.org/lfabrice2?lang=fr&n=mirande-david&p=marie' }
      ],
      confiance: 80,
      note: "Source : fiches Geneanet jeannotzippo et lfabrice2, avec transcriptions des actes de naissance (1800) et de mariage (1824) de leur fille Marie : Jean Mirande dit David (1778-1847) × Catherine Guilhem (1776-1823), parents de Marie Mirande dit David. Dates issues des arbres, à vérifier sur les actes individuels."
    },
    'guilhem-catherine-1776': {
      prenom: 'Catherine', nom: 'GUILHEM', sexe: 'F',
      naissance: 1776, deces: 1823,
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche de Marie Mirande dit David (arbre jeannotzippo)', url: 'https://gw.geneanet.org/jeannotzippo?lang=fr&n=mirande+dit+david&oc=1&p=marie' },
        { titre: 'Geneanet — fiche de Marie Mirande-David (arbre lfabrice2)', url: 'https://gw.geneanet.org/lfabrice2?lang=fr&n=mirande-david&p=marie' }
      ],
      confiance: 80,
      note: "Source : fiches Geneanet jeannotzippo et lfabrice2, avec transcriptions des actes de naissance (1800) et de mariage (1824) de leur fille Marie : Catherine Guilhem (1776-1823) × Jean Mirande dit David (1778-1847), parents de Marie Mirande dit David. Dates issues des arbres, à vérifier sur les actes individuels."
    },
    'supervielle-catherine': {
      prenom: 'Catherine', nom: 'SUPERVIELLE', sexe: 'F',
      naissance: 1840, deces: 1922,
      lieu: 'née à Moumour (64), boulangère, décédée en février 1922 à Oloron-Sainte-Marie (64)',
      parents: ['supervielle-pierre-1807', 'roncalez-claire-1808'], possiblement: true, lienIncertain: true,
      liens: [
        { titre: 'Geneanet — fiche SUPERVIELLE Catherine (arbre jean8404)', url: 'https://gw.geneanet.org/jean8404?lang=fr&n=supervielle&p=catherine' },
        { titre: 'Geneanet — fiche SUPERVIELLE Catherine (arbre mauleon64)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=supervielle&p=catherine' },
        { titre: 'Geneanet — fiche Catherine Supervielle (arbre minjoulatrey, naissance 1838)', url: 'https://gw.geneanet.org/minjoulatrey?lang=fr&n=supervielle&p=catherine' }
      ],
      confiance: 70,
      note: "Source initiale : Geneanet 19/12/2026 (jean8404 et mauleon64) : Catherine Supervielle, née en 1840 à Moumour, boulangère, décédée en février 1922 à Oloron-Sainte-Marie, mariée à Jean Cabanné et mère de Marie Cabanné. Recherche complémentaire 19/12/2026 : minjoulatrey, geneango et mauleon64 indiquent Pierre Supervielle dit Calonge × Claire Roncalez comme parents. AJOUT AVEC RÉSERVES validé par Romain 19/12/2026. CONFLITS DOCUMENTÉS : naissance de Catherine le 17/09/1838 à Moumour selon minjoulatrey, contre 1840 selon jean8404/geneango/mauleon64 — la valeur 1840 est conservée dans la fiche en attendant l'acte ; décès de Claire Roncalez le 06/11/1856 selon mauleon64 contre le 15/11/1856 selon minjoulatrey. Filiation avec Marie et dates À CONFIRMER sur les actes ; ne pas consolider sans vérification."
    },
    'supervielle-pierre-1807': {
      prenom: 'Pierre', nom: 'SUPERVIELLE dit CALONGE', sexe: 'M',
      naissance: 1807, deces: 1846, dateNaissance: '06/11/1807', dateDeces: '18/10/1846',
      lieu: 'né à Moumour (64), décédé à Moumour (64) ; marié le 24/02/1833 à Claire Roncalez',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche Pierre Supervielle dit Calonge (arbre minjoulatrey)', url: 'https://gw.geneanet.org/minjoulatrey?lang=fr&n=supervielle+dit+calonge&oc=1&p=pierre' },
        { titre: 'Geneanet — fiche de Claire Roncalez (arbre minjoulatrey)', url: 'https://gw.geneanet.org/minjoulatrey?lang=fr&n=roncalez&p=claire' },
        { titre: 'Geneanet — fiche Pierre Supervielle junior (arbre mauleon64)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=supervielle&p=pierre+junior' }
      ],
      confiance: 80,
      note: "Source : Geneanet 19/12/2026 (minjoulatrey et mauleon64) : Pierre Supervielle dit Calonge, né le 06/11/1807 à Moumour et décédé le 18/10/1846 à Moumour selon minjoulatrey, marié le 24/02/1833 à Claire Roncalez ; mauleon64 indique seulement le mariage en février 1833. Père de Catherine Supervielle selon minjoulatrey, geneango et mauleon64. Ajout avec réserves validé par Romain 19/12/2026 ; dates à vérifier sur les actes. Ne pas confondre avec son père homonyme Pierre Supervielle dit Calonge (1750-1824), non ajouté ici."
    },
    'roncalez-claire-1808': {
      prenom: 'Claire', nom: 'RONCALEZ', sexe: 'F',
      naissance: 1808, deces: 1856, dateNaissance: '20/11/1808',
      lieu: 'née à Moumour (64), décédée à Moumour en novembre 1856 (06 ou 15 selon les sources) ; mariée le 24/02/1833 à Pierre Supervielle dit Calonge',
      parents: null, possiblement: true,
      liens: [
        { titre: 'Geneanet — fiche de Claire Roncalez (arbre minjoulatrey, décès 15/11/1856)', url: 'https://gw.geneanet.org/minjoulatrey?lang=fr&n=roncalez&p=claire' },
        { titre: 'Geneanet — fiche de Claire Roncalez (arbre mauleon64, décès 06/11/1856)', url: 'https://gw.geneanet.org/mauleon64?lang=fr&n=roncalez&p=claire' },
        { titre: 'Geneanet — fiche de Pierre Supervielle dit Calonge (arbre minjoulatrey)', url: 'https://gw.geneanet.org/minjoulatrey?lang=fr&n=supervielle+dit+calonge&oc=1&p=pierre' }
      ],
      confiance: 75,
      note: "Source : Geneanet 19/12/2026 (minjoulatrey et mauleon64) : Claire Roncalez, née le 20/11/1808 à Moumour selon les deux arbres, mariée le 24/02/1833 à Pierre Supervielle dit Calonge selon minjoulatrey (février 1833 selon mauleon64), mère de Catherine Supervielle. DÉCÈS CONTRADICTOIRE : 06/11/1856 à Moumour selon mauleon64 contre 15/11/1856 à Moumour selon minjoulatrey ; aucune dateDeces structurée n'est donc retenue. Ajout avec réserves validé par Romain 19/12/2026 ; à vérifier sur les actes."
    },
    'etcheberry-bernard': {
      prenom: 'Bernard', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1819, deces: 1898,
      lieu: 'marié en 1852 à Félicie Iribe Jargoyhen',
      parents: ['etcheberry-jean-1771', 'mercy-marie'],
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre str115, branche ETCHEBERRY) : Bernard Etcheberry 1819-1898, marié 1852 à Félicie Iribe Jargoyhen 1824-1897, père de Jacques (1865-1919)."
    },
    'iribe-felicie': {
      prenom: 'Félicie', nom: 'IRIBE JARGOYHEN', sexe: 'F',
      naissance: 1824, deces: 1897,
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre str115) : Félicie Iribe Jargoyhen 1824-1897, mariée 1852 à Bernard Etcheberry (1819-1898)."
    },
    'etcheberry-jean-1771': {
      prenom: 'Jean', nom: 'ETCHEBERRY', sexe: 'M',
      naissance: 1771, deces: 1847,
      parents: null,
      confiance: 60,
      note: "Source : Geneanet 14/12/2026 (arbres jean8404 / str115) : Jean Etcheberry 1771-1847, marié 1818 à Marie Mercy Urrutibehety 1787-1869, père de Bernard (1819-1898)."
    },
    'mercy-marie': {
      prenom: 'Marie', nom: 'MERCY URRUTIBEHETY', sexe: 'F',
      naissance: 1787, deces: 1869,
      parents: null,
      confiance: 60,
      note: "Source : Geneanet 14/12/2026 (arbre str115) : Marie Mercy Urrutibehety 1787-1869, mariée 1818 à Jean Etcheberry (1771-1847)."
    },
    'marie-aimee': {
      prenom: 'Marie-Aimée', nom: 'FAVRE', sexe: 'F',
      naissance: 1903, deces: 1979,
      parents: ['madeleine', 'leon-favre'],
      confiance: 100,
      note: "Source : Ressource/Gebea.png + genae2.pdf ; lien avec Marie-Madeleine Berthier + Léon Favre confirmé oralement par Romain, 13/12/2026. Validé par Romain (utilisateur), 13/12/2026."
    },

    // ===== Personnes avec page Wikipédia (conservées avec métier + lien) =====
    'leon-b': {
      prenom: 'Léon', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1851, deces: 1921,
      dateNaissance: '16/04/1851', dateDeces: '24/04/1921',
      lieu: 'né à Montrouge, mort à Besançon',
      parents: ['louis-a', 'suzanne-h-blanchard'],
      metier: 'Chimiste, professeur à la faculté des sciences de Besançon (élève de Pasteur)',
      liens: [
        { titre: 'Wikipédia — Léon Boutroux', url: 'https://fr.wikipedia.org/wiki/L%C3%A9on_Boutroux' },
        { titre: 'BnF Data — Léon Boutroux (1851-1921)', url: 'https://data.bnf.fr/13475523/leon_boutroux/' }
      ],
      confiance: 85, possiblement: true,
      note: "Source : Ressource/Gebea.png (1851-1921). Identification avec le chimiste Léon Boutroux (frère d'Émile Boutroux, père de Louis Boutroux) d'après Wikipédia/BnF (13/12/2026) — homonymie à confirmer. Épouses (Geneanet luciel02/pilif57, 14/12/2026) : Amélie Marie Béné (1859-1885, m. 1880) puis Marie Berranger (1862-, m. 05/09/1888 à Nantes — mère de Louis Boutroux 1893-1977)."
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
      note: "Source : Wikipédia (13/12/2026). Frère de Léon Boutroux (chimiste) — mêmes parents (Louis Adrien Boutroux × Suzanne Hortense Blanchard). Épouse Aline Poincaré (09/10/1878, voir fiche) ; fils Pierre Léon Boutroux (1880-1922, mathématicien, voir fiche pierre-boutroux-math) et Louise Boutroux (épouse Pierre Villey)."
    },
    'pierre-f-duchesne': {
      prenom: 'Pierre-François', nom: 'DUCHESNE', sexe: 'M',
      naissance: 1743, deces: 1814,
      dateNaissance: '06/10/1743', dateDeces: '31/03/1814',
      lieu: 'né à Romans-sur-Isère, mort à Grenoble',
      parents: null,
      metier: 'Avocat au Parlement du Dauphiné (bâtonnier 1788), député de la Drôme',
      liens: [{ titre: 'Wikipédia — Pierre-François Duchesne', url: 'https://fr.wikipedia.org/wiki/Pierre-Fran%C3%A7ois_Duchesne' }],
      confiance: 90,
      note: "Source : Ressource/Gebea.png (1743-1814, « Pierre F. Duchesne ») + Wikipédia (13/12/2026). Marié à Rose-Euphrasine Périer le 01/10/1766 à Grenoble. Parents (Antoine Duchesne × Marie-Louise Enfantin) retirés de cette version."
    },
    'philippine': {
      prenom: 'Rose-Philippine (sainte Philippine)', nom: 'DUCHESNE', sexe: 'F',
      complet: 'Sainte Rose-Philippine Duchesne (29/08/1769 Grenoble – 18/04/1852 Saint-Charles, Missouri, USA)',
      naissance: 1769, deces: 1852,
      dateNaissance: '29/08/1769', dateDeces: '18/04/1852',
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      metier: 'Religieuse (Sœurs de Saint-Joseph de Cluny), missionnaire aux USA, sainte (canonisée 1988)',
      liens: [{ titre: 'Wikipédia — Philippine Duchesne', url: 'https://fr.wikipedia.org/wiki/Philippine_Duchesne' }],
      confiance: 95, possiblement: true,
      note: "Source : Wikipédia (13/12/2026). Sœur d'Adélaïde H. Duchesne (1779-1824) selon sources publiques — à confirmer par les actes de Grenoble."
    },
    'claude-r': {
      prenom: 'Claude Romain', nom: 'LAUZE DE PERRET', sexe: 'M',
      naissance: 1747, deces: 1793,
      dateNaissance: '28/02/1747', dateDeces: '31/10/1793',
      lieu: 'né à Apt (Vaucluse), guillotiné à Paris',
      parents: null,
      metier: 'Avocat, député des Bouches-du-Rhône à la Convention (Girondin), guillotiné en 1793',
      liens: [
        { titre: 'Wikipédia — Claude Romain Lauze de Perret', url: 'https://fr.wikipedia.org/wiki/Claude_Romain_Lauze_de_Perret' },
        { titre: 'BnF Data — Claude Romain Lauze de Perret (1747-1793)', url: 'https://data.bnf.fr/fr/ark:/12148/cb121855345' }
      ],
      confiance: 85, possiblement: true,
      note: "Source : Ressource/Gebea.png (« Claude R. Lauze De P. », 1747-1793). Identification avec Claude Romain Lauze de Perret d'après Wikipédia/BnF (13/12/2026) — à confirmer."
    },
    'jacques-perier': {
      prenom: 'Jacques II', nom: 'PÉRIER', sexe: 'M',
      naissance: 1703, deces: 1782,
      parents: null,
      metier: 'Négociant et manufacturier grenoblois, consul de Grenoble',
      liens: [{ titre: 'Wikipédia — Jacques II Perier', url: 'https://fr.wikipedia.org/wiki/Jacques_II_Perier' }],
      confiance: 90,
      note: "Source : Wikipédia + Geneanet publics (13/12/2026). Père de Rose-Euphrasine Périer. Famille Périer (banquiers/industriels du Dauphiné)."
    },

    // ===== Famille Poincaré (alliée par Aline Poincaré, épouse d'Émile Boutroux) =====
    'pierre-boutroux-math': {
      prenom: 'Pierre Léon', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1880, deces: 1922,
      dateNaissance: '06/12/1880', dateDeces: '1922 (25/06 ou 15/08 selon sources)',
      lieu: 'né à Paris 5e',
      parents: ['emile-boutroux', 'aline-poincare'],
      metier: 'Mathématicien, historien des sciences, professeur à la Sorbonne et au Collège de France',
      liens: [{ titre: 'Wikipédia — Pierre Boutroux (mathématicien)', url: 'https://fr.wikipedia.org/wiki/Pierre_Boutroux' }],
      confiance: 95,
      note: "Source : Wikipédia (13/12/2026). Fils d'Émile Boutroux × Aline Poincaré (sœur d'Henri Poincaré). Neveu de Léon Boutroux (chimiste). Ne pas confondre avec le grand-père Pierre Boutroux (1932)."
    },
    'aline-poincare': {
      prenom: 'Aline', nom: 'POINCARÉ', sexe: 'F',
      naissance: 1856, deces: 1919,
      parents: ['leon-poincare', 'eugenie-launois'],
      liens: [{ titre: 'Wikipédia — Famille Poincaré', url: 'https://fr.wikipedia.org/wiki/Famille_Poincar%C3%A9' }],
      confiance: 95,
      note: "Source : Wikipédia (13/12/2026). Sœur d'Henri Poincaré. Épouse d'Émile Boutroux le 09/10/1878 à Nancy."
    },
    'henri-poincare': {
      prenom: 'Henri', nom: 'POINCARÉ', sexe: 'M',
      naissance: 1854, deces: 1912,
      dateNaissance: '29/04/1854', dateDeces: '17/07/1912',
      lieu: 'né à Nancy, mort à Paris',
      parents: ['leon-poincare', 'eugenie-launois'],
      metier: 'Mathématicien (géométrie, topologie, mécanique céleste, physique mathématique)',
      liens: [{ titre: 'Wikipédia — Henri Poincaré', url: 'https://fr.wikipedia.org/wiki/Henri_Poincar%C3%A9' }],
      confiance: 100,
      note: "Source : Wikipédia (13/12/2026). Frère d'Aline Poincaré (épouse d'Émile Boutroux) — donc oncle par alliance de la famille Boutroux. Cousin germain de Raymond Poincaré."
    },
    'leon-poincare': {
      prenom: 'Émile Léon', nom: 'POINCARÉ', sexe: 'M',
      naissance: 1828, deces: 1892,
      dateNaissance: '16/08/1828', dateDeces: '15/09/1892',
      lieu: 'Nancy',
      parents: null,
      metier: 'Médecin, professeur d’anatomie, doyen de la faculté de médecine de Nancy',
      liens: [{ titre: 'Wikipédia — Léon Poincaré', url: 'https://fr.wikipedia.org/wiki/L%C3%A9on_Poincar%C3%A9' }],
      confiance: 100,
      note: "Source : Wikipédia (13/12/2026). Père d'Henri et d'Aline Poincaré. Frère d'Antoni Poincaré (père de Raymond Poincaré). Ne pas confondre avec Léon Boutroux (chimiste)."
    },
    'eugenie-launois': {
      prenom: 'Marie Pierrette Eugénie', nom: 'LAUNOIS', sexe: 'F',
      naissance: 1830, deces: 1897,
      parents: null,
      confiance: 95,
      note: "Source : Wikipédia (Famille Poincaré, 13/12/2026). Mère d'Henri et d'Aline Poincaré."
    },
    'raymond-poincare': {
      prenom: 'Raymond', nom: 'POINCARÉ', sexe: 'M',
      naissance: 1860, deces: 1934,
      parents: null,
      metier: 'Avocat, homme d’État, président de la République française (1913-1920)',
      liens: [{ titre: 'Wikipédia — Raymond Poincaré', url: 'https://fr.wikipedia.org/wiki/Raymond_Poincar%C3%A9' }],
      confiance: 95, possiblement: true,
      note: "Source : Wikipédia (13/12/2026). Fils d'Antoni Poincaré (frère de Léon Poincaré) : cousin germain d'Henri Poincaré — lien de cousinage (pas d'ascendance directe avec les Laure)."
    },

    // ===== Ponts ancestraux (relient les pages Wikipédia à l'arbre ; généalogie seule) =====
    'louis-a': {
      prenom: 'Louis Adrien', nom: 'BOUTROUX', sexe: 'M',
      naissance: 1809, deces: 1876, dateDeces: null,
      lieu: 'né en 1809 (lieu à confirmer — Montrouge probable, Hauts-de-Seine) ; fonctionnaire de l’octroi ; décédé en 1876 (1873 selon un arbre Geneanet — à trancher)',
      parents: [null, 'suzanne-m-lauze'],
      liens: [
        { titre: 'Geneanet — arbre bourelly (Étienne Émile Marie Boutroux)', url: 'https://gw.geneanet.org/bourelly?lang=fr&n=boutroux&oc=0&p=etienne+emile+marie' },
        { titre: 'Geneanet — arbre calin54 (Louis Adrien Boutroux)', url: 'https://gw.geneanet.org/calin54?lang=fr&n=boutroux&p=louis+adrien' },
        { titre: 'Persée — notice biographique Émile Boutroux (père avocat, Louis Adrien octroi)', url: 'https://www.persee.fr/doc/inrp_0298-5632_1985_ant_2_1_2593' },
        { titre: 'Wikidata — Émile Boutroux (Q274969)', url: 'https://www.wikidata.org/wiki/Q274969' },
        { titre: 'AD92 — Archives des Hauts-de-Seine, généalogie (tables décennales Montrouge 1803-1812)', url: 'https://archives.hauts-de-seine.fr/n/genealogie/n:245' },
        { titre: 'Archives-généalogiques.com — Montrouge (92049)', url: 'https://www.archives-genealogiques.com/ville.php?insee=92049' }
      ],
      confiance: 80,
      note: "Source : Ressource/Gebea.png (« Louis A. Boutroux », 1809, mère Suzanne M. Lauze de P.) + recherches 14/12/2026 (Persée, Wikidata, arbres Geneanet luciel02/pilif57/pierredriout/bourelly/calin54) : fonctionnaire de l'octroi, né en 1809, décédé 1876 (1873 selon pierredriout). Fils d'un avocat Boutroux (prénom inconnu — à lire sur l'acte de naissance Montrouge 1809 : tables décennales Montrouge 1809, Geneanet registres geo Montrouge / AD92 Hauts-de-Seine). ÉPOUSES : 1) Suzanne Hortense Blanchard (1821-1861), mariage ~1840 à Montrouge — enfants : Étienne Émile Marie (1845-1921, philosophe, né 28/07/1845 Montrouge), Alfred Louis Léon (1847-), Louis Désiré Léon (1851-1921, chimiste), Timoléon Adrien (1853-1921) ; 2) Christine Félicité Du Villard (1828-1896), mariage 1862 — enfants : Marie Christine Louise (ca 1863-1896), Louise Adrienne (1881-1973, × Pierre Joseph Louis Villey-Desmeserets 1879-1933)."
    },
    'du-villard-cf': {
      prenom: 'Christine Félicité', nom: 'DU VILLARD', sexe: 'F',
      naissance: 1828, deces: 1896,
      parents: null, possiblement: true,
      confiance: 60,
      note: "Seconde épouse de Louis Adrien Boutroux (mariage 1862). Source : arbres Geneanet luciel02 / pierredriout (14/12/2026)."
    },
    'suzanne-h-blanchard': {
      prenom: 'Suzanne Hortense', nom: 'BLANCHARD', sexe: 'F',
      naissance: 1821, deces: null,
      parents: null,
      confiance: 85,
      note: "Source : Ressource/Gebea.png (« Suzanne H. Blanchard », 1821) + Persée/Geneanet (13/12/2026) : épouse de Louis Adrien Boutroux, mère d'Émile et Léon. Aucun lien avec Louise Le Brument (infirmé par Romain, 13/12/2026)."
    },
    'suzanne-m-lauze': {
      prenom: 'Suzanne M.', nom: 'LAUZE DE P.', sexe: 'F',
      naissance: 1774, deces: 1839,
      parents: ['claude-r', null],
      confiance: 55,
      note: "Source : Ressource/Gebea.png."
    },
    'rose-e-perier': {
      prenom: 'Rose-Euphrasine', nom: 'PÉRIER', sexe: 'F',
      naissance: 1748, deces: 1797,
      dateNaissance: '04/06/1748',
      parents: ['jacques-perier', 'elisabeth-dupuy'],
      confiance: 80,
      note: "Source : Ressource/Gebea.png (1748-1797, « Rose E. Périer ») + Geneanet publics (13/12/2026) : née 04/06/1748 à Grenoble, mariée à Pierre-François Duchesne le 01/10/1766."
    },
    'elisabeth-dupuy': {
      prenom: 'Élisabeth', nom: 'DUPUY', sexe: 'F',
      naissance: 1719, deces: 1798,
      parents: null,
      confiance: 80,
      note: "Source : Geneanet publics (13/12/2026). Mère de Rose-Euphrasine Périer."
    },
    'adelaide-duchesne': {
      prenom: 'Adélaïde H.', nom: 'DUCHESNE', sexe: 'F',
      naissance: 1779, deces: 1824,
      parents: ['pierre-f-duchesne', 'rose-e-perier'],
      possiblement: true,
      confiance: 75,
      note: "Source : Ressource/Gebea.png. Sœur de sainte Philippine Duchesne selon sources publiques (13/12/2026). Épouse d’Emmanuel M. Lebrument (1771-1847) selon Gebea.png — mariage à chercher (Grenoble)."
    },
    'louise': {
      prenom: 'Louise', nom: 'LEBRUMENT', sexe: 'F',
      naissance: null, deces: 1889,
      lieu: 'décédée en 1889 (lieu à préciser — la branche Barras s’est retrouvée dans l’Ain)',
      parents: ['emmanuel', 'adelaide-duchesne'],
      possiblement: true,
      liens: [
        { titre: 'Geneanet — actes en ligne du nom LEBRUMENT (baptêmes, mariages, décès)', url: 'https://www.geneanet.org/archives/actes/search.php?lang=fr&name=lebrument&order=asc&tri=date' },
        { titre: 'Geneanet — nom de famille LEBRUMENT (surtout Normandie / Seine-Maritime ; variantes Brument, Lebruman, Le Brumant)', url: 'https://www.geneanet.org/nom-de-famille/LEBRUMENT' },
        { titre: 'Archives départementales de l’Ain — état civil en ligne (branche Barras/Favre : Ambronay, Thoissey, Pont-de-Veyle)', url: 'https://archives.ain.fr' },
        { titre: 'Archives de Grenoble — état civil (branche Duchesne)', url: 'https://archives.grenoblealpesmetropole.fr/archive/recherche/etatcivil/n:185' }
      ],
      confiance: 50,
      note: "Source : Ressource/Gebea.png (« Louise Le Brument », ?-1889) + correction orale de Romain, 13/12/2026. Romain (15/12/2026) : le nom s’écrirait plutôt « LEBRUMENT » (un seul mot) — Gebea.png écrit « LE BRUMENT », d’où le « possiblement ». Recherches 15/12/2026 : aucune fiche Geneanet publique ne correspond (Louise Lebrument décédée 1889, père Emmanuel) ; le patronyme LEBRUMENT est surtout attesté en Normandie (Seine-Maritime, Le Havre) — la branche Duchesne (Grenoble) × Lebrument puis Barras (Ain) n’apparaît dans aucun arbre public. Actes à chercher : décès 1889 (Ain ?) sur archives.ain.fr ; mariage Lebrument × Adélaïde Duchesne sur archives.grenoblealpesmetropole.fr ; actes LEBRUMENT Geneanet (liens ci-dessus). Mère de Marie Barras (1844-1896) selon correction orale de Romain, 13/12/2026. Mariage avec un BARRAS vers 1840 à chercher (voir fiche marie-barras : archives.ain.fr, actes Geneanet BARRAS/LEBRUMENT)."
    },
    'emmanuel': {
      prenom: 'Emmanuel M.', nom: 'LEBRUMENT', sexe: 'M',
      naissance: 1771, deces: 1847,
      parents: null, possiblement: true,
      confiance: 40,
      note: "Source : Ressource/Gebea.png (« Possiblement »). Recherche web 13/12/2026 : aucun lien confirmé. Époux d’Adélaïde H. Duchesne (1779-1824) selon Gebea.png — mariage à chercher (archives de Grenoble ; actes LEBRUMENT Geneanet). Nom « LEBRUMENT » (un seul mot) selon Romain, 15/12/2026."
    },
    'marie-barras': {
      prenom: 'Marie', nom: 'BARRAS', sexe: 'F',
      complet: 'Marie Amélie, dite Octavie',
      naissance: 1844, deces: 1896,
      lieu: 'Ain (branche Favre : Ambronay, Thoissey, Pont-de-Veyle) — commune de naissance à préciser',
      parents: [null, 'louise'],
      possiblement: true,
      liens: [
        { titre: 'Archives de l’Ain — état civil en ligne (tables décennales ~1840, lettres B et L)', url: 'https://www.archives.ain.fr/archive/recherche/etatcivil/n:88' },
        { titre: 'Geneanet — actes en ligne du nom BARRAS', url: 'https://www.geneanet.org/archives/actes/search.php?lang=fr&name=barras&order=asc&tri=date' },
        { titre: 'Geneanet — actes en ligne du nom LEBRUMENT', url: 'https://www.geneanet.org/archives/actes/search.php?lang=fr&name=lebrument&order=asc&tri=date' },
        { titre: 'Geneawiki — tables de mariage du XIXe siècle, Tarn-et-Garonne (si mariage dans le 82)', url: 'https://fr.geneawiki.com/index.php/Tables_de_mariage_du_XIXe_si%C3%A8cle/Tarn-et-Garonne' }
      ],
      confiance: 60,
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Louise Lebrument = mère de Marie Barras). Recherche 14/12/2026 (arbres fastbobo, nicofa35, marcdelyon) : Marie Amélie (Octavie) Barras, mère de Léon Favre (1874-1941), mariée à Aimé Marie Favre. Son père (un BARRAS) n’est pas nommé : MARIAGE BARRAS × LEBRUMENT vers 1840 À CHERCHER (Romain, 15/12/2026) — l’acte de naissance de Marie (1844, Ain ?) et les tables décennales (~1840, lettres B/L) le donneront ; la variante « Labrument » est aussi attestée sur Geneanet. Pistes : archives.ain.fr (Ambronay, Thoissey, Pont-de-Veyle), actes Geneanet BARRAS et LEBRUMENT, tables de mariage du 82 (Montauban)."
    },
    'leon-favre': {
      prenom: 'Léon Marie François', nom: 'FAVRE', sexe: 'M',
      naissance: 1874, deces: 1941, dateNaissance: '23/05/1874', dateDeces: '08/09/1941',
      lieu: 'né à Ambronay (01), ingénieur chimiste (directeur des Usines Péchiney à Salindres), marié le 08/04/1902 à Madeleine Alice Bertier, remarié le 31/05/1922 à Suzanne Resseguer, décédé à Salindres (30)',
      parents: ['favre-aime', 'marie-barras'],
      confiance: 85,
      note: "Source : Ressource/Gebea.png + correction orale de Romain, 13/12/2026 (Marie Barras = mère de Léon Favre). Recherche 14/12/2026 (Geneanet : arbres fastbobo, nicofa35, marcdelyon) : né 23/05/1874 Ambronay, décédé 08/09/1941, parents FAVRE Aimé Marie × BARRAS Marie Amélie (Octavie), mariage 08/04/1902 avec BERTIER Madeleine Alice."
    },
    'favre-aime': {
      prenom: 'Aimé Marie', nom: 'FAVRE', sexe: 'M',
      naissance: null, deces: null,
      lieu: 'Ain',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbres fastbobo, nicofa35) : Aimé Marie Favre, marié à Marie Amélie (Octavie) Barras, père de Léon Marie François Favre (1874-1941)."
    },
    'madeleine': {
      prenom: 'Marie-Madeleine Alice', nom: 'BERTIER', sexe: 'F',
      naissance: 1876, deces: 1918, dateNaissance: '15/03/1876', dateDeces: '06/07/1918',
      lieu: 'née à Pont-de-Veyle (01) — un relevé indique 14/03/1876 — mariée le 08/04/1902 à Léon Favre, décédée à Thoissey (01)',
      parents: ['bertier-camille', 'poizat-louise'],
      liens: [{ titre: 'Geneanet — fiche BERTIER Madeleine Alice (arbres fastbobo, cecile4, marcdelyon)', url: 'https://www.geneanet.org/fonds/individus/?go=1&nom=BERTIER&prenom=Madeleine+Alice&size=30' }],
      confiance: 90,
      note: "Source : Ressource/Gebea.png (« Marie-Madeleine A. Berthier », orthographe BERTHIER ; les actes/Geneanet donnent BERTIER). Mariée à Léon Favre (confirmation orale de Romain, 13/12/2026). Recherche 14/12/2026 (Geneanet, 3 arbres concordants) : née 15/03/1876 Pont-de-Veyle (01), mariée 08/04/1902, décédée 06/07/1918 Thoissey (01). Parents : BERTIER Camille × POIZAT Louise Émilie."
    },
    'bertier-camille': {
      prenom: 'Camille', nom: 'BERTIER', sexe: 'M',
      naissance: null, deces: null,
      lieu: 'Pont-de-Veyle / Thoissey (Ain), marié à Louise Émilie Poizat',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre cecile4 + relevés Ain) : Camille Bertier, marié à Louise Émilie Poizat (Pont-de-Veyle/Thoissey), père de Madeleine Alice (1876-1918)."
    },
    'poizat-louise': {
      prenom: 'Louise Émilie', nom: 'POIZAT', sexe: 'F',
      naissance: null, deces: null,
      lieu: 'Ain',
      parents: null,
      confiance: 70,
      note: "Source : Geneanet 14/12/2026 (arbre cecile4 + relevés Ain, orthographe POISAT dans un relevé) : Louise Émilie Poizat, mariée à Camille Bertier, mère de Madeleine Alice (1876-1918)."
    }
  }
};