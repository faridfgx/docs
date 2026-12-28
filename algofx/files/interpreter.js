/* AlgoFX : commentaires, instructions multiples et évaluation d'expressions (sans eval).
   Charger APRÈS stepsyntax.js et AVANT guard.js */
(function (g) {
  // Découpe une ligne hors des chaînes : retire le commentaire, sépare aux « ; »
  function scan(line) {
    const parts = [''];
    let quote = '';
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quote) { if (c === quote) quote = ''; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === '/' && line[i + 1] === '/') break;
      parts[parts.length - 1] += c;
      if (c === ';' && !quote) parts.push('');
    }
    return parts.filter(p => p.trim());
  }
  const stripComment = line => scan(line).join('');
  const split = line => scan(line).map(p => p.replace(/;\s*$/, '').trim()).filter(Boolean);
  g.AlgoText = { stripComment, split };
  if (typeof g.document === 'undefined') return;

  // « ; » et « < » dans une chaîne sont masqués pour que le moteur ne les interprète pas
  const hide = s => s.replace(/"[^"]*"|'[^']*'/g, m => m.replace(/;/g, '\u0001').replace(/</g, '\u0002'));
  const show = s => String(s).replace(/\u0001/g, ';').replace(/\u0002/g, '<');

  function normalize(code) {
    const lines = [], map = [];
    let body = false;
    code.split('\n').forEach((raw, i) => {
      const text = hide(stripComment(raw));
      const parts = body ? scan(text) : [text];
      (parts.length ? parts : ['']).forEach(p => { lines.push(p.trim()); map.push(i); });
      if (/^\s*debut\s*$/i.test(text)) body = true;
    });
    return { code: lines.join('\n'), map };
  }

  // ---------- Expressions ----------
  const TOKEN = /\s*(?:(\d+(?:\.\d+)?)|("[^"]*"|'[^']*')|([a-z_]\w*)|(<>|!=|==|<=|>=|[-+*\/%^()=<>]))/iy;
  g.evaluateExpression = function (source) {
    const expr = String(source).trim().replace(/;$/, '');
    const fail = () => { throw new Error(`Erreur d'évaluation: ${show(expr)}`); };
    const tokens = [];
    TOKEN.lastIndex = 0;
    while (TOKEN.lastIndex < expr.length) {
      const m = TOKEN.exec(expr) || fail();
      if (m[1]) tokens.push({ value: Number(m[1]) });
      else if (m[2]) tokens.push({ value: show(m[2].slice(1, -1)) });
      else tokens.push({ op: (m[3] || m[4]).toLowerCase(), name: m[3] && m[3].toLowerCase() });
    }
    let pos = 0;
    const take = (...ops) => tokens[pos] && ops.includes(tokens[pos].op) ? tokens[pos++].op : null;
    const expect = op => take(op) || fail();
    // Priorités, de la plus faible à la plus forte : ou, et, non, comparaison, + -, * / div mod, signe, puissance
    const or = () => { let a = and(); while (take('ou')) { const b = and(); a = a || b; } return a; };
    const and = () => { let a = not(); while (take('et')) { const b = not(); a = a && b; } return a; };
    const not = () => take('non') ? !not() : compare();
    const compare = () => {
      let a = sum(), op;
      while ((op = take('=', '==', '<>', '!=', '<', '>', '<=', '>='))) {
        const b = sum();
        a = op === '=' || op === '==' ? a === b : op === '<>' || op === '!=' ? a !== b
          : op === '<' ? a < b : op === '>' ? a > b : op === '<=' ? a <= b : a >= b;
      }
      return a;
    };
    const sum = () => { let a = term(), op; while ((op = take('+', '-'))) { const b = term(); a = op === '+' ? a + b : a - b; } return a; };
    const term = () => {
      let a = sign(), op;
      while ((op = take('*', '/', 'div', 'mod', '%'))) {
        const b = sign();
        a = op === '*' ? a * b : op === '/' ? a / b : op === 'div' ? Math.floor(a / b) : a % b;
      }
      return a;
    };
    const sign = () => take('-') ? -sign() : take('+') ? +sign() : power();
    const power = () => { const a = atom(); return take('^', 'puissance') ? a ** sign() : a; };
    const atom = () => {
      if (take('(')) { const v = or(); expect(')'); return v; }
      const t = tokens[pos++] || fail();
      if ('value' in t) return t.value;
      if (!t.name) fail();
      if (t.name === 'vrai') return true;
      if (t.name === 'faux') return false;
      if (t.name === 'racine') { expect('('); const v = or(); expect(')'); return Math.sqrt(v); }
      const own = o => Object.prototype.hasOwnProperty.call(o, t.name);
      if (own(constants)) return constants[t.name];
      if (own(variables)) return variables[t.name];
      throw new Error(`Variable '${t.name}' non déclarée`);
    };
    const result = or();
    if (pos < tokens.length) fail();
    return result;
  };

  // ---------- Branchement sur le moteur existant ----------
  const { runAlgorithm, checkSyntax, highlightCurrentLine, print } = g;
  let lineMap = null;
  g.runAlgorithm = (code, ...rest) => {
    const n = normalize(typeof code === 'string' ? code : document.getElementById('codeEditor').value);
    lineMap = n.map;
    return runAlgorithm(n.code, ...rest);
  };
  g.checkSyntax = code => {
    const n = normalize(code), r = checkSyntax(n.code);
    if (!r.isValid) {
      r.error.line = (n.map[r.error.line - 1] ?? r.error.line - 1) + 1;   // ligne de l'éditeur
      r.error.content = show(r.error.content);
    }
    return r;
  };
  g.highlightCurrentLine = i => highlightCurrentLine(lineMap ? lineMap[i] : i);
  g.print = (msg, type) => print(show(msg), type);
})(typeof window !== 'undefined' ? window : globalThis);
