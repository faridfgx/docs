/* AlgoFX : Annuler / Refaire de l'éditeur. Charger APRÈS core.js */
(function (g) {
  const ed = () => document.getElementById('codeEditor');

  g.saveHistory = function () {
    const value = ed().value;
    if (value === history[historyIndex]) return;   // rien de nouveau : on garde le « Refaire »
    history = history.slice(0, historyIndex + 1);
    history.push(value);
    if (history.length > 100) history.shift();
    historyIndex = history.length - 1;
  };

  function move(delta) {
    saveHistory();                                 // capture la frappe pas encore enregistrée
    const next = historyIndex + delta;
    if (next < 0 || next >= history.length) return;
    const editor = ed(), before = editor.value, after = history[next];
    historyIndex = next;
    // place le curseur à la fin de la partie modifiée
    let start = 0, end = 0;
    const max = Math.min(before.length, after.length);
    while (start < max && before[start] === after[start]) start++;
    while (end < max - start && before[before.length - 1 - end] === after[after.length - 1 - end]) end++;
    editor.value = after;
    editor.focus();
    editor.setSelectionRange(after.length - end, after.length - end);
    editor.dispatchEvent(new Event('input', { bubbles: true })); // lignes, couleurs, erreurs, autosave
    if (typeof hideBox === 'function') hideBox();
  }
  g.undo = () => move(-1);
  g.redo = () => move(1);

  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || (e.target !== ed() && e.target !== document.body)) return;
    const key = e.key.toLowerCase();
    if (key !== 'z' && key !== 'y') return;
    e.preventDefault();
    if (key === 'y' || e.shiftKey) g.redo(); else g.undo();
  });
})(window);
