/* ============================================================
   Arbre généalogique — affichage pliable/dépliable
   - Racine à gauche, les parents se déploient vers la droite.
   - Clic sur une fiche : déplier / replier ses parents.
   - Bouton ⓘ : fiche détaillée (panneau latéral).
   ============================================================ */
(function () {
  'use strict';

  const ESP_X = 250;         // écart horizontal entre générations
  const ESP_Y = 115;         // écart vertical entre fiches d'une même génération
  const CARTE_W = 196;
  const CARTE_H = 86;
  const MARGE = 50;

  // ---------- Couleur par branche (pour distinguer les branches quand les lignes se croisent) ----------
  const PALETTE = ['#d9534f', '#3f7fbf', '#4a9e5c', '#d98e2b', '#8e5aa8', '#2ba8a0', '#c2579a', '#7a8b2f'];
  function brancheOf(id) {
    // remonte jusqu'au nœud de génération 1 (enfant direct de la racine)
    let cur = id;
    const vus = new Set();
    while (cur && cur !== DATA.racine && !vus.has(cur)) {
      vus.add(cur);
      const p = get(cur);
      if (!p || !p.parents) break;
      const parent = p.parents.find(Boolean);
      if (!parent) break;
      if (parent === DATA.racine) return cur; // cur est en génération 1
      cur = parent;
    }
    return DATA.racine;
  }
  function couleurBranche(id) {
    const chef = brancheOf(id);
    if (chef === DATA.racine) return '#9a9a9a'; // racine + fratrie : neutre
    const parsRacine = (get(DATA.racine).parents || []).filter(Boolean);
    const idx = parsRacine.indexOf(chef);
    return PALETTE[(idx < 0 ? 0 : idx) % PALETTE.length];
  }

  let deplies = new Set();  // ids dont les parents sont actuellement visibles
  let positions = new Map(); // id -> {gen, y}
  let genMax = 0;              // profondeur max (utilisé pour retourner l'arbre vers le haut)
  let liens = [];            // {de, vers, incertain}
  let selection = null;
  let zoom = 1, panX = 0, panY = 0;

  const canvas = document.getElementById('tree-canvas');
  const nodesEl = document.getElementById('tree-nodes');
  const svg = document.getElementById('tree-links');
  const viewport = document.getElementById('tree-viewport');
  const panel = document.getElementById('panel');
  const panelContent = document.getElementById('panel-content');

  // ---------- Utilitaires ----------
  function get(id) { return DATA.personnes[id]; }
  function nomComplet(p) { return (p.prenom + ' ' + (p.nom || '')).trim(); }
  function datesTexte(p) {
    const n = p.naissance != null ? p.naissance : '?';
    let d;
    if (p.enVie) d = "aujourd'hui";
    else if (p.deces != null) d = p.deces;
    else d = '?';
    return n + ' – ' + d;
  }
  function naissanceTexte(p) {
    return p.dateNaissance ? 'né le ' + p.dateNaissance : (p.naissance != null ? 'né en ' + p.naissance : '');
  }
  // Badge de confiance : p.confiance = pourcentage (0-100). <50 rouge, <80 orange, sinon vert.
  function badgeConfiance(p) {
    if (p.confiance == null) return '';
    const c = p.confiance;
    const cls = c < 50 ? 'rouge' : (c < 80 ? 'orange' : 'vert');
    return '<span class="badge-conf ' + cls + '" title="Confiance de la donnée : ' + c + '%">' + c + '%</span>';
  }
  function aDesParents(id) {
    const p = get(id);
    return !!(p && p.parents && p.parents.some(Boolean));
  }
  function enfantsDe(id) {
    return Object.keys(DATA.personnes).filter(pid => {
      const p = get(pid);
      return p.parents && p.parents.includes(id);
    });
  }
  function conjointsDe(id) {
    const res = new Set();
    for (const e of enfantsDe(id)) {
      for (const pid of get(e).parents) if (pid && pid !== id) res.add(pid);
    }
    return [...res];
  }
  function fratrieDe(id) {
    const p = get(id);
    if (!p.parents) return [];
    const parentIds = p.parents.filter(Boolean);
    if (!parentIds.length) return [];
    return Object.keys(DATA.personnes).filter(pid => {
      if (pid === id) return false;
      const q = get(pid);
      return q.parents && q.parents.filter(Boolean).some(x => parentIds.includes(x));
    });
  }
  // Fratrie : les frères/sœurs ne sont pas affichés sur l'arbre (listés dans la section « Fratrie »),
  // sauf exceptions (personnes avec page Wikipédia) et fratrie de la racine.
  const EXCEPTIONS_FRATRIE = new Set(['emile-boutroux', 'philippine']);
  function estAncetreDeRacine(id) {
    const vus = new Set([DATA.racine]);
    const pile = [DATA.racine];
    while (pile.length) {
      const p = get(pile.pop());
      if (!p || !p.parents) continue;
      for (const pid of p.parents.filter(Boolean)) {
        if (pid === id) return true;
        if (!vus.has(pid)) { vus.add(pid); pile.push(pid); }
      }
    }
    return false;
  }
  function estCache(id) {
    if (id === DATA.racine) return false;
    if (EXCEPTIONS_FRATRIE.has(id)) return false;
    if (fratrieDe(DATA.racine).includes(id)) return false; // frère/sœur de la racine : visibles
    if (estAncetreDeRacine(id)) return false; // ascendant de la racine : toujours visible
    return fratrieDe(id).length > 0; // a des frères/sœurs -> caché de l'arbre, listé dans « Fratrie »
  }
  // Chemin d'ancêtres depuis la racine jusqu'à id (pour déplier automatiquement)
  function cheminDepuisRacine(id) {
    const chemin = [id];
    let courant = id;
    const vus = new Set([id]);
    while (true) {
      const p = get(courant);
      if (!p || !p.parents) break;
      const parent = p.parents.find(Boolean);
      if (!parent || vus.has(parent)) break;
      chemin.unshift(parent);
      vus.add(parent);
      courant = parent;
    }
    return chemin; // [racine, ..., id]
  }

  // ---------- Layout horizontal ascendant (compact) ----------
  // Les parents sont centrés verticalement sur leur enfant ; les branches
  // sont identifiées par une couleur (voir couleurBranche) pour que les
  // croisements de lignes restent lisibles.
  function calculerLayout() {
    positions = new Map();
    liens = [];
    const racine = DATA.racine;
    if (!racine || !get(racine)) return;
    const occupe = new Map();      // gen -> [y, ...] (évite la superposition de cartes)
    const developpes = new Set();

    function yLibre(gen, ySouhaite) {
      const occ = occupe.get(gen) || [];
      let y = ySouhaite;
      // une carte fait 1 unité de haut : deux cartes à moins de 1 unité se chevauchent visuellement
      while (occ.some(oy => Math.abs(oy - y) < 1)) y += 1;
      return y;
    }

    function placer(id, gen, ySouhaite) {
      let y;
      if (positions.has(id)) {
        y = positions.get(id).y;
      } else {
        y = yLibre(gen, ySouhaite);
        positions.set(id, { gen, y });
        if (!occupe.has(gen)) occupe.set(gen, []);
        occupe.get(gen).push(y);
      }
      if (developpes.has(id)) return y;
      developpes.add(id);

      const p = get(id);
      if (!deplies.has(id)) return y;

      // 1) Fratrie : même génération, à côté (masquée si estCache)
      let fi = 0;
      fratrieDe(id).forEach((fid) => {
        if (estCache(fid)) return;
        fi++;
        placer(fid, gen, y + fi);
        (get(fid).parents || []).filter(Boolean).forEach(pid =>
          liens.push({ de: fid, vers: pid, incertain: !!get(fid).lienIncertain, branche: fid }));
      });

      // 2) Parents : génération suivante, centrés sur l'enfant
      if (p.parents) {
        const pars = p.parents.filter(Boolean);
        pars.forEach((pid, i) => {
          const yCible = pars.length === 1 ? y : (i === 0 ? y - 0.5 : y + 0.5);
          placer(pid, gen + 1, yCible);
          liens.push({ de: id, vers: pid, incertain: !!p.lienIncertain, branche: id });
        });
      }
      return y;
    }
    placer(racine, 0, 0);
    genMax = 0;
    for (const pos of positions.values()) genMax = Math.max(genMax, pos.gen);
  }

  function toPx(pos) {
    // arbre vertical : la génération (profondeur) va en Y (vers le bas), la position dans la fratrie en X
    return { x: MARGE + pos.y * ESP_X, y: MARGE + (genMax - pos.gen) * ESP_Y }; // gen 0 (racine) en bas, parents au-dessus
  }

  // ---------- Rendu ----------
  function rendre() {
    nodesEl.innerHTML = '';
    svg.innerHTML = '';
    const racine = DATA.racine;
    if (!racine || !get(racine)) {
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      const vide = document.createElement('div');
      vide.className = 'arbre-vide';
      vide.textContent = "Aucune donnée pour l'instant — l'arbre se remplira à partir de js/data.js (voir contexte.md : toute donnée doit avoir une source citée).";
      nodesEl.appendChild(vide);
      return;
    }
    calculerLayout();

    let maxGen = 0, maxY = 0, minY = 0;
    for (const pos of positions.values()) {
      maxGen = Math.max(maxGen, pos.gen);
      maxY = Math.max(maxY, pos.y);
      minY = Math.min(minY, pos.y);
    }
    const largeur = MARGE * 2 + (maxY - minY + 1) * ESP_X;
    const hauteur = MARGE * 2 + (maxGen + 1) * ESP_Y;
    canvas.style.width = largeur + 'px';
    canvas.style.height = hauteur + 'px';
    svg.setAttribute('width', largeur);
    svg.setAttribute('height', hauteur);
    svg.style.width = largeur + 'px';
    svg.style.height = hauteur + 'px';

    // décalage pour que minY passe en positif (axe X en mode vertical)
    const dx = -minY * ESP_X;

    for (const [id, pos] of positions) {
      const px = toPx(pos);
      nodesEl.appendChild(creerCarte(id, px.x + dx, px.y));
    }

    for (const l of liens) {
      const e = positions.get(l.de);
      const pa = positions.get(l.vers);
      if (!e || !pa) continue;
      const ex = toPx(e), px = toPx(pa);
      // lien vertical : bas de la carte enfant -> haut de la carte parent
      const x1 = ex.x + dx + CARTE_W / 2, y1 = ex.y;
      const x2 = px.x + dx + CARTE_W / 2, y2 = px.y + CARTE_H;
      const yMilieu = (y1 + y2) / 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M ' + x1 + ' ' + y1 + ' V ' + yMilieu + ' H ' + x2 + ' V ' + y2);
      path.style.stroke = l.incertain ? '#d98e2b' : couleurBranche(l.branche || l.de);
      if (l.incertain) path.setAttribute('class', 'incertain');
      svg.appendChild(path);
    }
    appliquerTransform();
  }

  function creerCarte(id, x, y) {
    const p = get(id);
    const el = document.createElement('div');
    el.className = 'person ' + (p.sexe === 'M' ? 'homme' : 'femme') + (id === selection ? ' selected' : '');
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.borderLeftColor = couleurBranche(id);
    el.dataset.id = id;

    let html =
      '<div class="p-nom">' + (p.nom || '—') + '</div>' +
      '<div class="p-prenom">' + p.prenom + '</div>' +
      '<div class="p-dates">' + datesTexte(p) + '</div>' +
      (p.metier ? '<div class="p-metier">' + p.metier + '</div>' : '') +
      (p.possiblement ? '<span class="badge-inc">possiblement</span>' : '') +
      badgeConfiance(p);

    if (aDesParents(id)) {
      const ouvert = deplies.has(id);
      html += '<button class="btn-toggle" title="' + (ouvert ? 'Replier (parents et fratrie)' : 'Déplier (parents et fratrie)') + '">' + (ouvert ? '−' : '+') + '</button>';
    }
    html += '<button class="btn-info" title="Fiche détaillée">i</button>';
    el.innerHTML = html;

    el.addEventListener('click', () => {
      if (aDesParents(id)) toggleParents(id); else rendre();
      selectionner(id);
    });
    el.querySelector('.btn-info').addEventListener('click', (ev) => {
      ev.stopPropagation();
      selectionner(id);
    });
    el.querySelector('.btn-toggle') && el.querySelector('.btn-toggle').addEventListener('click', (ev) => {
      ev.stopPropagation();
      toggleParents(id);
    });
    return el;
  }

  function toggleParents(id) {
    if (!aDesParents(id)) { selectionner(id); return; }
    if (deplies.has(id)) deplies.delete(id); else deplies.add(id);
    rendre();
    const pos = positions.get(id);
    if (pos) centrerSur(id, true);
  }

  // ---------- Panneau de détail ----------
  function selectionner(id) {
    selection = id;
    document.querySelectorAll('.person').forEach(el => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    afficherPanneau(id);
    const pos = positions.get(id);
    if (pos) centrerSur(id, true);
  }

  function lignePersonne(id) {
    const p = get(id);
    if (!p) return '<li>Inconnu·e</li>';
    return '<li data-id="' + id + '">' + nomComplet(p) +
      '<span class="dates">' + datesTexte(p) + '</span>' +
      (p.possiblement ? '<span class="badge-inc-inline">possiblement</span>' : '') +
      '</li>';
  }

  function afficherPanneau(id) {
    const p = get(id);
    if (!p) return;
    panel.classList.remove('hidden');
    const ouvert = deplies.has(id);
    panelContent.innerHTML =
      '<h2>' + nomComplet(p) + '</h2>' +
      (p.complet && p.complet !== nomComplet(p) ? '<p class="p-complet">' + p.complet + '</p>' : '') +
      '<p class="p-dates-big">' + datesTexte(p) + (p.enVie ? ' · en vie' : '') +
      (naissanceTexte(p) ? ' · ' + naissanceTexte(p) : '') +
      (p.dateDeces ? ' · mort le ' + p.dateDeces : '') +
      (p.lieu ? ' · ' + p.lieu : '') + '</p>' +
      (p.possiblement ? '<p><span class="badge-inc-inline">possiblement</span></p>' : '') +
      (p.confiance != null ? '<p>' + badgeConfiance(p) + '</p>' : '') +

      '<h3>Parents</h3><ul>' +
      (p.parents ? p.parents.map(lignePersonne).join('') : '<li>Non renseignés</li>') +
      '</ul>' +

      '<h3>Conjoint·e(s)</h3><ul>' +
      (conjointsDe(id).map(lignePersonne).join('') || '<li>Non renseigné</li>') +
      '</ul>' +

      '<h3>Enfants</h3><ul>' +
      (enfantsDe(id).map(lignePersonne).join('') || '<li>Non renseignés</li>') +
      '</ul>' +

      '<h3>Fratrie</h3><ul>' +
      (fratrieDe(id).map(lignePersonne).join('') || (p.fratrieTexte ? '' : '<li>Non renseignée</li>')) +
      (p.fratrieTexte ? '<li class="fratrie-texte">' + p.fratrieTexte + '</li>' : '') +
      '</ul>' +

      (p.metier ? '<h3>Métier</h3><p class="metier">' + p.metier + '</p>' : '') +

      (p.liens && p.liens.length
        ? '<h3>Liens</h3><ul class="liens">' + p.liens.map(l =>
            '<li><a href="' + l.url + '" target="_blank" rel="noopener noreferrer">' + l.titre + ' ↗</a></li>').join('') + '</ul>'
        : '') +

      (p.note ? '<p class="note">' + p.note + '</p>' : '') +

      (aDesParents(id)
        ? '<button class="btn-action" id="btn-toggle-parents">' + (ouvert ? 'Replier les parents' : 'Déplier les parents') + '</button>'
        : '') +
      '<button class="btn-action secondaire" id="btn-centrer">Centrer sur cette personne</button>';

    panelContent.querySelectorAll('li[data-id]').forEach(li => {
      li.addEventListener('click', () => {
        // déplier le chemin pour rendre la personne visible, puis la sélectionner
        const cible = li.dataset.id;
        cheminDepuisRacine(cible).forEach(pid => { if (pid !== cible) deplies.add(pid); });
        rendre();
        selectionner(cible);
      });
    });
    const btnToggle = document.getElementById('btn-toggle-parents');
    if (btnToggle) btnToggle.addEventListener('click', () => toggleParents(id));
    document.getElementById('btn-centrer').addEventListener('click', () => centrerSur(id, true));
  }

  // ---------- Zoom / pan ----------
  function appliquerTransform() {
    canvas.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
    document.getElementById('zoom-level').textContent = Math.round(zoom * 100) + '%';
  }
  function zoomer(facteur, cx, cy) {
    const nouveau = Math.min(2.5, Math.max(0.25, zoom * facteur));
    if (cx == null) {
      const r = viewport.getBoundingClientRect();
      cx = r.width / 2; cy = r.height / 2;
    }
    panX = cx - (cx - panX) * (nouveau / zoom);
    panY = cy - (cy - panY) * (nouveau / zoom);
    zoom = nouveau;
    appliquerTransform();
  }
  function centrerSur(id, anime) {
    const pos = positions.get(id);
    if (!pos) return;
    const r = viewport.getBoundingClientRect();
    const px = toPx(pos);
    panX = r.width / 2 - (px.x + CARTE_W / 2) * zoom;
    panY = r.height / 2 - (px.y + CARTE_H / 2) * zoom;
    appliquerTransform();
  }
  function vueInitiale() {
    zoom = 1;
    const r = viewport.getBoundingClientRect();
    const posRacine = positions.get(DATA.racine);
    if (posRacine) {
      const px = toPx(posRacine);
      const minY = Math.min(...[...positions.values()].map(p => p.y));
      panX = r.width / 2 - (px.x - minY * ESP_X + CARTE_W / 2);
      panY = Math.max(20, r.height / 2 - (px.y + CARTE_H / 2));
    } else {
      panX = Math.max(20, r.width / 2 - (MARGE + CARTE_W / 2));
      panY = Math.max(20, r.height / 2 - (MARGE + CARTE_H / 2));
    }
    appliquerTransform();
  }

  document.getElementById('zoom-in').addEventListener('click', () => zoomer(1.25));
  document.getElementById('zoom-out').addEventListener('click', () => zoomer(0.8));
  document.getElementById('zoom-reset').addEventListener('click', vueInitiale);
  document.getElementById('recenter').addEventListener('click', () => {
    deplies = new Set();
    selection = null;
    panel.classList.add('hidden');
    rendre();
    vueInitiale();
  });
  viewport.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    const r = viewport.getBoundingClientRect();
    zoomer(ev.deltaY < 0 ? 1.1 : 0.9, ev.clientX - r.left, ev.clientY - r.top);
  }, { passive: false });

  let drag = null;
  viewport.addEventListener('mousedown', (ev) => {
    drag = { x: ev.clientX, y: ev.clientY, panX, panY };
    viewport.classList.add('dragging');
  });
  window.addEventListener('mousemove', (ev) => {
    if (!drag) return;
    panX = drag.panX + (ev.clientX - drag.x);
    panY = drag.panY + (ev.clientY - drag.y);
    appliquerTransform();
  });
  window.addEventListener('mouseup', () => {
    drag = null;
    viewport.classList.remove('dragging');
  });

  // ---------- Tactile : pan à 1 doigt, pinch-zoom à 2 doigts ----------
  let touchState = null; // {mode:'pan'|'pinch', ...}
  let touchMoved = false;
  function touchDist(t) {
    const dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
  viewport.addEventListener('touchstart', (ev) => {
    touchMoved = false;
    if (ev.touches.length === 1) {
      touchState = { mode: 'pan', x: ev.touches[0].clientX, y: ev.touches[0].clientY, panX, panY };
    } else if (ev.touches.length === 2) {
      const r = viewport.getBoundingClientRect();
      touchState = {
        mode: 'pinch', d0: touchDist(ev.touches), zoom0: zoom,
        cx: (ev.touches[0].clientX + ev.touches[1].clientX) / 2 - r.left,
        cy: (ev.touches[0].clientY + ev.touches[1].clientY) / 2 - r.top
      };
    }
  }, { passive: true });
  viewport.addEventListener('touchmove', (ev) => {
    if (!touchState) return;
    ev.preventDefault();
    if (touchState.mode === 'pan' && ev.touches.length === 1) {
      const dx = ev.touches[0].clientX - touchState.x, dy = ev.touches[0].clientY - touchState.y;
      if (Math.abs(dx) + Math.abs(dy) > 8) touchMoved = true;
      panX = touchState.panX + dx;
      panY = touchState.panY + dy;
      appliquerTransform();
    } else if (touchState.mode === 'pinch' && ev.touches.length === 2) {
      touchMoved = true;
      const d = touchDist(ev.touches);
      zoomer(touchState.zoom0 * (d / touchState.d0) / zoom, touchState.cx, touchState.cy);
    }
  }, { passive: false });
  viewport.addEventListener('touchend', () => {
    // si on a déplacé, on avale le clic suivant (pour ne pas déplier une carte par mégarde)
    if (touchMoved) {
      const avale = (ev) => { ev.stopPropagation(); ev.preventDefault(); viewport.removeEventListener('click', avale, true); };
      viewport.addEventListener('click', avale, true);
      setTimeout(() => viewport.removeEventListener('click', avale, true), 400);
    }
    touchState = null;
  });

  // ---------- Tout déplier / tout replier ----------
  const btnExpand = document.getElementById('expand-all');
  if (btnExpand) {
    btnExpand.addEventListener('click', () => {
      const idsAvecParents = Object.keys(DATA.personnes).filter(id => aDesParents(id));
      const toutOuvert = idsAvecParents.every(id => deplies.has(id));
      deplies = toutOuvert ? new Set() : new Set(idsAvecParents);
      btnExpand.textContent = toutOuvert ? '⤢' : '⤡';
      rendre();
    });
  }
  viewport.addEventListener('click', (ev) => {
    if (ev.target === viewport || ev.target === canvas || ev.target === svg || ev.target === nodesEl) {
      selection = null;
      document.querySelectorAll('.person').forEach(el => el.classList.remove('selected'));
      panel.classList.add('hidden');
    }
  });
  document.getElementById('panel-close').addEventListener('click', () => {
    panel.classList.add('hidden');
    selection = null;
    document.querySelectorAll('.person').forEach(el => el.classList.remove('selected'));
  });

  // ---------- Recherche ----------
  const searchInput = document.getElementById('search');
  const searchResults = document.getElementById('search-results');
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) { searchResults.classList.add('hidden'); return; }
    const trouves = Object.keys(DATA.personnes).filter(id => {
      const p = get(id);
      const hay = (nomComplet(p) + ' ' + (p.complet || '')).toLowerCase();
      return hay.includes(q);
    });
    searchResults.innerHTML = trouves.length
      ? trouves.map(id => {
          const p = get(id);
          return '<div class="result" data-id="' + id + '">' + nomComplet(p) +
                 '<span class="dates">' + datesTexte(p) + '</span></div>';
        }).join('')
      : '<div class="result">Aucun résultat</div>';
    searchResults.classList.remove('hidden');
    searchResults.querySelectorAll('.result[data-id]').forEach(el => {
      el.addEventListener('click', () => {
        searchResults.classList.add('hidden');
        searchInput.value = '';
        const cible = el.dataset.id;
        // déplier tout le chemin racine -> cible pour la rendre visible
        cheminDepuisRacine(cible).forEach(pid => { if (pid !== cible) deplies.add(pid); });
        rendre();
        selectionner(cible);
      });
    });
  });
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.search-box')) searchResults.classList.add('hidden');
  });

  // ---------- Init ----------
  rendre();
  vueInitiale();
})();
