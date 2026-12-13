/* ============================================================
   Arbre généalogique — logique d'affichage
   ============================================================ */
(function () {
  'use strict';

  const ESP_X = 170;          // espacement horizontal entre deux fiches
  const ESP_Y = 130;          // espacement vertical entre deux générations
  const CARTE_W = 148;
  const CARTE_H = 74;
  const MARGE = 60;           // marge autour de l'arbre dans le canvas

  let racineCourante = DATA.racine;
  let positions = new Map();  // id -> {x, y, gen}
  let liens = [];             // {de, vers, incertain}
  let selection = null;
  let zoom = 1, panX = 0, panY = 0;

  const canvas = document.getElementById('tree-canvas');
  const nodesEl = document.getElementById('tree-nodes');
  const svg = document.getElementById('tree-links');
  const viewport = document.getElementById('tree-viewport');
  const panel = document.getElementById('panel');
  const panelContent = document.getElementById('panel-content');

  // ---------- Utilitaires ----------
  function nomComplet(p) {
    return (p.prenom + ' ' + (p.nom || '')).trim();
  }
  // Personnes non atteintes en partant de la racine = branches à raccorder
  // (on exclut celles qui ont au moins un parent dans l'arbre : elles sont
  //  affichées via la fratrie dans le panneau de détail)
  function calculerARaccorder() {
    if (!racineCourante || !get(racineCourante)) return [];
    const atteints = new Set();
    (function parcourir(id) {
      if (!id || !get(id) || atteints.has(id)) return;
      atteints.add(id);
      const p = get(id);
      if (p.parents) p.parents.forEach(parcourir);
    })(racineCourante);
    return Object.keys(DATA.personnes).filter(id => {
      if (atteints.has(id)) return false;
      const p = get(id);
      const aUnParentDansLArbre = (p.parents || []).some(pid => pid && atteints.has(pid));
      return !aUnParentDansLArbre;
    });
  }

  function fratrieDe(id) {
    const p = get(id);
    if (!p.parents) return [];
    const parentIds = p.parents.filter(Boolean);
    if (parentIds.length === 0) return [];
    return Object.keys(DATA.personnes).filter(pid => {
      if (pid === id) return false;
      const q = get(pid);
      return q.parents && q.parents.filter(Boolean).some(x => parentIds.includes(x));
    });
  }
  function datesTexte(p) {
    const n = p.naissance != null ? p.naissance : '?';
    let d;
    if (p.enVie) d = "aujourd'hui";
    else if (p.deces != null) d = p.deces;
    else d = '?';
    return n + ' – ' + d;
  }
  function get(id) { return DATA.personnes[id]; }

  function enfantsDe(id) {
    return Object.keys(DATA.personnes).filter(pid => {
      const p = DATA.personnes[pid];
      return p.parents && p.parents.includes(id);
    });
  }
  function conjointsDe(id) {
    const res = new Set();
    for (const e of enfantsDe(id)) {
      const p = get(e).parents;
      if (p) for (const pid of p) if (pid && pid !== id) res.add(pid);
    }
    return [...res];
  }

  // ---------- Calcul du layout (parcours en profondeur depuis la racine) ----------
  function calculerLayout(racine) {
    positions = new Map();
    liens = [];
    let nextX = 0;

    function placer(id, gen) {
      if (!id || !get(id)) return null;
      if (positions.has(id)) return positions.get(id).x;
      const x = MARGE + nextX * ESP_X;
      nextX++;
      positions.set(id, { x, y: MARGE - gen * ESP_Y, gen });
      const p = get(id);
      if (p.parents) {
        const xs = [];
        for (const pid of p.parents) {
          const xp = placer(pid, gen + 1);
          if (xp != null) xs.push(xp);
        }
        if (xs.length > 0) {
          liens.push({
            de: id,
            vers: p.parents.filter(Boolean),
            incertain: !!p.lienIncertain
          });
        }
      }
      return x;
    }
    placer(racine, 0);
    return positions;
  }

  // ---------- Rendu ----------
  function rendre() {
    nodesEl.innerHTML = '';
    svg.innerHTML = '';
    if (!racineCourante || !get(racineCourante)) {
      // Arbre vide : aucune donnée validée pour l'instant
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      const vide = document.createElement('div');
      vide.className = 'arbre-vide';
      vide.textContent = "Aucune donnée pour l'instant — l'arbre se remplira à partir de js/data.js (voir contexte.md : toute donnée doit avoir une source citée).";
      nodesEl.appendChild(vide);
      return;
    }
    calculerLayout(racineCourante);

    let maxX = 0, minY = 0;
    for (const [id, pos] of positions) {
      maxX = Math.max(maxX, pos.x);
      minY = Math.min(minY, pos.y);
      nodesEl.appendChild(creerCarte(id, pos));
    }

    const largeur = maxX + CARTE_W + MARGE * 2;
    const hauteur = MARGE * 2 + Math.max(...[...positions.values()].map(p => -p.y)) + CARTE_H + ESP_Y;
    canvas.style.width = largeur + 'px';
    canvas.style.height = hauteur + 'px';
    svg.setAttribute('width', largeur);
    svg.setAttribute('height', hauteur);
    svg.style.width = largeur + 'px';
    svg.style.height = hauteur + 'px';

    for (const l of liens) {
      const enfant = positions.get(l.de);
      if (!enfant) continue;
      const xs = l.vers.map(id => positions.get(id)).filter(Boolean);
      if (xs.length === 0) continue;
      const xMilieu = xs.reduce((s, p) => s + p.x + CARTE_W / 2, 0) / xs.length;
      const yHaut = xs[0].y;
      const xBas = enfant.x + CARTE_W / 2;
      const yBas = enfant.y + CARTE_H;
      const yCoude = yBas + (yHaut - yBas) / 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d',
        `M ${xBas} ${yBas} V ${yCoude} H ${xMilieu} V ${yHaut + CARTE_H / 2 - 8}`);
      if (l.incertain) path.setAttribute('class', 'incertain');
      svg.appendChild(path);
    }
    appliquerTransform();
  }

  function creerCarte(id, pos) {
    const p = get(id);
    const el = document.createElement('div');
    el.className = 'person ' + (p.sexe === 'M' ? 'homme' : 'femme') + (id === selection ? ' selected' : '');
    el.style.left = pos.x + 'px';
    el.style.top = pos.y + 'px';
    el.dataset.id = id;
    el.innerHTML =
      '<div class="p-nom">' + (p.nom || '—') + '</div>' +
      '<div class="p-prenom">' + p.prenom + '</div>' +
      '<div class="p-dates">' + datesTexte(p) + '</div>' +
      (p.possiblement ? '<span class="badge-inc" title="Possiblement">?</span>' : '');
    el.addEventListener('click', (ev) => {
      ev.stopPropagation();
      selectionner(id);
    });
    return el;
  }

  // ---------- Panneau de détail ----------
  function selectionner(id) {
    selection = id;
    document.querySelectorAll('.person').forEach(el => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    afficherPanneau(id);
  }

  function lignePersonne(id, avecDates) {
    const p = get(id);
    if (!p) return '<li>Inconnu·e</li>';
    return '<li data-id="' + id + '">' + nomComplet(p) +
      (avecDates ? '<span class="dates">' + datesTexte(p) + '</span>' : '') +
      (p.possiblement ? '<span class="badge-inc-inline">possiblement</span>' : '') +
      '</li>';
  }

  function afficherPanneau(id) {
    const p = get(id);
    if (!p) return;
    panel.classList.remove('hidden');
    panelContent.innerHTML =
      '<h2>' + nomComplet(p) + '</h2>' +
      (p.complet && p.complet !== nomComplet(p) ? '<p class="p-dates-big" style="margin-bottom:2px">' + p.complet + '</p>' : '') +
      '<p class="p-dates-big">' + datesTexte(p) + (p.enVie ? ' · en vie' : '') + '</p>' +
      (p.possiblement ? '<p><span class="badge-inc-inline">possiblement</span></p>' : '') +
      (p.note ? '<p class="note">' + p.note + '</p>' : '') +

      '<h3>Parents</h3><ul>' +
      (p.parents
        ? p.parents.map(pid => lignePersonne(pid, true)).join('')
        : '<li>Non renseignés</li>') +
      '</ul>' +

      '<h3>Conjoint·e(s)</h3><ul>' +
      (conjointsDe(id).map(pid => lignePersonne(pid, true)).join('') || '<li>Non renseigné</li>') +
      '</ul>' +

      '<h3>Enfants</h3><ul>' +
      (enfantsDe(id).map(pid => lignePersonne(pid, true)).join('') || '<li>Non renseignés</li>') +
      '</ul>' +

      '<h3>Fratrie</h3><ul>' +
      (fratrieDe(id).map(pid => lignePersonne(pid, true)).join('') || '<li>Non renseignée</li>') +
      '</ul>' +

      '<button class="btn-racine" id="btn-voir-ascendance">Voir l\'ascendance de ' + p.prenom + '</button>';

    panelContent.querySelectorAll('li[data-id]').forEach(li => {
      li.addEventListener('click', () => selectionner(li.dataset.id));
    });
    document.getElementById('btn-voir-ascendance').addEventListener('click', () => {
      racineCourante = id;
      rendre();
      rendreBranches();
      centrerSur(id);
    });
  }

  // ---------- Zoom / pan ----------
  function appliquerTransform() {
    canvas.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')';
    document.getElementById('zoom-level').textContent = Math.round(zoom * 100) + '%';
  }
  function zoomer(facteur, cx, cy) {
    const nouveau = Math.min(2.5, Math.max(0.3, zoom * facteur));
    if (cx == null) {
      const r = viewport.getBoundingClientRect();
      cx = r.width / 2; cy = r.height / 2;
    }
    panX = cx - (cx - panX) * (nouveau / zoom);
    panY = cy - (cy - panY) * (nouveau / zoom);
    zoom = nouveau;
    appliquerTransform();
  }
  function centrerSur(id) {
    const pos = positions.get(id);
    if (!pos) return;
    const r = viewport.getBoundingClientRect();
    panX = r.width / 2 - (pos.x + CARTE_W / 2) * zoom;
    panY = r.height / 2 - (pos.y + CARTE_H / 2) * zoom;
    appliquerTransform();
  }

  document.getElementById('zoom-in').addEventListener('click', () => zoomer(1.25));
  document.getElementById('zoom-out').addEventListener('click', () => zoomer(0.8));
  document.getElementById('zoom-reset').addEventListener('click', () => {
    zoom = 1; panX = 40; panY = viewport.clientHeight - 160; appliquerTransform();
  });
  document.getElementById('recenter').addEventListener('click', () => {
    racineCourante = DATA.racine;
    rendre();
    rendreBranches();
    zoom = 1; panX = 40; panY = viewport.clientHeight - 160;
    appliquerTransform();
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
  viewport.addEventListener('click', () => {
    selection = null;
    document.querySelectorAll('.person').forEach(el => el.classList.remove('selected'));
    panel.classList.add('hidden');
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
      return nomComplet(p).toLowerCase().includes(q) || (p.nom || '').toLowerCase().includes(q);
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
        const id = el.dataset.id;
        if (positions.has(id)) {
          selectionner(id);
          centrerSur(id);
        } else {
          // Personne d'une branche à raccorder : on la cherche dans la liste du bas
          const carte = document.querySelector('#branches-list .person[data-id="' + id + '"]');
          if (carte) {
            carte.scrollIntoView({ behavior: 'smooth', block: 'center' });
            carte.style.outline = '3px solid #3a7bd5';
            setTimeout(() => carte.style.outline = '', 2000);
          }
        }
      });
    });
  });
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.search-box')) searchResults.classList.add('hidden');
  });

  // ---------- Branches à raccorder ----------
  function rendreBranches() {
    const aRaccorder = calculerARaccorder();
    const section = document.getElementById('branches');
    const liste = document.getElementById('branches-list');
    if (aRaccorder.length === 0) { section.classList.add('hidden'); return; }
    section.classList.remove('hidden');
    liste.innerHTML = '';
    for (const id of aRaccorder) {
      const p = get(id);
      if (!p) continue;
      const carte = creerCarte(id, { x: 0, y: 0 });
      carte.addEventListener('click', () => {
        panel.classList.remove('hidden');
        afficherPanneau(id);
      });
      liste.appendChild(carte);
    }
  }

  // ---------- Init ----------
  rendre();
  rendreBranches();
  zoom = 1; panX = 40; panY = viewport.clientHeight - 200;
  appliquerTransform();
})();
