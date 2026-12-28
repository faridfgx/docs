/* AlgoFX : gardes avant et pendant l'exécution. Charger APRÈS stepsyntax.js */
(function (g) {
  // ---------- 1. Vérification du dessin avant exécution ----------
  const clean = s => g.AlgoText.stripComment(String(s || '')).replace(/"[^"]*"|'[^']*'/g, '0').replace(/←/g, '<-');
  const ports = n => ['si', 'tantque', 'pour'].includes(n.kind) ? ['oui', 'non']
    : ['fin', 'sortir'].includes(n.kind) ? [] : ['next'];
  const writes = n => {
    const t = clean(n.text);
    if (n.kind === 'lire') return t.split(',').map(v => v.trim().toLowerCase());
    if (n.kind !== 'pour' && n.kind !== 'action') return [];
    return g.AlgoText.split(t).map(s => s.match(n.kind === 'pour' ? /^(\w+)/ : /^(\w+)\s*(?:<-|=)/))
      .filter(Boolean).map(m => m[1].toLowerCase());
  };

  g.checkDiagram = function (nodes) {
    const by = new Map(nodes.map(n => [n.id, n])), errors = [], warnings = [];
    const add = (list, n, msg) => list.push({ id: n.id, msg: '• ' + (n.text || n.kind) + ' : ' + msg });
    const reach = (from, stop) => {
      const seen = new Set(), q = [from];
      while (q.length) {
        const n = by.get(q.pop());
        if (!n || n.id === stop || seen.has(n)) continue;
        seen.add(n);
        ports(n).forEach(p => q.push(n[p]));
      }
      return [...seen];
    };
    const start = nodes.find(n => n.kind === 'debut');
    if (!start) return { errors: [{ msg: '• Bloc Début manquant.' }], warnings };
    const used = reach(start.id), inLoop = new Set();
    if (!used.some(n => n.kind === 'fin')) add(errors, start, 'Fin n’est jamais atteint.');
    nodes.filter(n => !used.includes(n) && n.kind !== 'fin').forEach(n => add(warnings, n, 'bloc non relié (ignoré).'));

    used.forEach(n => {
      const t = clean(n.text).trim();
      ports(n).forEach(p => { if (!by.has(n[p])) add(errors, n, 'flèche manquante (' + p + ').'); });
      if (!['debut', 'fin', 'sortir'].includes(n.kind) && !n.text.trim()) add(errors, n, 'bloc vide.');
      if ((t.split('(').length !== t.split(')').length) || /["']/.test(t)) add(errors, n, 'parenthèses ou guillemets non fermés.');
      if (/=<|=>/.test(t)) add(errors, n, 'opérateur invalide (utilisez <= ou >=).');
      if (/(\/|\bmod\b|\bdiv\b)\s*0(?![.\d])/i.test(t)) add(errors, n, 'division par zéro.');
      if (n.kind === 'pour') {
        if (!/^\w+\s+de\s+.+\s+a\s+.+$/i.test(t)) add(errors, n, 'format attendu : i de 1 a 10.');
        if (/\bpas\s+-?0$/i.test(t)) add(errors, n, 'le pas ne doit pas être 0.');
      }
      if (n.kind !== 'tantque' && n.kind !== 'pour') return;
      const body = reach(n.oui, n.id);
      body.forEach(b => inLoop.add(b));
      const changed = new Set(body.flatMap(writes));
      const exit = body.some(b => b.kind === 'sortir');
      if (n.kind === 'pour') {
        if (changed.has(writes(n)[0])) add(warnings, n, 'le compteur est modifié dans la boucle.');
        return;
      }
      const vars = (t.match(/\b[a-z_]\w*\b(?!\s*\()/gi) || []).map(v => v.toLowerCase())
        .filter(v => !['et', 'ou', 'non', 'mod', 'div', 'vrai', 'faux'].includes(v));
      if (exit) return;
      if (!vars.length && !/^(faux|non\s+vrai)$/i.test(t)) add(errors, n, 'condition constante sans Sortir : boucle infinie.');
      else if (vars.length && !vars.some(v => changed.has(v)))
        add(warnings, n, 'aucune variable de la condition ne change : boucle infinie probable.');
    });
    used.filter(n => n.kind === 'sortir' && !inLoop.has(n)).forEach(n => add(errors, n, 'Sortir hors d’une boucle.'));
    return { errors, warnings };
  };

  // ---------- 2. Protection pendant l'exécution ----------
  if (typeof g.executeLines !== 'function') return;
  const ASK_EVERY = 10000, MAX_LINES = 2000, MAX_TEXT = 10000;
  let steps = 0, run = 0;
  const { runAlgorithm, executeLines, print, checkTypeAssignment } = g;

  g.runAlgorithm = (...args) => { steps = 0; run++; return runAlgorithm(...args); };

  g.executeLines = async (...args) => {
    const mine = run;
    if (!stepMode) {
      steps++;
      if (steps % 200 === 0) await new Promise(r => setTimeout(r)); // le navigateur reste réactif
      if (mine !== run || executionCancelled) throw new Error('EXECUTION_CANCELLED');
      if (steps % ASK_EVERY === 0 && !confirm(steps + ' étapes exécutées : boucle infinie possible.\nContinuer ?'))
        throw new Error('Exécution arrêtée (boucle infinie probable).');
    }
    return executeLines(...args);
  };

  g.print = (msg, type) => {
    if (!type && output.length >= MAX_LINES) throw new Error('Trop d’affichages (boucle infinie probable).');
    return print(String(msg).slice(0, MAX_TEXT), type);
  };

  g.checkTypeAssignment = (name, value) => {
    if (typeof value === 'number' && !Number.isFinite(value))
      throw new Error(`Calcul impossible pour '${name}' (division par zéro, racine négative ou nombre trop grand)`);
    if (typeof value === 'string' && value.length > MAX_TEXT) throw new Error(`Texte trop long dans '${name}'`);
    return checkTypeAssignment(name, value);
  };
})(typeof window !== 'undefined' ? window : globalThis);
