/* AlgoFX : dessiner un organigramme puis le convertir en algorithme */
(function () {
  const KINDS = { debut: 'Début', fin: 'Fin', action: 'Action', lire: 'Lire', ecrire: 'Écrire', si: 'Si', tantque: 'Tant que', pour: 'Pour', sortir: 'Sortir' };
  const isLoop = n => n.kind === 'tantque' || n.kind === 'pour';
  const ports = n => n.kind === 'si' || isLoop(n) ? ['oui', 'non'] : n.kind === 'fin' || n.kind === 'sortir' ? [] : ['next'];

  const normAction = s => /<-|←/.test(s)
    ? s.replace(/←/g, '<-')
    : s.replace(/^(\s*[a-z_]\w*(?:\s*\[[^\]]+\])?\s*)=(?!=)\s*/i, '$1<- ');

  // ---------- Conversion ----------
  function inferVars(list, chosen) {
    const WORDS = /^(vrai|faux|et|ou|non|mod|div)$/i;
    const vars = new Map();                    // nom -> type prouvé, ou null
    const hide = text => {
      const lits = [];
      const e = text.replace(/"[^"]*"|'[^']*'/g, m => ' §' + (lits.push(m) - 1) + ' ');
      return { e, lits };
    };
    const names = e => (e.replace(/§\d+/g, ' ').match(/(?<![\w.])[a-z_]\w*(?!\w|\s*\()/gi) || []).filter(v => !WORDS.test(v));
    const set = (v, type) => {
      if (!/^[a-z_]\w*$/i.test(v) || WORDS.test(v)) return false;
      const old = vars.get(v);
      if (!vars.has(v)) vars.set(v, null);
      if (!type || chosen[v] || old === type) return false;
      if (old && !(old === 'entier' && type === 'reel') && !(old === 'caractere' && type === 'chaine')) return false;
      vars.set(v, type);
      return true;
    };
    // Type d'une expression, ou null si on ne peut pas le savoir
    const typeOf = (e, lits) => {
      e = e.trim();
      if (/[<>=≤≥≠]|(?<!\w)(et|ou|non|vrai|faux)(?!\w)/i.test(e)) return 'booleen';
      if (lits.length && /§/.test(e)) {
        const only = e.match(/^§(\d+)$/);
        return only && /^'.'$/.test(lits[only[1]]) ? 'caractere' : 'chaine';
      }
      const types = names(e).map(v => vars.get(v));
      if (types.includes('chaine')) return 'chaine';
      if (/\b(mod|div)\b/i.test(e)) return 'entier';
      if (/\/|\d\.\d|\bracine\s*\(/i.test(e) || types.includes('reel')) return 'reel';
      if (/^[a-z_]\w*$/i.test(e)) return vars.get(e) || null;
      if (types.length ? types.every(t => t === 'entier') : /\d/.test(e)) return 'entier';
      return null;
    };

    Object.entries(chosen).forEach(([v, t]) => vars.set(v, t));
    const assigns = [], tests = [];
    list.forEach(n => {
      const text = n.text.trim().replace(/;$/, '');
      if (n.kind === 'lire') text.split(',').forEach(v => set(v.trim()));
      if (n.kind === 'ecrire') { const h = hide(text); names(h.e).forEach(v => set(v)); }
      if (n.kind === 'action') {
        const h = hide(normAction(text));
        const m = h.e.match(/^\s*([a-z_]\w*)\s*(?:<-|←)\s*(.+)$/i);
        if (m) { set(m[1]); names(m[2]).forEach(v => set(v)); assigns.push([m[1], m[2], h.lits]); }
      }
      if (n.kind === 'pour') {
        const h = hide(text);
        names(h.e).filter(v => !/^(de|a|pas)$/i.test(v)).forEach(v => set(v, 'entier'));
      }
      if (n.kind === 'si' || n.kind === 'tantque') {
        const h = hide(text);
        names(h.e).forEach(v => set(v));
        tests.push(h);
      }
      // indices de tableau et opérandes de mod / div : entiers
      const h = hide(text);
      (h.e.match(/\[[^\]]*\]/g) || []).forEach(x => names(x).forEach(v => set(v, 'entier')));
      for (const m of h.e.matchAll(/([a-z_]\w*)\s+(?:mod|div)\b|\b(?:mod|div)\s+([a-z_]\w*)/gi)) set(m[1] || m[2], 'entier');
    });

    for (let changed = true; changed;) {
      changed = false;
      assigns.forEach(([v, e, lits]) => { if (set(v, typeOf(e, lits))) changed = true; });
      tests.forEach(({ e, lits }) => e.split(/(?<!\w)(?:et|ou)(?!\w)/i).forEach(part => {
        const sides = part.replace(/[()]/g, ' ').split(/<>|!=|==|<=|>=|[<>=≤≥≠]/).map(x => x.trim());
        if (sides.length === 1) {              // « si ok » ou « si non ok »
          const m = sides[0].match(/^(?:non\s+)?([a-z_]\w*)$/i);
          if (m && set(m[1], 'booleen')) changed = true;
          return;
        }
        sides.forEach((a, k) => {
          const other = sides[1 - k];
          if (!other || !/^[a-z_]\w*$/i.test(a)) return;
          const t = typeOf(other, lits);
          // comparer à un entier ne dit pas si la variable est entière ou réelle
          if (!(t === 'entier' && /^-?\d+$/.test(other)) && set(a, t)) changed = true;
        });
      }));
    }

    const unsure = [...vars].filter(([, t]) => !t).map(([v]) => v);
    unsure.forEach(v => vars.set(v, 'reel'));
    return { vars, unsure };
  }

  function toCode(nodes, algoName, chosen = {}) {
    const { stripComment, split } = globalThis.AlgoText;
    nodes = nodes.map(n => ({ ...n, text: stripComment(n.text || '').trim() }));
    // Un bloc « a <- 1; b <- 2 » est analysé comme deux instructions
    const expand = list => list.flatMap(n => {
      const s = n.kind === 'action' ? split(n.text) : [];
      return s.length > 1 ? s.map(text => ({ ...n, text, multi: true })) : [n];
    });
    const by = new Map(nodes.map(n => [n.id, n])), lines = [], seen = new Set();
    const mainLine = new Map();                // forme hors si / boucle -> numéro de ligne
    const to = (n, p) => {
      if (!by.has(n[p])) throw new Error('Il manque une flèche à partir de « ' + (n.text || KINDS[n.kind]) + ' ».');
      return n[p];
    };
    function reach(start, stops) {
      const list = [start], out = [];
      for (let k = 0; k < list.length; k++) {
        const n = by.get(list[k]);
        if (!n || stops.has(n.id)) continue;
        out.push(n.id);
        ports(n).forEach(p => { if (n[p] != null && !list.includes(n[p])) list.push(n[p]); });
      }
      return out;
    }
    function walk(id, stops, depth, path) {
      const pad = '    '.repeat(depth), add = s => lines.push(pad + s);
      while (!stops.has(id)) {
        const n = by.get(id);
        if (n.kind === 'fin') {
          if (depth > 1) throw new Error('Dans une boucle, revenez à l’hexagone (ou utilisez Sortir) au lieu d’aller vers Fin.');
          return;
        }
        if (path.has(id)) throw new Error('Une boucle doit passer par un hexagone (Tant que ou Pour).');
        path = new Set(path).add(id);
        seen.add(id);
        const t = n.text.trim().replace(/;$/, '');
        if (n.kind === 'sortir') { add('sortir;'); return; }
        if (isLoop(n)) {
          add((n.kind === 'pour' ? 'pour ' : 'tantque ') + t + ' faire');
          walk(to(n, 'oui'), new Set(stops).add(id), depth + 1, path);
          add(n.kind === 'pour' ? 'finpour' : 'fintantque');
          id = to(n, 'non');
        } else if (n.kind === 'si') {
          const no = new Set(reach(to(n, 'non'), stops));
          const join = reach(to(n, 'oui'), stops).find(x => no.has(x));
          const end = join == null ? stops : new Set(stops).add(join);
          add('si ' + t + ' alors');
          walk(n.oui, end, depth + 1, path);
          if (!end.has(n.non)) { add('sinon'); walk(n.non, end, depth + 1, path); }
          add('finsi');
          if (join == null) return;
          id = join;
        } else {
          const text = n.kind === 'action' ? split(t).map(normAction).join('; ') : t;
          if (depth === 1) mainLine.set(n.id, lines.length);
          add((n.kind === 'action' ? text : n.kind + '(' + text + ')') + ';');
          id = to(n, 'next');
        }
      }
    }
    const start = nodes.find(n => n.kind === 'debut');
    walk(to(start, 'next'), new Set(), 1, new Set());

    // Types : ceux que le dessin prouve, puis le choix de l'utilisateur
    const { vars, unsure } = inferVars(expand(nodes.filter(n => seen.has(n.id))), chosen);
    // Constante : une seule affectation, d'une valeur fixe, hors si / boucle, jamais lue ni modifiée
    const writes = new Map(), dropped = new Set();
    const write = (v, id, value) => writes.set(v, [...(writes.get(v) || []), { id, value }]);
    const multi = new Set();
    expand(nodes.filter(n => seen.has(n.id))).forEach(n => {
      if (n.multi) multi.add(n.id);
      const t = n.text.trim().replace(/;$/, '');
      if (n.kind === 'lire') t.split(',').forEach(v => write(v.trim().split('[')[0], n.id));
      if (n.kind === 'pour') write(t.split(/\s|<|←|=/)[0], n.id);
      if (n.kind === 'action') {
        const m = normAction(t).match(/^\s*([a-z_]\w*)\s*(?:\[.*\]\s*)?(?:<-|←)\s*(.+)$/i);
        if (m) write(m[1], n.id, m[2].trim());
      }
    });
    const consts = [];
    writes.forEach((list, v) => {
      const { id, value } = list[0];
      if (list.length > 1 || multi.has(id) || !mainLine.has(id) || !vars.has(v)) return;
      if (!/^(-?\d+(\.\d+)?|"[^"]*"|'[^']*'|vrai|faux)$/i.test(value || '')) return;
      consts.push('    ' + v + ' = ' + value + ';');
      dropped.add(mainLine.get(id));
      vars.delete(v);
    });

    toCode.vars = vars;
    toCode.unsure = unsure;
    const byType = new Map();                  // type -> noms, dans l'ordre d'apparition
    vars.forEach((ty, v) => byType.set(ty, [...(byType.get(ty) || []), v]));
    const decl = vars.size
      ? ['Var', ...[...byType].map(([ty, list]) => '    ' + list.join(', ') + ': ' + ty[0].toUpperCase() + ty.slice(1) + ';')]
      : ['Var'];
    const title = (algoName || 'MonDessin').replace(/[^\w]/g, '_') || 'MonDessin';
    const constDecl = consts.length ? ['Const', ...consts] : [];
    const body = lines.filter((_, k) => !dropped.has(k));
    return ['Algorithme ' + title + ';', ...decl, ...constDecl, 'Debut', ...body, 'Fin'].join('\n');
  }

  if (typeof document === 'undefined') { module.exports = toCode; return; }

  // ---------- Éditeur ----------
  const KEY = 'algofx-dessin';
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const snap = v => Math.round(v / 10) * 10;
  const fresh = () => [{ id: 1, kind: 'debut', text: '', x: 340, y: 50 }, { id: 2, kind: 'fin', text: '', x: 340, y: 460 }];
  const ASK = {
    action: ['Instruction (ex : s <- s + i)', ''],
    lire: ['Variable à lire', 'n'],
    ecrire: ['Texte ou variable à afficher', ''],
    si: ['Condition', 'n > 0'],
    tantque: ['Condition de la boucle', 'i <= n'],
    pour: ['Compteur et bornes', 'i de 1 a 10']
  };
  const FILLS = {
    debut: 'var(--dessin-fill-debut)', fin: 'var(--dessin-fill-fin)', sortir: 'var(--dessin-fill-sortir)',
    lire: 'var(--dessin-fill-lire)', ecrire: 'var(--dessin-fill-ecrire)', si: 'var(--dessin-fill-si)',
    tantque: 'var(--dessin-fill-tantque)', pour: 'var(--dessin-fill-pour)', action: 'var(--dessin-fill-action)'
  };
  const STROKES = {
    debut: 'var(--dessin-stroke-debut)', fin: 'var(--dessin-stroke-fin)', sortir: 'var(--dessin-stroke-sortir)',
    lire: 'var(--dessin-stroke-lire)', ecrire: 'var(--dessin-stroke-ecrire)', si: 'var(--dessin-stroke-si)',
    tantque: 'var(--dessin-stroke-tantque)', pour: 'var(--dessin-stroke-pour)', action: 'var(--dessin-stroke-action)'
  };
  const SWATCHES = {
    action: '<rect x="2" y="2" width="20" height="12" rx="2" fill="var(--dessin-fill-action)" stroke="var(--dessin-stroke-action)" stroke-width="1.5"/>',
    lire: '<polygon points="6,2 22,2 18,14 2,14" fill="var(--dessin-fill-lire)" stroke="var(--dessin-stroke-lire)" stroke-width="1.5"/>',
    ecrire: '<polygon points="6,2 22,2 18,14 2,14" fill="var(--dessin-fill-ecrire)" stroke="var(--dessin-stroke-ecrire)" stroke-width="1.5"/>',
    si: '<polygon points="12,1 23,8 12,15 1,8" fill="var(--dessin-fill-si)" stroke="var(--dessin-stroke-si)" stroke-width="1.5"/>',
    tantque: '<polygon points="6,2 18,2 23,8 18,14 6,14 1,8" fill="var(--dessin-fill-tantque)" stroke="var(--dessin-stroke-tantque)" stroke-width="1.5"/>',
    pour: '<polygon points="6,2 18,2 23,8 18,14 6,14 1,8" fill="var(--dessin-fill-pour)" stroke="var(--dessin-stroke-pour)" stroke-width="1.5"/>',
    sortir: '<rect x="2" y="2" width="20" height="12" rx="6" fill="var(--dessin-fill-sortir)" stroke="var(--dessin-stroke-sortir)" stroke-width="1.5"/>'
  };

  window.openDrawing = function (initialNodes, initialName) {
    let nodes;
    let algoName = typeof initialName === 'string' && initialName.trim() ? initialName.trim() : '';
    if (Array.isArray(initialNodes) && initialNodes.length) {
      nodes = initialNodes;
    } else {
      try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        if (Array.isArray(saved)) nodes = saved;
        else if (saved && Array.isArray(saved.nodes)) { nodes = saved.nodes; if (!algoName && saved.name) algoName = saved.name; }
      } catch (e) { nodes = null; }
      if (!Array.isArray(nodes) || !nodes.length) nodes = fresh();
    }
    if (!algoName) {
      const ed = document.getElementById('codeEditor');
      const m = ed && ed.value.match(/algorithme\s+([^\s;]+)/i);
      algoName = (m && m[1]) || 'MonDessin';
    }
    let sel = null, selEdge = null, link = null, drag = null, pointerPos = null, pendingEdit = null, zoom = 1;

    const box = document.createElement('dialog');
    box.className = 'flowchart-dialog dessin-dialog';
    box.setAttribute('aria-label', 'Dessiner un organigramme');
    const paletteHtml = Object.keys(ASK).concat('sortir').map(k =>
      `<div class="dessin-palette-item" data-kind="${k}" title="Glisser sur le canvas ou cliquer pour ajouter">`
      + `<svg class="dessin-palette-swatch" viewBox="0 0 24 16" aria-hidden="true">${SWATCHES[k]}</svg>`
      + `<span>${KINDS[k]}</span></div>`
    ).join('');

    box.innerHTML = `<div class="flowchart-header">
        <div class="flowchart-title-group">
          <span class="flowchart-title-icon" aria-hidden="true"></span>
          <h3 class="flowchart-title">Dessiner un organigramme</h3>
          <span class="flowchart-algo-name">${esc(algoName)}</span>
        </div>
        <button type="button" class="flowchart-close-btn" data-a="close" aria-label="Fermer" title="Fermer (Échap)">✕</button>
      </div>
      <div class="flowchart-toolbar">
        <div class="flowchart-zoom-group">
          <button type="button" class="flowchart-tool-btn dessin-tool-btn" data-a="undo" disabled title="Annuler (Ctrl+Z)">↶ Annuler</button>
          <button type="button" class="flowchart-tool-btn dessin-tool-btn" data-a="redo" disabled title="Refaire (Ctrl+Y)">↷ Refaire</button>
          <button type="button" class="flowchart-tool-btn dessin-tool-btn" data-a="edit" disabled title="Modifier le bloc sélectionné (Entrée)"> Modifier</button>
          <button type="button" class="flowchart-tool-btn dessin-tool-btn" data-a="del" disabled title="Supprimer le bloc sélectionné (Suppr)">🗑️ Supprimer</button>
          <button type="button" class="flowchart-tool-btn" data-a="nouveau" title="Créer un nouveau diagramme">📄 Nouveau</button>
          <button type="button" class="flowchart-tool-btn" data-a="new" title="Réinitialiser le dessin"> Vider</button>
          <button type="button" class="flowchart-tool-btn" data-a="open" title="Ouvrir un fichier .diag">📂 Ouvrir</button>
          <button type="button" class="flowchart-tool-btn" data-a="save" title="Enregistrer en fichier .diag">💾 Sauver</button>
        </div>
        <div class="flowchart-zoom-group" role="group" aria-label="Zoom">
          <button type="button" class="flowchart-tool-btn" data-a="zoom-out" title="Zoom arrière (-)">−</button>
          <button type="button" class="flowchart-zoom-level" data-a="zoom-reset" title="Réinitialiser à 100% (0)">100%</button>
          <button type="button" class="flowchart-tool-btn" data-a="zoom-in" title="Zoom avant (+)">+</button>
          <button type="button" class="flowchart-tool-btn" data-a="zoom-fit" title="Ajuster à la fenêtre">Ajuster</button>
          <button type="button" class="flowchart-tool-btn" data-a="theme" title="Basculer le thème du dessin"></button>
          <button type="button" class="flowchart-tool-btn" data-a="toggle-bw" aria-pressed="false" title="Afficher et exporter en noir et blanc">Noir &amp; blanc</button>
        </div>
        <span class="dessin-status" aria-live="polite">Glissez une forme sur le canvas, puis reliez les points.</span>
        <div class="flowchart-export-group">
          <button type="button" class="flowchart-tool-btn flowchart-export-btn" data-a="png" title="Exporter en image PNG">⬇ PNG</button>
          <button type="button" class="flowchart-tool-btn flowchart-export-btn" data-a="svg" title="Exporter en fichier vectoriel SVG">⬇ SVG</button>
          <button type="button" class="flowchart-tool-btn" data-a="code" title="Convertir vers l'éditeur">⇒ Algorithme</button>
          <button type="button" class="flowchart-tool-btn flowchart-primary-btn" data-a="run" title="Exécuter dans la console">▶ Exécuter</button>
        </div>
        <input type="file" class="dessin-file-input" accept=".diag,application/json" hidden>
      </div>
      <div class="dessin-body">
        <aside class="dessin-palette" aria-label="Palette de formes">
          <div class="dessin-palette-title">Formes</div>
          ${paletteHtml}
          <div class="dessin-palette-hint">
            • Glissez ou cliquez une forme pour l’ajouter.<br>
            • Double-cliquez un bloc pour le modifier.<br>
            • Reliez un point (vert = Vrai, rouge = Faux) vers le bloc suivant.<br>
            • Cliquez un lien (+ Suppr) ou double-cliquez-le pour le retirer.
          </div>
        </aside>
        <div class="flowchart-viewport dessin-viewport">
          <div class="dessin-canvas-wrap">
            <svg class="dessin-svg" width="1400" height="1600" font-family="monospace" font-size="13"></svg>
          </div>
        </div>
        <div class="dessin-edit-backdrop" hidden>
          <form class="dessin-edit-card">
            <h4 class="dessin-edit-label"></h4>
            <input type="text" class="dessin-edit-input" autocomplete="off" spellcheck="false">
            <div class="dessin-edit-actions">
              <button type="button" class="flowchart-tool-btn" data-edit="cancel">Annuler</button>
              <button type="submit" class="flowchart-tool-btn flowchart-primary-btn">Valider</button>
            </div>
          </form>
        </div>
        <div class="dessin-edit-backdrop dessin-confirm-backdrop" hidden>
          <div class="dessin-edit-card" role="alertdialog" aria-modal="true">
            <h4 class="dessin-confirm-title"></h4>
            <p class="dessin-confirm-msg" style="margin:0;font-size:13px;color:var(--text-muted);line-height:1.45"></p>
            <div class="dessin-edit-actions">
              <button type="button" class="flowchart-tool-btn" data-confirm="cancel">Annuler</button>
              <button type="button" class="flowchart-tool-btn" data-confirm="alt" hidden></button>
              <button type="button" class="flowchart-tool-btn flowchart-primary-btn" data-confirm="ok">Confirmer</button>
            </div>
          </div>
        </div>
      </div>`;

    document.body.appendChild(box);
    const svg = box.querySelector('.dessin-svg');
    const scroller = box.querySelector('.dessin-viewport');
    const statusEl = box.querySelector('.dessin-status');
    const editBtn = box.querySelector('[data-a="edit"]');
    const delBtn = box.querySelector('[data-a="del"]');
    const zoomLabel = box.querySelector('[data-a="zoom-reset"]');
    const themeBtn = box.querySelector('[data-a="theme"]');
    const THEME_KEY = 'algofx_dessin_theme';
    let dessinTheme;
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') dessinTheme = savedTheme;
    } catch (e) { /* stockage indisponible */ }
    if (!dessinTheme) {
      dessinTheme = 'light';
    }
    const applyDessinTheme = next => {
      dessinTheme = next === 'light' ? 'light' : 'dark';
      box.setAttribute('data-dessin-theme', dessinTheme);
      themeBtn.textContent = dessinTheme === 'dark' ? '☀️ Clair' : '🌙 Sombre';
      themeBtn.title = dessinTheme === 'dark' ? 'Passer le dessin en thème clair' : 'Passer le dessin en thème sombre';
      themeBtn.setAttribute('aria-pressed', String(dessinTheme === 'light'));
    };
    applyDessinTheme(dessinTheme);
    const fileInput = box.querySelector('.dessin-file-input');
    const editBackdrop = box.querySelector('.dessin-edit-backdrop');
    const editForm = box.querySelector('.dessin-edit-card');
    const editLabel = box.querySelector('.dessin-edit-label');
    const editInput = box.querySelector('.dessin-edit-input');
    const confirmBackdrop = box.querySelector('.dessin-confirm-backdrop');
    const confirmTitle = box.querySelector('.dessin-confirm-title');
    const confirmMsg = box.querySelector('.dessin-confirm-msg');
    const confirmCancelBtn = box.querySelector('[data-confirm="cancel"]');
    const confirmOkBtn = box.querySelector('[data-confirm="ok"]');
    const confirmAltBtn = box.querySelector('[data-confirm="alt"]');
    let pendingConfirm = null;
    let pendingAlt = null;

    const openConfirmModal = (title, msg, onYes, opts) => {
      confirmTitle.textContent = title;
      confirmMsg.textContent = msg;
      pendingConfirm = onYes;
      pendingAlt = opts && opts.onAlt || null;
      confirmCancelBtn.hidden = !!(opts && opts.hideCancel);
      confirmOkBtn.textContent = (opts && opts.okLabel) || 'Confirmer';
      if (opts && opts.altLabel && pendingAlt) {
        confirmAltBtn.textContent = opts.altLabel;
        confirmAltBtn.hidden = false;
      } else {
        confirmAltBtn.hidden = true;
      }
      confirmBackdrop.hidden = false;
      requestAnimationFrame(() => confirmOkBtn.focus());
    };
    const showErrorDialog = (title, msg) => {
      setStatus(msg, true);
      openConfirmModal(title, msg, null, { okLabel: 'Compris', hideCancel: true });
    };
    const closeConfirmModal = choice => {
      const fn = choice === 'ok' ? pendingConfirm : choice === 'alt' ? pendingAlt : null;
      pendingConfirm = null;
      pendingAlt = null;
      confirmBackdrop.hidden = true;
      if (fn) fn();
    };
    confirmCancelBtn.onclick = () => closeConfirmModal(false);
    confirmAltBtn.onclick = () => closeConfirmModal('alt');
    confirmOkBtn.onclick = () => closeConfirmModal('ok');
    confirmBackdrop.onclick = e => { if (e.target === confirmBackdrop) closeConfirmModal(false); };

    const TYPES = { entier: 'Entier', reel: 'Réel', chaine: 'Chaîne de caractères', caractere: 'Caractère', booleen: 'Booléen' };
    const varTypes = {};                       // choix de l'utilisateur, gardés tant que la fenêtre est ouverte

    function askTypes(vars, unsure, done) {
      const back = document.createElement('div');
      back.className = 'dessin-edit-backdrop';
      back.innerHTML = `<form class="dessin-edit-card" style="max-height:80%;overflow:auto">
          <h4>Types des variables</h4>
          <p style="margin:0;font-size:13px;color:var(--text-muted)">Choisissez le type des variables marquées « à choisir ».</p>
          ${[...vars].map(([v, ty]) => `<label style="display:flex;justify-content:space-between;align-items:center;gap:12px">
            <span>${esc(v)}${unsure.includes(v) ? ' <small>(à choisir)</small>' : ''}</span>
            <select class="dessin-edit-input" style="width:auto" data-var="${esc(v)}">
              ${unsure.includes(v) ? '<option value="" selected disabled>—</option>' : ''}
              ${Object.entries(TYPES).map(([k, name]) => `<option value="${k}"${!unsure.includes(v) && k === ty ? ' selected' : ''}>${name}</option>`).join('')}
            </select></label>`).join('')}
          <div class="dessin-edit-actions">
            <button type="button" class="flowchart-tool-btn">Annuler</button>
            <button type="submit" class="flowchart-tool-btn flowchart-primary-btn">Générer</button>
          </div>
        </form>`;
      editBackdrop.parentNode.appendChild(back);
      const selects = [...back.querySelectorAll('select')];
      selects.forEach(el => {
        el.required = true;
        el.onchange = () => { varTypes[el.dataset.var] = el.value; };
      });
      back.querySelector('button[type="button"]').onclick = () => back.remove();
      back.querySelector('form').onsubmit = e => { e.preventDefault(); back.remove(); done(); };
      back.onkeydown = e => {
        e.stopPropagation();
        if (e.key === 'Escape') { e.preventDefault(); back.remove(); }
      };
      selects[0].focus();
    }

    const setStatus = (msg, isError = false) => {
      statusEl.textContent = msg;
      statusEl.classList.toggle('is-error', isError);
    };

    const syncButtons = () => {
      editBtn.disabled = !(sel && ASK[sel.kind]);
      delBtn.disabled = !((sel && sel.kind !== 'debut' && sel.kind !== 'fin') || selEdge);
    };

    const labelText = n => {
      if (!n.text) return KINDS[n.kind];
      if (isLoop(n) || n.kind === 'lire' || n.kind === 'ecrire') return KINDS[n.kind] + ' ' + n.text;
      return n.text;
    };
    const width = n => {
      const extra = isLoop(n) ? 84 : n.kind === 'si' ? 76 : (n.kind === 'lire' || n.kind === 'ecrire') ? 68 : 50;
      return Math.max(120, labelText(n).length * 8 + extra);
    };
    const halfH = n => n.kind === 'si' ? 24 : 19;

    // Pour un losange (Si), Faux est à droite si Sinon contient des instructions, sinon en bas
    const hasSinon = n => {
      if (n.kind !== 'si' || n.oui == null || n.non == null) return true;
      const seen = new Set([n.id]);
      const q = [n.oui];
      for (let k = 0; k < q.length; k++) {
        const cur = q[k];
        if (cur === n.non) return false;
        if (seen.has(cur)) continue;
        seen.add(cur);
        const m = nodes.find(x => x.id === cur);
        if (m) ports(m).forEach(p => { if (m[p] != null && !seen.has(m[p])) q.push(m[p]); });
      }
      return true;
    };

    const isNextLeft = n => {
      if (n.kind !== 'action' && n.kind !== 'lire' && n.kind !== 'ecrire') return false;
      const t = n.next != null && nodes.find(m => m.id === n.next);
      return !!(t && ((isLoop(t) && n.y >= t.y) || (t.y <= n.y && t.x < n.x)));
    };

    const portDir = (n, p) => {
      if (n.kind === 'si') {
        if (p === 'oui') return 'left';
        return hasSinon(n) ? 'right' : 'bottom';
      }
      if (p === 'non') return 'right';
      if (p === 'next' && isNextLeft(n)) return 'left';
      return 'bottom';
    };

    const portPos = (n, p) => {
      const hw = width(n) / 2, hh = halfH(n), dir = portDir(n, p);
      if (dir === 'left') {
        const inset = (n.kind === 'lire' || n.kind === 'ecrire') ? 5 : 0;
        return [n.x - hw + inset, n.y];
      }
      if (dir === 'right') return [n.x + hw, n.y];
      return [n.x, n.y + hh];
    };

    const BASE_W = 1400, BASE_H = 1600, MAX_W = BASE_W * 4, MAX_H = BASE_H * 4;
    let canvasW = BASE_W, canvasH = BASE_H;

    // Tracé structuré, comme dans l'Organigramme ; null s'il traverserait une forme
    function cleanRoute(n, p, t, isLeftEntry) {
      const [sx, sy] = portPos(n, p), dir = portDir(n, p);
      const tx = t.x, ty = t.y - halfH(t);

      // Couloirs à gauche et à droite du corps d'une boucle
      const lanes = loop => {
        const seen = new Set([loop.id]), body = [loop], q = [loop.oui];
        for (let k = 0; k < q.length; k++) {
          const m = !seen.has(q[k]) && nodes.find(x => x.id === q[k]);
          if (!m) continue;
          seen.add(m.id);
          body.push(m);
          ports(m).forEach(o => q.push(m[o]));
        }
        const off = 10 + 10 * body.filter(isLoop).length;
        return {
          left: Math.min(...body.map(m => m.x - width(m) / 2)) - off,
          right: Math.max(...body.map(m => m.x + width(m) / 2)) + off,
          bottom: Math.max(...body.map(m => m.y + halfH(m))) + off
        };
      };

      let pts;
      if (isLeftEntry) {                       // retour vers l'hexagone
        const L = lanes(t), end = [t.x - width(t) / 2, t.y];
        if (dir === 'left') {
          const x = Math.min(L.left, sx - 10);
          pts = [[sx, sy], [x, sy], [x, t.y], end];
        } else if (dir === 'bottom') {
          pts = [[sx, sy], [sx, sy + 10], [L.left, sy + 10], [L.left, t.y], end];
        } else {
          const R = isLoop(n) ? lanes(n) : { right: sx + 10, bottom: n.y + halfH(n) + 10 };
          pts = [[sx, sy], [R.right, sy], [R.right, R.bottom], [L.left, R.bottom], [L.left, t.y], end];
        }
      } else if (ty > sy) {
        const ay = Math.max(sy + 2, ty - 20);   // 10 px droits avant la pointe
        if (dir === 'bottom') pts = [[sx, sy], [sx, ay], [tx, ay], [tx, ty]];
        else if (isLoop(n)) {                  // sortie de boucle
          const R = lanes(n).right;
          pts = [[sx, sy], [R, sy], [R, ay], [tx, ay], [tx, ty]];
        } else if (dir === 'left' ? tx < sx : tx > sx) pts = [[sx, sy], [tx, sy], [tx, ty]];
      }
      if (!pts) return null;

      const crosses = pts.slice(1).some(([x2, y2], i) => {
        const [x1, y1] = pts[i];
        return nodes.some(m => {
          if ((i === 0 && m === n) || (i === pts.length - 2 && m === t)) return false;
          const hw = width(m) / 2 - 1, hh = halfH(m) - 1;
          return Math.max(x1, x2) > m.x - hw && Math.min(x1, x2) < m.x + hw
            && Math.max(y1, y2) > m.y - hh && Math.min(y1, y2) < m.y + hh;
        });
      });
      if (crosses) return null;
      const out = pts.filter((pt, i) => !i || pt[0] !== pts[i - 1][0] || pt[1] !== pts[i - 1][1]);
      return { d: 'M' + out.map(pt => pt[0] + ' ' + pt[1]).join(' L'), mergeOnly: false };
    }

    function routeEdge(n, p, t, usedCells, inSlot, COLS, ROWS) {
      const [sx, sy] = portPos(n, p);
      const dir = portDir(n, p);
      const isLeftEntry = inSlot.side === 'left';
      const simple = cleanRoute(n, p, t, isLeftEntry);
      if (simple) return simple;
      const tx = isLeftEntry ? t.x - width(t) / 2 : t.x;
      const ty = isLeftEntry ? t.y : t.y - halfH(t);
      const mergeOnly = inSlot.idx > 0;
      const STEP = 10, PAD = 4;
      const gx = x => Math.max(0, Math.min(COLS - 1, Math.round(x / STEP)));
      const gy = y => Math.max(0, Math.min(ROWS - 1, Math.round(y / STEP)));

      const blocked = new Uint8Array(COLS * ROWS);
      nodes.forEach(m => {
        const hw = width(m) / 2 + PAD, hh = halfH(m) + PAD;
        const c0 = Math.max(0, Math.ceil((m.x - hw) / STEP)), c1 = Math.min(COLS - 1, Math.floor((m.x + hw) / STEP));
        const r0 = Math.max(0, Math.ceil((m.y - hh) / STEP)), r1 = Math.min(ROWS - 1, Math.floor((m.y + hh) / STEP));
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) blocked[r * COLS + c] = 1;
        }
      });

      const ex = dir === 'left' ? Math.floor((sx - 8) / STEP) * STEP
        : dir === 'right' ? Math.ceil((sx + 8) / STEP) * STEP
        : Math.round(sx / STEP) * STEP;
      const ey = dir === 'bottom' ? Math.ceil((sy + 4) / STEP) * STEP : Math.round(sy / STEP) * STEP;
      const mergeStep = (!isLeftEntry && inSlot.total > 1)
        ? (inSlot.idx === 0 ? inSlot.total - 2 : inSlot.total - 1 - inSlot.idx) * 10
        : 0;
      const rawAy = isLeftEntry ? ty : Math.max(sy + 6, ty - 14 - mergeStep);
      const ax = isLeftEntry ? Math.floor((tx - 16) / STEP) * STEP : Math.round(tx / STEP) * STEP;
      const ay = isLeftEntry ? Math.round(ty / STEP) * STEP : Math.floor(rawAy / STEP) * STEP;
      const sc = gx(ex), sr = gy(ey), tc = gx(ax), tr = gy(ay);
      blocked[sr * COLS + sc] = 0;
      blocked[tr * COLS + tc] = 0;

      // A* sur grille orthogonale avec pénalité de virage et d'évitement des autres lignes
      const total = COLS * ROWS;
      const gScore = new Float32Array(total).fill(Infinity);
      const parent = new Int32Array(total).fill(-1);
      const pDir = new Int8Array(total).fill(-1);
      const closed = new Uint8Array(total);
      const startIdx = sr * COLS + sc, goalIdx = tr * COLS + tc;
      gScore[startIdx] = 0;
      const open = [[Math.abs(tc - sc) + Math.abs(tr - sr), startIdx]];
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      let found = false;

      while (open.length) {
        let bi = 0;
        for (let k = 1; k < open.length; k++) if (open[k][0] < open[bi][0]) bi = k;
        const [, cur] = open[bi];
        open[bi] = open[open.length - 1];
        open.pop();
        if (cur === goalIdx) { found = true; break; }
        if (closed[cur]) continue;
        closed[cur] = 1;
        const cc = cur % COLS, cr = (cur / COLS) | 0;
        for (let d = 0; d < 4; d++) {
          const nc = cc + dirs[d][0], nr = cr + dirs[d][1];
          if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) continue;
          const ni = nr * COLS + nc;
          if (closed[ni] || blocked[ni]) continue;
          const turn = pDir[cur] !== -1 && pDir[cur] !== d ? 0.5 : 0;
          const overlap = usedCells[ni] ? 12 : 0;
          const ng = gScore[cur] + 1 + turn + overlap;
          if (ng < gScore[ni]) {
            gScore[ni] = ng;
            parent[ni] = cur;
            pDir[ni] = d;
            open.push([ng + Math.abs(tc - nc) + Math.abs(tr - nr), ni]);
          }
        }
      }

      const pts = [[sx, sy], [ex, ey]];
      if (found) {
        const path = [];
        for (let cur = goalIdx; cur !== -1; cur = parent[cur]) {
          if (cur !== goalIdx) usedCells[cur] = 1;
          path.push([(cur % COLS) * STEP, ((cur / COLS) | 0) * STEP]);
        }
        path.reverse();
        path.forEach(pt => pts.push(pt));
      } else {
        const midY = (ey + ay) / 2;
        pts.push([ex, midY], [ax, midY]);
      }
      pts.push([ax, ay]);
      if (!mergeOnly) pts.push([tx, ty]);

      // Simplifie les points colinéaires
      const clean = [];
      for (const pt of pts) {
        while (clean.length >= 2) {
          const a = clean[clean.length - 2], b = clean[clean.length - 1];
          if ((a[0] === b[0] && b[0] === pt[0]) || (a[1] === b[1] && b[1] === pt[1])) clean.pop();
          else break;
        }
        const last = clean[clean.length - 1];
        if (!last || last[0] !== pt[0] || last[1] !== pt[1]) clean.push(pt);
      }
      return { d: 'M' + clean.map(pt => pt[0] + ' ' + pt[1]).join(' L'), mergeOnly };
    }

    function shape(n) {
      const w = width(n) / 2, { x, y } = n;
      const isSel = n === sel;
      const stroke = isSel ? 'var(--dessin-stroke-sel)' : (STROKES[n.kind] || 'var(--dessin-stroke-action)');
      const sw = isSel ? '2.5' : '1.5';
      const st = `data-id="${n.id}" fill="${FILLS[n.kind] || 'var(--dessin-fill-action)'}" stroke="${stroke}" stroke-width="${sw}" style="cursor:move"`;
      const poly = pts => `<polygon points="${pts.map(([a, b]) => (x + a) + ',' + (y + b)).join(' ')}" ${st}/>`;
      const hh = halfH(n);
      const form = n.kind === 'si' ? poly([[0, -hh], [w, 0], [0, hh], [-w, 0]])
        : isLoop(n) ? poly([[-w + 15, -hh], [w - 15, -hh], [w, 0], [w - 15, hh], [-w + 15, hh], [-w, 0]])
        : n.kind === 'lire' || n.kind === 'ecrire' ? poly([[-w + 10, -hh], [w, -hh], [w - 10, hh], [-w, hh]])
        : `<rect x="${x - w}" y="${y - hh}" width="${w * 2}" height="${hh * 2}" rx="${n.kind === 'action' ? 3 : hh}" ${st}/>`;
      const title = isLoop(n) || n.kind === 'lire' || n.kind === 'ecrire' || n.kind === 'si' ? KINDS[n.kind] + ' ' : '';
      return form + `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="var(--dessin-text)" pointer-events="none">${esc(n.text ? (title && n.kind !== 'si' ? title : '') + n.text : KINDS[n.kind])}</text>`;
    }

    const hist = [];
    let pos = -1;
    function record() {
      if (drag) return;                    // un déplacement = une seule étape
      const state = JSON.stringify(nodes);
      if (state === hist[pos]) return;
      hist.splice(pos + 1);
      hist.push(state);
      if (hist.length > 100) hist.shift();
      pos = hist.length - 1;
    }
    function stepDraw(delta) {
      if (drag || !hist[pos + delta]) return;
      pos += delta;
      nodes = JSON.parse(hist[pos]);
      sel = selEdge = link = null; pointerPos = null;
      render();
    }

    function render() {
      let maxX = BASE_W, maxY = BASE_H;
      nodes.forEach(n => {
        maxX = Math.max(maxX, n.x + width(n) / 2 + 160);
        maxY = Math.max(maxY, n.y + halfH(n) + 160);
      });
      canvasW = Math.min(MAX_W, Math.ceil(maxX / 100) * 100);
      canvasH = Math.min(MAX_H, Math.ceil(maxY / 100) * 100);
      svg.setAttribute('viewBox', '0 0 ' + canvasW + ' ' + canvasH);
      svg.setAttribute('width', Math.round(canvasW * zoom));
      svg.setAttribute('height', Math.round(canvasH * zoom));
      const COLS = Math.ceil(canvasW / 10), ROWS = Math.ceil(canvasH / 10);

      let edges = '', dots = '', preview = '';
      const usedCells = new Uint8Array(COLS * ROWS);
      const depth = new Map();
      const startNode = nodes.find(m => m.kind === 'debut');
      if (startNode) {
        const q = [startNode.id];
        depth.set(startNode.id, 0);
        for (let k = 0; k < q.length; k++) {
          const cur = nodes.find(m => m.id === q[k]);
          if (!cur) continue;
          const d = depth.get(cur.id);
          ports(cur).forEach(p => {
            if (cur[p] != null && !depth.has(cur[p])) {
              depth.set(cur[p], d + 1);
              q.push(cur[p]);
            }
          });
        }
      }

      const entrySide = (n, t) => (isLoop(t) && n.y >= t.y) ? 'left' : 'top';
      const inMap = new Map();
      nodes.forEach(n => ports(n).forEach(p => {
        const t = nodes.find(m => m.id === n[p]);
        if (t) {
          const key = t.id + ':' + entrySide(n, t);
          if (!inMap.has(key)) inMap.set(key, []);
          inMap.get(key).push({ n, p });
        }
      }));
      inMap.forEach((list, key) => {
        if (list.length < 2 || !key.endsWith(':top')) return;
        const tid = +key.split(':')[0];
        const t = nodes.find(m => m.id === tid);
        list.sort((a, b) => Math.abs(a.n.x - t.x) - Math.abs(b.n.x - t.x) || (depth.get(b.n.id) || 0) - (depth.get(a.n.id) || 0));
        const main = list.shift();
        list.sort((a, b) => (depth.get(b.n.id) || 0) - (depth.get(a.n.id) || 0) || b.n.y - a.n.y);
        list.unshift(main);
      });

      nodes.forEach(n => ports(n).forEach(p => {
        const [x, y] = portPos(n, p), dir = portDir(n, p), t = nodes.find(m => m.id === n[p]);
        if (t) {
          const side = entrySide(n, t);
          const list = inMap.get(t.id + ':' + side) || [];
          const idx = Math.max(0, list.findIndex(e => e.n === n && e.p === p));
          const { d, mergeOnly } = routeEdge(n, p, t, usedCells, { idx, total: list.length, side }, COLS, ROWS);
          const isEdgeSel = selEdge && selEdge.n === n && selEdge.p === p;
          const marker = mergeOnly ? '' : ` marker-end="url(#${isEdgeSel ? 'da-del' : 'da'})"`;
          edges += `<path d="${d}" fill="none" stroke="${isEdgeSel ? 'var(--dessin-edge-del)' : 'var(--dessin-edge)'}" stroke-width="${isEdgeSel ? 2.5 : 1.5}" stroke-linejoin="round"${marker} pointer-events="none"/>`;
          edges += `<path d="${d}" fill="none" stroke="transparent" stroke-width="14" data-edge-n="${n.id}" data-edge-p="${p}" style="cursor:pointer"/>`;
        }
        const on = link && link.n === n && link.p === p;
        const dotColor = on ? 'var(--dessin-dot-active)' : p === 'oui' ? 'var(--dessin-dot-oui)' : p === 'non' ? 'var(--dessin-dot-non)' : 'var(--dessin-dot-next)';
        dots += `<circle cx="${x}" cy="${y}" r="${on ? 7.5 : 5.5}" data-id="${n.id}" data-p="${p}" fill="${dotColor}" stroke="var(--dessin-dot-stroke)" stroke-width="1.5" style="cursor:crosshair"/>`;
        if (p !== 'next') {
          const lx = dir === 'left' ? x - 32 : dir === 'right' ? x + 10 : x + 9;
          const ly = dir === 'bottom' ? y + 16 : y - 8;
          dots += `<text x="${lx}" y="${ly}" font-size="11" font-weight="600" fill="${p === 'oui' ? 'var(--dessin-label-oui)' : 'var(--dessin-label-non)'}" pointer-events="none">${p === 'oui' ? 'Vrai' : 'Faux'}</text>`;
        }
      }));
      if (link && pointerPos) {
        const [sx, sy] = portPos(link.n, link.p);
        preview = `<path d="M${sx} ${sy} L${pointerPos[0]} ${pointerPos[1]}" fill="none" stroke="var(--dessin-stroke-sel)" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#da-active)" pointer-events="none"/>`;
      }
      svg.innerHTML = '<defs>'
        + '<marker id="da" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--dessin-edge)"/></marker>'
        + '<marker id="da-active" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--dessin-stroke-sel)"/></marker>'
        + '<marker id="da-del" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--dessin-edge-del)"/></marker>'
        + '</defs>' + edges + preview + nodes.map(shape).join('') + dots;
      record();
      syncButtons();
      box.querySelector('[data-a="undo"]').disabled = pos <= 0;
      box.querySelector('[data-a="redo"]').disabled = pos >= hist.length - 1;
      try { localStorage.setItem(KEY, JSON.stringify({ name: algoName, nodes })); } catch (e) { /* stockage indisponible */ }
    }

    const setZoom = next => {
      zoom = Math.min(2.5, Math.max(0.25, next));
      svg.setAttribute('width', Math.round(canvasW * zoom));
      svg.setAttribute('height', Math.round(canvasH * zoom));
      zoomLabel.textContent = Math.round(zoom * 100) + '%';
    };
    const fitToView = () => {
      let mx = 400, my = 400;
      nodes.forEach(n => { mx = Math.max(mx, n.x + width(n) / 2 + 60); my = Math.max(my, n.y + halfH(n) + 60); });
      const aw = Math.max(200, scroller.clientWidth - 32);
      const ah = Math.max(200, scroller.clientHeight - 32);
      setZoom(Math.min(1, aw / mx, ah / my));
    };

    const point = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / zoom, (e.clientY - r.top) / zoom]; };

    const openEditModal = (n, onDone) => {
      if (!ASK[n.kind]) { onDone(true); return; }
      pendingEdit = { n, onDone };
      editLabel.textContent = ASK[n.kind][0];
      editInput.value = n.text || ASK[n.kind][1];
      editBackdrop.hidden = false;
      requestAnimationFrame(() => { editInput.focus(); editInput.select(); });
    };

    const closeEditModal = saved => {
      if (!pendingEdit) return;
      const { n, onDone } = pendingEdit;
      const val = editInput.value.trim();
      pendingEdit = null;
      editBackdrop.hidden = true;
      if (saved && val) { n.text = val; onDone(true); }
      else { onDone(false); }
      render();
    };

    editForm.onsubmit = e => { e.preventDefault(); closeEditModal(true); };
    box.querySelector('[data-edit="cancel"]').onclick = () => closeEditModal(false);
    editBackdrop.onclick = e => { if (e.target === editBackdrop) closeEditModal(false); };

    const addNode = (kind, x, y) => {
      const n = { id: Math.max(...nodes.map(m => m.id)) + 1, kind, text: '', x: snap(Math.max(80, x)), y: snap(Math.max(40, y)) };
      while (nodes.some(m => Math.abs(m.x - n.x) < 40 && Math.abs(m.y - n.y) < 40)) n.y += 80;
      if (!ASK[kind]) {
        nodes.push(n); sel = n;
        setStatus('Forme ajoutée.');
        render();
        return;
      }
      openEditModal(n, ok => {
        if (!ok) return;
        nodes.push(n); sel = n;
        setStatus('Forme ajoutée.');
      });
    };

    // Palette drag-and-drop + click (le tactile utilise click pour permettre le défilement horizontal)
    box.querySelectorAll('.dessin-palette-item').forEach(item => {
      const kind = item.dataset.kind;
      let skipClick = false;
      item.addEventListener('click', () => {
        if (skipClick) { skipClick = false; return; }
        addNode(kind, (scroller.scrollLeft + scroller.clientWidth / 2) / zoom, (scroller.scrollTop + 150) / zoom);
      });
      item.addEventListener('pointerdown', e => {
        if (e.pointerType === 'touch' || e.button !== 0) return;
        e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        let ghost = null, moved = false;

        const onMove = ev => {
          if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
            moved = true;
            ghost = document.createElement('div');
            ghost.className = 'dessin-ghost';
            ghost.textContent = KINDS[kind];
            document.body.appendChild(ghost);
          }
          if (ghost) {
            ghost.style.left = ev.clientX + 'px';
            ghost.style.top = ev.clientY + 'px';
          }
        };

        const onUp = ev => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (ghost) ghost.remove();
          if (moved) {
            skipClick = true;
            const vr = scroller.getBoundingClientRect();
            if (ev.type !== 'pointercancel' && ev.clientX >= vr.left && ev.clientX <= vr.right && ev.clientY >= vr.top && ev.clientY <= vr.bottom) {
              const sr = svg.getBoundingClientRect();
              addNode(kind, (ev.clientX - sr.left) / zoom, (ev.clientY - sr.top) / zoom);
            }
          }
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    });

    let lastTap = null;
    svg.onpointerdown = e => {
      if (e.button === 2) return;
      const now = performance.now();
      const edgeN = e.target.dataset.edgeN, edgeP = e.target.dataset.edgeP;
      if (edgeN && edgeP) {
        const en = nodes.find(m => m.id === +edgeN);
        const key = edgeN + ':' + edgeP;
        if (lastTap && lastTap.kind === 'edge' && lastTap.key === key && now - lastTap.time < 350) {
          lastTap = null;
          if (en && en[edgeP] != null) {
            delete en[edgeP];
            selEdge = null;
            setStatus('Lien supprimé.');
            render();
          }
          return;
        }
        lastTap = { kind: 'edge', key, time: now };
        selEdge = en ? { n: en, p: edgeP } : null;
        sel = null; link = null; pointerPos = null;
        setStatus('Lien sélectionné — appuyez sur Suppr ou double-cliquez pour le retirer.');
        render();
        return;
      }
      const n = nodes.find(m => m.id === +e.target.dataset.id), p = e.target.dataset.p;
      selEdge = null;
      if (p) {
        lastTap = null;
        link = { n, p };
        pointerPos = point(e);
        setStatus('Cliquez ou relâchez sur la forme d’arrivée.');
      } else if (n && link) {
        lastTap = null;
        if (n !== link.n && n.kind !== 'debut') {
          link.n[link.p] = n.id;
          setStatus('Lien créé.');
        }
        link = null; pointerPos = null;
      } else if (n && ASK[n.kind] && lastTap && lastTap.kind === 'node' && lastTap.key === n.id && now - lastTap.time < 350) {
        lastTap = null; drag = null;
        sel = n; link = null; pointerPos = null;
        svg.style.touchAction = 'auto';
        render();
        openEditModal(n, () => {});
        return;
      } else {
        lastTap = n ? { kind: 'node', key: n.id, time: now } : null;
        sel = n || null; link = null; pointerPos = null;
        if (n) {
          const [x, y] = point(e);
          drag = { n, dx: n.x - x, dy: n.y - y };
          svg.setPointerCapture(e.pointerId);
        }
      }
      svg.style.touchAction = drag ? 'none' : 'auto';
      render();
    };

    svg.oncontextmenu = e => {
      const edgeN = e.target.dataset.edgeN, edgeP = e.target.dataset.edgeP;
      if (edgeN && edgeP) {
        e.preventDefault();
        const en = nodes.find(m => m.id === +edgeN);
        if (en && en[edgeP] != null) {
          delete en[edgeP];
          selEdge = null;
          setStatus('Lien supprimé.');
          render();
        }
        return;
      }
      const n = nodes.find(m => m.id === +e.target.dataset.id), p = e.target.dataset.p;
      if (n && p && n[p] != null) {
        e.preventDefault();
        delete n[p];
        selEdge = null;
        setStatus('Lien supprimé.');
        render();
      }
    };

    // Empêche le défilement tactile pendant le déplacement d'une forme
    svg.addEventListener('touchstart', e => { if (e.target.dataset.id) e.preventDefault(); }, { passive: false });

    svg.onpointermove = e => {
      if (drag) {
        const [x, y] = point(e);
        const nx = snap(Math.min(MAX_W - 80, Math.max(70, x + drag.dx)));
        const ny = snap(Math.min(MAX_H - 60, Math.max(40, y + drag.dy)));
        if (nx !== drag.n.x || ny !== drag.n.y) lastTap = null;
        drag.n.x = nx;
        drag.n.y = ny;
        render();
      } else if (link) {
        pointerPos = point(e);
        render();
      }
    };

    svg.onpointerup = e => {
      if (link && !e.target.dataset.p) {
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const n = target && nodes.find(m => m.id === +target.dataset.id);
        if (n && n !== link.n && n.kind !== 'debut') {
          link.n[link.p] = n.id;
          link = null; pointerPos = null;
          setStatus('Lien créé.');
          render();
        }
      }
      if (drag) { drag = null; render(); }
    };
    svg.onpointercancel = () => { drag = null; render(); };

    const deleteSelected = () => {
      if (selEdge) {
        delete selEdge.n[selEdge.p];
        selEdge = null;
        setStatus('Lien supprimé.');
        render();
        return;
      }
      if (!sel || sel.kind === 'debut' || sel.kind === 'fin') return;
      nodes = nodes.filter(n => n !== sel);
      nodes.forEach(n => ports(n).forEach(p => { if (n[p] === sel.id) delete n[p]; }));
      sel = link = null; pointerPos = null;
      setStatus('Forme supprimée.');
      render();
    };

    const openRunConsole = (code, dynamicVarList = []) => {
      if (typeof runAlgorithm !== 'function') {
        showErrorDialog('Moteur indisponible', 'Le moteur d’exécution est indisponible.');
        return;
      }
      const win = document.createElement('dialog');
      win.className = 'flowchart-dialog dessin-console-dialog';
      win.setAttribute('aria-label', 'Console d’exécution de l’organigramme');
      win.innerHTML = `<div class="flowchart-header">
          <div class="flowchart-title-group">
            <span class="flowchart-title-icon" aria-hidden="true">▶</span>
            <h3 class="flowchart-title">Console</h3>
            <span class="flowchart-algo-name">${esc(algoName)}</span>
          </div>
          <button type="button" class="flowchart-close-btn" data-c="close" aria-label="Fermer" title="Fermer (Échap)">✕</button>
        </div>
        <div class="dessin-console-body">
          <div class="dessin-console-output" role="log" aria-live="polite"></div>
          <div class="input-container dessin-console-input">
            <div class="dessin-console-prompt"></div>
            <div class="input-row">
              <input type="text" class="dessin-console-field" placeholder="Entrez une valeur...">
              <button type="button" class="flowchart-tool-btn flowchart-primary-btn" data-c="send">Envoyer</button>
            </div>
          </div>
        </div>
        <div class="flowchart-toolbar dessin-console-footer">
          <button type="button" class="flowchart-tool-btn" data-c="rerun" title="Relancer l’exécution">↺ Relancer</button>
          <button type="button" class="flowchart-tool-btn" data-c="close">Fermer</button>
        </div>`;
      document.body.appendChild(win);

      const consoleTarget = {
        output: win.querySelector('.dessin-console-output'),
        inputArea: win.querySelector('.dessin-console-input'),
        inputPrompt: win.querySelector('.dessin-console-prompt'),
        userInput: win.querySelector('.dessin-console-field')
      };

      const startRun = () => {
        if (typeof cancelExecution === 'function') cancelExecution();
        consoleTarget.inputArea.classList.remove('active');
        consoleTarget.output.innerHTML = '';
        if (typeof checkSyntax === 'function') {
          const result = checkSyntax(code);
          if (!result.isValid) {
            const title = (result.error && result.error.title) || 'Erreur de syntaxe';
            const desc = (result.error && result.error.description) || '';
            consoleTarget.output.innerHTML = `<span class="error">❌ ${esc(title)}${desc ? '\n' + esc(desc) : ''}</span>`;
            return;
          }
        }
        runAlgorithm(code, consoleTarget, dynamicVarList);
      };

      win.querySelector('[data-c="send"]').onclick = () => {
        if (typeof submitInput === 'function') submitInput();
      };
      consoleTarget.userInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (typeof submitInput === 'function') submitInput();
        }
      });
      win.querySelector('[data-c="rerun"]').onclick = startRun;
      win.querySelectorAll('[data-c="close"]').forEach(btn => { btn.onclick = () => win.close(); });
      win.addEventListener('click', e => { if (e.target === win) win.close(); });
      win.onclose = () => {
        if (typeof cancelExecution === 'function') cancelExecution();
        win.remove();
      };
      win.showModal();
      startRun();
    };

    const applyToEditor = (code, runAfter) => {
      const ed = document.getElementById('codeEditor');
      const commit = () => {
        ed.value = code;
        ed.dispatchEvent(new Event('input', { bubbles: true }));
        box.close();
        if (runAfter && typeof validateAndRun === 'function') validateAndRun();
      };
      if (ed.value.trim() && ed.value.trim() !== code.trim()) {
        openConfirmModal('Remplacer le code ?', 'L’éditeur contient déjà un algorithme. Voulez-vous le remplacer ?', commit);
      } else {
        commit();
      }
    };

    const saveDiagram = onSaved => {
      const defName = (algoName || 'organigramme').replace(/\.diag$/i, '');
      const target = { kind: 'action', text: defName };
      pendingEdit = {
        n: target,
        onDone: ok => {
          if (!ok) return;
          const raw = (target.text || defName).replace(/\.diag$/i, '').trim() || 'organigramme';
          algoName = raw;
          const badge = box.querySelector('.flowchart-algo-name');
          if (badge) badge.textContent = algoName;
          const blob = new Blob([JSON.stringify({ version: 1, name: algoName, nodes }, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = raw + '.diag'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          setStatus('Diagramme enregistré (' + raw + '.diag).');
          if (typeof onSaved === 'function') onSaved();
        }
      };
      editLabel.textContent = 'Nom du fichier (.diag)';
      editInput.value = defName;
      editBackdrop.hidden = false;
      requestAnimationFrame(() => { editInput.focus(); editInput.select(); });
    };

    const resetNewDiagram = () => {
      nodes = fresh();
      algoName = 'organigramme';
      const badge = box.querySelector('.flowchart-algo-name');
      if (badge) badge.textContent = algoName;
      Object.keys(varTypes).forEach(k => delete varTypes[k]);
      sel = selEdge = link = null; pointerPos = null;
      setStatus('Nouveau diagramme prêt.');
      render();
    };

    fileInput.onchange = () => {
      const f = fileInput.files && fileInput.files[0];
      fileInput.value = '';
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          const loaded = Array.isArray(data) ? data : data && data.nodes;
          if (!Array.isArray(loaded) || !loaded.some(m => m.kind === 'debut') || !loaded.some(m => m.kind === 'fin')) {
            throw new Error('Format .diag invalide.');
          }
          nodes = loaded;
          algoName = (data && data.name) || f.name.replace(/\.diag$/i, '') || algoName;
          const badge = box.querySelector('.flowchart-algo-name');
          if (badge) badge.textContent = algoName;
          sel = selEdge = link = null; pointerPos = null;
          setStatus('Diagramme chargé (' + f.name + ').');
          render();
        } catch (err) {
          showErrorDialog('Impossible d’ouvrir le fichier', err.message);
        }
      };
      reader.readAsText(f);
    };

    const bwBtn = box.querySelector('[data-a="toggle-bw"]');
    let bw = false;
    const downloadFile = (url, file) => {
      const a = document.createElement('a');
      a.href = url; a.download = file; a.click();
    };
    const buildExportSVG = () => {
      const pad = 20;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      svg.querySelectorAll('rect, polygon, text, path[pointer-events="none"]').forEach(el => {
        if (el.closest('defs') || el.hasAttribute('stroke-dasharray')) return;
        try {
          const b = el.getBBox();
          if (!b.width && !b.height) return;
          minX = Math.min(minX, b.x);
          minY = Math.min(minY, b.y);
          maxX = Math.max(maxX, b.x + b.width);
          maxY = Math.max(maxY, b.y + b.height);
        } catch (e) { /* élément hors rendu */ }
      });
      if (!isFinite(minX)) {
        nodes.forEach(n => {
          const hw = width(n) / 2, hh = halfH(n);
          minX = Math.min(minX, n.x - hw);
          minY = Math.min(minY, n.y - hh);
          maxX = Math.max(maxX, n.x + hw);
          maxY = Math.max(maxY, n.y + hh);
        });
      }
      if (!isFinite(minX)) { minX = 0; minY = 0; maxX = 200; maxY = 200; }
      const vx = Math.floor(minX - pad), vy = Math.floor(minY - pad);
      const w = Math.max(40, Math.ceil(maxX - minX + pad * 2));
      const h = Math.max(40, Math.ceil(maxY - minY + pad * 2));
      const cs = getComputedStyle(box);
      const resolveVars = s => s.replace(/var\((--[^)]+)\)/g, (_, name) => cs.getPropertyValue(name).trim() || '#000000');
      const clone = svg.cloneNode(true);
      clone.querySelectorAll('circle[data-id], path[stroke="transparent"], path[stroke-dasharray]').forEach(el => el.remove());
      clone.querySelectorAll('[stroke-width="2.5"]').forEach(el => el.setAttribute('stroke-width', '1.5'));
      const bg = resolveVars('var(--dessin-canvas-bg)');
      const inner = resolveVars(clone.innerHTML);
      return {
        w, h,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vx} ${vy} ${w} ${h}" font-family="monospace" font-size="13"><rect x="${vx}" y="${vy}" width="${w}" height="${h}" fill="${bg}"/>${inner}</svg>`
      };
    };

    box.onclick = e => {
      const btn = e.target.closest('[data-a]');
      if (!btn) return;
      const a = btn.dataset.a;
      if (a === 'close') return box.close();
      if (a === 'undo') return stepDraw(-1);
      if (a === 'redo') return stepDraw(1);
      if (a === 'code' || a === 'run') {
        const generate = ask => {
          let code;
          try { code = toCode(nodes, algoName, varTypes); }
          catch (err) { showErrorDialog('Erreur dans le diagramme', err.message); return; }
          if (ask && toCode.unsure.length) askTypes(toCode.vars, toCode.unsure, () => generate(false));
          else if (a === 'run') openRunConsole(code, toCode.unsure);
          else applyToEditor(code, false);
        };
        const check = checkDiagram(nodes);
        const found = check.errors.length ? check.errors : check.warnings;
        if (a === 'run' && found.length) {
          sel = nodes.find(n => n.id === found[0].id) || null;
          render();
          const msg = found.slice(0, 6).map(x => x.msg).join('\n');
          if (check.errors.length) showErrorDialog('Erreurs à corriger', msg);
          else openConfirmModal('Attention', msg, () => generate(false), { okLabel: 'Exécuter quand même' });
          return;
        }
        generate(a === 'code');
        return;
      }
      if (a === 'toggle-bw') {
        bw = !bw;
        box.classList.toggle('is-bw', bw);
        bwBtn.setAttribute('aria-pressed', String(bw));
        bwBtn.title = bw ? 'Revenir en couleur' : 'Afficher et exporter en noir et blanc';
        return;
      }
      if (a === 'svg' || a === 'png') {
        const exp = buildExportSVG();
        const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(exp.svg);
        const base = (algoName || 'organigramme').replace(/[^\w-]/g, '_') || 'organigramme';
        if (a === 'svg') { downloadFile(src, base + '.svg'); return; }
        const img = new Image();
        img.onload = () => {
          const c = document.createElement('canvas'), k = Math.min(2, 8000 / Math.max(exp.w, exp.h));
          c.width = exp.w * k; c.height = exp.h * k;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          downloadFile(c.toDataURL('image/png'), base + '.png');
        };
        img.src = src;
        return;
      }
      if (a === 'save') { saveDiagram(); return; }
      if (a === 'open') { fileInput.click(); return; }
      if (a === 'zoom-in') { setZoom(zoom * 1.2); return; }
      if (a === 'zoom-out') { setZoom(zoom / 1.2); return; }
      if (a === 'zoom-reset') { setZoom(1); return; }
      if (a === 'zoom-fit') { fitToView(); return; }
      if (a === 'theme') {
        applyDessinTheme(dessinTheme === 'dark' ? 'light' : 'dark');
        try { localStorage.setItem(THEME_KEY, dessinTheme); } catch (err) { /* stockage indisponible */ }
        return;
      }
      if (a === 'edit' && sel) openEditModal(sel, () => {});
      else if (a === 'del') deleteSelected();
      else if (a === 'nouveau') {
        openConfirmModal(
          'Nouveau diagramme',
          'Voulez-vous enregistrer le diagramme actuel avant d’en créer un nouveau ?',
          () => saveDiagram(resetNewDiagram),
          { okLabel: 'Enregistrer', altLabel: 'Ne pas enregistrer', onAlt: resetNewDiagram }
        );
      }
      else if (a === 'new') {
        openConfirmModal('Effacer le dessin ?', 'Toutes les formes et flèches actuelles seront supprimées.', () => {
          nodes = fresh(); sel = selEdge = link = null; pointerPos = null;
          setStatus('Dessin réinitialisé.');
          render();
        });
      }
    };

    box.addEventListener('keydown', e => {
      if (!confirmBackdrop.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeConfirmModal(false); }
        else if (e.key === 'Enter') { e.preventDefault(); closeConfirmModal('ok'); }
        return;
      }
      if (!editBackdrop.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeEditModal(false); }
        return;
      }
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) {
        e.preventDefault();
        stepDraw(k === 'y' || e.shiftKey ? 1 : -1);
        return;
      }
      if (e.key === 'Escape' && link) {
        e.preventDefault();
        link = null; pointerPos = null;
        setStatus('Liaison annulée.');
        render();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && (sel || selEdge)) {
        e.preventDefault();
        deleteSelected();
      } else if ((e.key === 'Enter' || e.key === 'F2') && sel && ASK[sel.kind]) {
        e.preventDefault();
        openEditModal(sel, () => {});
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom(zoom * 1.2);
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom(zoom / 1.2);
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    });

    scroller.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom(zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
    }, { passive: false });

    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.onclose = () => box.remove();
    box.showModal();
    render();
  };
})();