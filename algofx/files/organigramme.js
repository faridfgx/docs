/* AlgoFX : organigramme généré à partir du code de l'éditeur */
(function () {
  const G = 30, LH = 17;

  // ---------- Analyse ----------
  function statements(code) {
    const strings = [];
    let s = code.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, m => '§' + (strings.push(m) - 1) + '§')
      .replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\b(const|var|alors|faire|d[eé]but)\b/gi, '$1\n')
      .replace(/\b(sinon|finsi|finpour|fintantque|fin)\b/gi, '\n$1\n');
    return s.split(/[\n;]/).map(x => x.trim().replace(/§(\d+)§/g, (_, i) => strings[i])).filter(Boolean);
  }

  function parse(code) {
    const t = statements(code);
    let i = t.findIndex(x => /^d[eé]but$/i.test(x)) + 1;
    if (!i) throw new Error('Le mot « Debut » est introuvable.');

    const consts = [];
    let inConst = false;
    for (let k = 0; k < i - 1; k++) {
      if (/^const$/i.test(t[k])) { inConst = true; continue; }
      if (/^var$/i.test(t[k])) { inConst = false; continue; }
      if (inConst) {
        const m = t[k].match(/^([a-z_][a-z0-9_]*)\s*=\s*(.+)$/i);
        if (m) consts.push({ type: 'box', text: m[1] + ' = ' + m[2].trim() });
      }
    }

    function block(stop) {
      const list = [];
      while (i < t.length && !stop.test(t[i])) list.push(statement());
      if (i >= t.length) throw new Error('Une instruction de fin manque (finsi, finpour, fintantque ou Fin).');
      return list;
    }
    function statement() {
      const s = t[i++];
      let m;
      if ((m = s.match(/^si\b\s*(.*?)\s*\balors$/i))) return condition(m[1]);
      if ((m = s.match(/^tant\s*que\b\s*(.*?)\s*\bfaire$/i))) {
        const body = block(/^fin\s*tant\s*que$/i); i++;
        return { type: 'loop', text: m[1], body };
      }
      if ((m = s.match(/^pour\s+(\S+?)\s*(?:de\s+|<-|←)\s*(.+?)\s+(?:a|à)\s+(.+?)(?:\s+pas\s+(.+?))?\s+faire$/i))) {
        const [, v, from, to, step = '1'] = m;
        const body = block(/^fin\s*pour$/i); i++;
        body.push({ type: 'box', text: v + ' = ' + v + ' + ' + step });
        return { type: 'seq', list: [{ type: 'box', text: v + ' = ' + from },
          { type: 'loop', text: v + (step.startsWith('-') ? ' ≥ ' : ' ≤ ') + to, body }] };
      }
      if (/^(sinon|finsi|fin\s*pour|fin\s*tant\s*que|fin)$/i.test(s)) throw new Error('« ' + s + ' » est mal placé.');
      if (/^sortir$/i.test(s)) return { type: 'stop', text: 'Sortir de la boucle' };
      const io = /^(lire|[eé]crire)\b/i.test(s);
      return { type: io ? 'io' : 'box', text: s.replace(/<-|←/g, '=') };
    }
    function condition(test) {
      const yes = block(/^(sinon|finsi)$/i);
      let no = [];
      if (/^sinon$/i.test(t[i++])) {
        const chain = (t[i] || '').match(/^si\b\s*(.*?)\s*\balors$/i);
        // « sinon si ... » avec un seul finsi (sinon imbriqué : deux finsi)
        if (chain && !/\n\s*sinon[ \t]*\r?\n\s*si\b/i.test(code)) { i++; no = [condition(chain[1])]; }
        else { no = block(/^finsi$/i); i++; }
      }
      return { type: 'if', text: test, yes, no };
    }
    return [...consts, ...block(/^fin$/i)];
  }

  // ---------- Dessin ----------
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function wrap(s) {
    const out = [''];
    s.split(/\s+/).forEach(w => {
      const last = out.length - 1;
      if (out[last] && (out[last] + ' ' + w).length > 28) out.push(w);
      else out[last] += (out[last] ? ' ' : '') + w;
    });
    return out;
  }
  const path = (d, arrow, ink) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="1.5"${arrow ? ' marker-end="url(#fl)"' : ''}/>`;
  const label = (x, y, s, color) => `<text x="${x}" y="${y}" font-size="12" fill="${color}">${s}</text>`;

  function shape(kind, text, bw) {
    const lines = wrap(text);
    const longest = Math.max(...lines.map(l => l.length));
    let w = Math.max(110, longest * 8 + 36), h = lines.length * LH + 20;
    if (kind === 'hex') w += 24;
    if (kind === 'diamond') { w = w * 1.3; h = h * 1.6; }
    return { l: w / 2, r: w / 2, h, draw(x, y) {
      const a = x - w / 2, b = x + w / 2, m = y + h / 2;
      const fill = bw ? '#ffffff' : { term: '#dcfce7', stop: '#fee2e2', io: '#fef3c7', diamond: '#ede9fe', hex: '#ffedd5', box: '#e0f2fe' }[kind];
      const stroke = bw ? '#000000' : '#334155';
      const textFill = bw ? '#000000' : '#0f172a';
      const st = `fill="${fill}" stroke="${stroke}" stroke-width="1.5"`;
      const el = kind === 'diamond' ? `<polygon points="${x},${y} ${b},${m} ${x},${y + h} ${a},${m}" ${st}/>`
        : kind === 'hex' ? `<polygon points="${a + 18},${y} ${b - 18},${y} ${b},${m} ${b - 18},${y + h} ${a + 18},${y + h} ${a},${m}" ${st}/>`
        : kind === 'io' ? `<polygon points="${a + 12},${y} ${b},${y} ${b - 12},${y + h} ${a},${y + h}" ${st}/>`
        : `<rect x="${a}" y="${y}" width="${w}" height="${h}" rx="${kind === 'box' ? 3 : h / 2}" ${st}/>`;
      return el + lines.map((l, k) => `<text x="${x}" y="${m - (lines.length - 1) * LH / 2 + k * LH + 5}" text-anchor="middle" fill="${textFill}">${esc(l)}</text>`).join('');
    } };
  }

  function sequence(nodes, bw) {
    const ink = bw ? '#000000' : '#334155';
    const b = nodes.map(n => layout(n, bw));
    const l = Math.max(20, ...b.map(n => n.l)), r = Math.max(20, ...b.map(n => n.r));
    const h = b.reduce((s, n) => s + n.h, 0) + G * Math.max(0, b.length - 1);
    return { l, r, h, end: b.some(n => n.end), draw(x, y) {
      let out = '';
      b.forEach((n, k) => {
        out += n.draw(x, y); y += n.h;
        if (k < b.length - 1) { if (!n.end) out += path(`M${x} ${y}v${G}`, true, ink); y += G; }
      });
      return out;
    } };
  }

  function layout(n, bw) {
    const ink = bw ? '#000000' : '#334155';
    const labelColor = bw ? '#000000' : '#475569';
    if (n.type === 'seq') return sequence(n.list, bw);
    if (n.type === 'if') {
      const d = shape('diamond', n.text, bw), a = sequence(n.yes, bw), b = sequence(n.no, bw);
      const da = Math.max(a.r + 20, d.l + 20), db = Math.max(b.l + 20, d.r + 20);
      const h = d.h + G + Math.max(a.h, b.h) + G;
      return { l: da + a.l, r: db + b.r, h, end: a.end && b.end, draw(x, y) {
        const m = y + d.h / 2, top = y + d.h + G, bottom = y + h;
        let out = d.draw(x, y)
          + label(x - d.l - 28, m - 7, 'Oui', labelColor) + label(x + d.r + 6, m - 7, 'Non', labelColor);
        [[a, x - da, x - d.l], [b, x + db, x + d.r]].forEach(([c, cx, from]) => {
          out += path(`M${from} ${m}H${cx}V${top}`, true, ink) + c.draw(cx, top);
          if (!c.end) out += path(`M${cx} ${top + c.h}V${bottom - 12}H${x}V${bottom}`, false, ink);
        });
        return out;
      } };
    }
    if (n.type === 'loop') {
      const d = shape('hex', n.text, bw), body = sequence(n.body, bw);
      const left = Math.max(body.l, d.l) + 30, right = Math.max(body.r, d.r) + 30;
      const h = 16 + d.h + G + body.h + 2 * G;
      return { l: left, r: right, h, draw(x, y) {
        const dy = y + 16, m = dy + d.h / 2, top = dy + d.h + G, low = top + body.h;
        let out = path(`M${x} ${y}V${dy}`, true, ink) + d.draw(x, dy)
          + label(x + 8, dy + d.h + 18, 'Oui', labelColor) + label(x + d.r + 6, m - 7, 'Non', labelColor)
          + path(`M${x} ${dy + d.h}V${top}`, true, ink) + body.draw(x, top);
        if (!body.end) out += path(`M${x} ${low}v14H${x - left}V${y + 6}H${x}`, true, ink);
        return out + path(`M${x + d.r} ${m}H${x + right}V${y + h - 14}H${x}V${y + h}`, false, ink);
      } };
    }
    return Object.assign(shape(n.type, n.text, bw), { end: n.type === 'stop' });
  }

  function toSVG(code, bw = false) {
    const name = (code.match(/algorithme\s+([^\s;]+)/i) || [])[1] || 'algorithme';
    const ink = bw ? '#000000' : '#334155';
    const all = sequence([{ type: 'term', text: 'Début' }, ...parse(code), { type: 'term', text: 'Fin' }], bw);
    const w = Math.ceil(all.l + all.r + 40), h = Math.ceil(all.h + 40);
    return { name, w, h, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="monospace" font-size="13">`
      + `<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${ink}"/></marker></defs>`
      + `<rect width="100%" height="100%" fill="#fff"/>${all.draw(all.l + 20, 20)}</svg>` };
  }

  function toDessinNodes(code) {
    const ast = parse(code);
    let seqId = 1;
    const NODE_H = 50;            // hauteur d'un bloc dans Dessin
    const GAP = 20;               // espace vertical entre les blocs
    const STEP = NODE_H + GAP;
    const SI_EXTRA = 10;          // espace en plus après un « si »
    const LOOP_MARGIN = 20;       // marge horizontale des boucles
    const nodes = [];
    const snap = v => Math.round(v / 10) * 10;
    const cleanExpr = s => s.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/\s*\?$/, '').trim();
    const add = (kind, text, x, y) => {
      const n = { id: seqId++, kind, text, x: snap(x), y: snap(y) };
      nodes.push(n);
      return n;
    };

    // Mesure la largeur de chaque sous-arbre pour éviter tout chevauchement
    function measureList(list) {
      if (!list.length) return { l: 40, r: 40 };
      let l = 60, r = 60;
      for (const item of list) {
        const m = measureNode(item);
        l = Math.max(l, m.l);
        r = Math.max(r, m.r);
      }
      return { l, r };
    }
    function measureNode(n) {
      if (n.type === 'seq') return measureList(n.list);
      if (n.type === 'if') {
        const a = measureList(n.yes), b = measureList(n.no);
        const dHw = Math.max(60, Math.ceil(cleanExpr(n.text).length * 4) + 38);
        const gap = 30;
        const da = Math.max(a.r + gap, dHw + gap);
        const db = Math.max(b.l + gap, dHw + gap);
        return { l: da + a.l, r: db + b.r, da, db };
      }
      if (n.type === 'loop') {
        const body = measureList(n.body);
        return { l: body.l + LOOP_MARGIN, r: body.r + LOOP_MARGIN };
      }
      const textLen = (n.text || '').length;
      const hw = Math.max(60, Math.ceil(textLen * 4) + 38);
      return { l: hw, r: hw };
    }

    const rootM = measureList(ast);
    const rootX = snap(Math.max(420, rootM.l + 100));
    const debut = add('debut', '', rootX, 60);

    function buildList(list, x, y) {
      if (!list.length) return { first: null, tails: [], endY: y };
      let first = null, prevTails = [], curY = y;
      for (const item of list) {
        const res = buildNode(item, x, curY);
        if (!first) first = res.first;
        prevTails.forEach(([fn, fp]) => { fn[fp] = res.first.id; });
        prevTails = res.tails;
        curY = res.endY;
      }
      return { first, tails: prevTails, endY: curY };
    }

    function buildNode(n, x, y) {
      if (n.type === 'seq') return buildList(n.list, x, y);
      if (n.type === 'if') {
        const m = measureNode(n);
        const d = add('si', cleanExpr(n.text), x, y);
        const yes = buildList(n.yes, x - m.da, y + STEP);
        const no = buildList(n.no, x + m.db, y + STEP);
        const tails = [];
        if (yes.first) { d.oui = yes.first.id; tails.push(...yes.tails); }
        else tails.push([d, 'oui']);
        if (no.first) { d.non = no.first.id; tails.push(...no.tails); }
        else tails.push([d, 'non']);
        return { first: d, tails, endY: Math.max(yes.endY, no.endY) + SI_EXTRA };
      }
      if (n.type === 'loop') {
        const l = add('tantque', cleanExpr(n.text), x, y);
        const body = buildList(n.body, x, y + STEP);
        if (body.first) {
          l.oui = body.first.id;
          body.tails.forEach(([fn, fp]) => { fn[fp] = l.id; });
        } else {
          l.oui = l.id;
        }
        return { first: l, tails: [[l, 'non']], endY: body.endY + SI_EXTRA };
      }
      if (n.type === 'stop') {
        const s = add('sortir', '', x, y);
        return { first: s, tails: [], endY: y + STEP };
      }
      if (n.type === 'io') {
        const lm = n.text.match(/^lire\s*\(([\s\S]*)\)$/i);
        const em = n.text.match(/^[eé]crire\s*\(([\s\S]*)\)$/i);
        const node = lm ? add('lire', lm[1].trim(), x, y)
          : em ? add('ecrire', em[1].trim(), x, y)
          : add('action', n.text, x, y);
        return { first: node, tails: [[node, 'next']], endY: y + STEP };
      }
      const box = add('action', cleanExpr(n.text), x, y);
      return { first: box, tails: [[box, 'next']], endY: y + STEP };
    }

    const built = buildList(ast, rootX, debut.y + STEP);
    const fin = add('fin', '', rootX, built.endY);
    if (built.first) {
      debut.next = built.first.id;
      built.tails.forEach(([fn, fp]) => { fn[fp] = fin.id; });
    } else {
      debut.next = fin.id;
    }
    return nodes;
  }

  // ---------- Fenêtre ----------
  if (typeof document === 'undefined') { module.exports = toSVG; return; }

  function download(url, file) {
    const a = document.createElement('a');
    a.href = url; a.download = file; a.click();
  }

  window.openFlowchart = function () {
    const code = document.getElementById('codeEditor').value;
    if (!code.trim()) {
      if (typeof showSyntaxError === 'function') {
        showSyntaxError({
          isValid: false,
          error: {
            type: 'EMPTY_EDITOR',
            line: 0,
            content: '',
            title: "L'éditeur est vide",
            description: "Veuillez écrire un algorithme avant de générer l'organigramme.",
            example: 'Algorithme MonAlgorithme;\nVar\n    x: entier;\nDebut\n    ecrire("Hello");\nFin'
          }
        });
      } else {
        alert("Organigramme impossible : l'éditeur est vide.");
      }
      return;
    }
    if (typeof checkSyntax === 'function') {
      const result = checkSyntax(code);
      if (!result.isValid) {
        if (typeof showSyntaxError === 'function') showSyntaxError(result);
        else alert('Organigramme impossible : syntaxe invalide.');
        return;
      }
    }
    let d;
    try { d = toSVG(code); }
    catch (e) { alert('Organigramme impossible : ' + e.message); return; }
    const box = document.createElement('dialog');
    box.className = 'flowchart-dialog';
    box.setAttribute('aria-label', 'Organigramme');
    box.innerHTML = `<div class="flowchart-header">
        <div class="flowchart-title-group">
          <span class="flowchart-title-icon" aria-hidden="true">🔀</span>
          <h3 class="flowchart-title">Organigramme</h3>
          <span class="flowchart-algo-name">${esc(d.name)}</span>
        </div>
        <button type="button" class="flowchart-close-btn" data-action="close" aria-label="Fermer" title="Fermer (Échap)">✕</button>
      </div>
      <div class="flowchart-toolbar">
        <div class="flowchart-zoom-group" role="group" aria-label="Contrôles de zoom">
          <button type="button" class="flowchart-tool-btn" data-action="zoom-out" title="Zoom arrière (-)">−</button>
          <button type="button" class="flowchart-zoom-level" data-action="zoom-reset" title="Réinitialiser à 100% (0)">100%</button>
          <button type="button" class="flowchart-tool-btn" data-action="zoom-in" title="Zoom avant (+)">+</button>
          <button type="button" class="flowchart-tool-btn flowchart-fit-btn" data-action="zoom-fit" title="Ajuster à la fenêtre">Ajuster</button>
        </div>
        <div class="flowchart-export-group">
          <button type="button" class="flowchart-tool-btn" data-action="toggle-bw" aria-pressed="false" title="Afficher et exporter en noir et blanc">Noir &amp; blanc</button>
          <button type="button" class="flowchart-tool-btn" data-action="edit-dessin" title="Ouvrir et modifier dans l'éditeur Dessin"> Modifier dans Dessin</button>
          <button type="button" class="flowchart-tool-btn flowchart-export-btn" data-action="png" title="Exporter en image PNG">⬇ PNG</button>
          <button type="button" class="flowchart-tool-btn flowchart-export-btn flowchart-primary-btn" data-action="svg" title="Exporter en fichier vectoriel SVG">⬇ SVG</button>
        </div>
      </div>
      <div class="flowchart-viewport">
        <div class="flowchart-sheet">${d.svg}</div>
      </div>`;
    document.body.appendChild(box);
    const viewport = box.querySelector('.flowchart-viewport');
    const sheet = box.querySelector('.flowchart-sheet');
    const bwBtn = box.querySelector('[data-action="toggle-bw"]');
    let svg = sheet.querySelector('svg');
    const zoomLabel = box.querySelector('[data-action="zoom-reset"]');
    let z = 1, bw = false;
    const setZoom = next => {
      z = Math.min(3, Math.max(0.25, next));
      svg.setAttribute('width', Math.round(d.w * z));
      svg.setAttribute('height', Math.round(d.h * z));
      zoomLabel.textContent = Math.round(z * 100) + '%';
    };
    const fitToView = () => {
      const availW = Math.max(200, viewport.clientWidth - 48);
      const availH = Math.max(200, viewport.clientHeight - 48);
      setZoom(Math.min(1, availW / d.w, availH / d.h));
    };
    const svgSrc = () => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.svg);
    bwBtn.onclick = () => {
      bw = !bw;
      d = toSVG(code, bw);
      sheet.innerHTML = d.svg;
      svg = sheet.querySelector('svg');
      setZoom(z);
      bwBtn.setAttribute('aria-pressed', String(bw));
      bwBtn.title = bw ? 'Revenir en couleur' : 'Afficher et exporter en noir et blanc';
    };
    box.querySelector('[data-action="zoom-in"]').onclick = () => setZoom(z * 1.2);
    box.querySelector('[data-action="zoom-out"]').onclick = () => setZoom(z / 1.2);
    zoomLabel.onclick = () => setZoom(1);
    box.querySelector('[data-action="zoom-fit"]').onclick = fitToView;
    box.querySelector('[data-action="edit-dessin"]').onclick = () => {
      if (typeof window.openDrawing !== 'function') return;
      const nodes = toDessinNodes(code);
      box.close();
      window.openDrawing(nodes, d.name);
    };
    box.querySelector('[data-action="svg"]').onclick = () => download(svgSrc(), d.name + '.svg');
    box.querySelector('[data-action="png"]').onclick = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'), k = Math.min(2, 8000 / Math.max(d.w, d.h));
        c.width = d.w * k; c.height = d.h * k;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        download(c.toDataURL('image/png'), d.name + '.png');
      };
      img.src = svgSrc();
    };
    box.querySelector('[data-action="close"]').onclick = () => box.close();
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    viewport.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom(z * (e.deltaY < 0 ? 1.12 : 1 / 1.12));
    }, { passive: false });
    box.addEventListener('keydown', e => {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); setZoom(z * 1.2); }
      else if (e.key === '-') { e.preventDefault(); setZoom(z / 1.2); }
      else if (e.key === '0') { e.preventDefault(); setZoom(1); }
    });
    box.onclose = () => box.remove();
    box.showModal();
  };
})();