# Contexte du projet — Arbre généalogique Famille Laure

> **À lire avant toute modification du projet** (site, données, recherches).
> Ce fichier s'applique à tout agent IA travaillant sur ce dépôt.

## Règles de rigueur (obligatoires)

1. **Ne jamais inventer de données généalogiques.** Un lien parent/enfant, un nom, une date qui n'est pas explicitement confirmé par l'utilisateur — ou par une source citée — ne doit pas être écrit. **Mieux vaut une case vide ("Inconnu") qu'un lien faux.** Une erreur dans un arbre se propage et trompe toute la famille : la précision prime sur la quantité.
2. **En cas de doute, poser la question à l'utilisateur avant d'écrire.** Ne pas deviner, ne pas "remplir les trous" par inférence (dates approximatives, liens "probables", noms complétés). Si une information manque ou semble contradictoire, on demande à l'utilisateur et on attend sa réponse.
3. **Toute donnée ajoutée doit avoir sa source notée** dans le champ `note` de `js/data.js` : `Ressource/Gebea.png`, `Ressource/genae2.pdf`, ou confirmation explicite de l'utilisateur (noter laquelle).
4. Les fiches marquées « Possiblement » sur la source gardent `possiblement: true` tant que l'utilisateur ne confirme pas.
5. **Recherches Internet : rester strictement dans la légalité.** Pas de bases de données piratées ou scrapées illégalement, pas de contournement de paywalls, pas de contenus protégés réutilisés sans autorisation. Toujours citer la source utilisée.
6. **Site public = minimisation des données (RGPD).** Pour les personnes **vivantes**, on ne publie que la généalogie stricte (noms, prénoms, dates, liens de parenté fournis par l'utilisateur) : **pas de métier** (sauf accord explicite de la personne concernée). Les **liens** (répertoire IESF, publications…) ne sont publiés pour un vivant **qu'avec l'accord explicite de Romain** (propriétaire du projet) — cas accordés le 13/12/2026 : profil IESF de Romain, profil IESF de Pierre Boutroux (grand-père), publications de Cécilia. Les métiers et liens des personnes **décédées ayant une page publique** (Wikipédia, BnF…) sont autorisés. Ne jamais faire de recherche web sur une personne vivante pour enrichir sa fiche.

## Organisation du projet

- `index.html`, `css/style.css`, `js/app.js` : le site statique (ne pas casser l'affichage).
- `js/data.js` : **unique fichier de données** de l'arbre. Structure : `personnes` (id → fiche), `racine` (id de la personne racine de l'ascendance affichée).
- `Ressource/` : sources brutes en lecture seule (`Gebea.png`, `genae2.pdf`).
- `contexte.md` : ce fichier.
- Le site est publié automatiquement via GitHub Pages : https://niamor-dev91.github.io/genealogie-laure/

## Procédure après une modification

1. Tester en local (servir le dossier en HTTP, ex. `python -m http.server`, et ouvrir `index.html`).
2. Vérifier la cohérence des données (tous les `parents` existent, pas de lien orphelin).
3. `git add -A && git commit -m "..." && git push origin main` — le site se met à jour tout seul.
