(function () {
    let savedSelection = null;
    let activeKind = null;
    const editor = () => document.getElementById('codeEditor');
    const modal = () => document.getElementById('instructionModal');
    const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

    window.toggleGuidedMode = function () {
        const enabled = document.getElementById('guidedModeToggle').checked;
        const palette = document.getElementById('guidedPalette');
        palette.hidden = !enabled;
        document.getElementById('guidedModeToggle').setAttribute('aria-expanded', String(enabled));
        const mobileToggle = document.getElementById('guidedModeMobileToggle');
        mobileToggle.setAttribute('aria-pressed', String(enabled));
        mobileToggle.textContent = enabled ? 'Mode guidé : activé' : 'Mode guidé';
    };

    window.toggleGuidedModeFromMenu = function () {
        const toggle = document.getElementById('guidedModeToggle');
        toggle.checked = !toggle.checked;
        window.toggleGuidedMode();
    };

    const definitions = {
        variable: { title: 'Déclarer une variable', fields: [['name', 'Nom de la variable', '', 'text'], ['type', 'Type', '', 'select']] },
        constant: { title: 'Déclarer une constante', fields: [['name', 'Nom de la constante', '', 'text'], ['value', 'Valeur', '', 'text']] },
        lire: { title: 'Lire une valeur', fields: [['values', 'Variable(s) déclarée(s)', '', 'variables']] },
        ecrire: { title: 'Afficher un résultat', fields: [['values', 'Expression(s), séparées par des virgules', '', 'text']] },
        si: { title: 'Ajouter une condition Si', fields: [['condition', 'Condition', '', 'text'], ['sinon', 'Ajouter un bloc sinon', '', 'checkbox']] },
        pour: { title: 'Ajouter une boucle Pour', fields: [['variable', 'Variable de boucle', '', 'variables'], ['start', 'Valeur de début', '1', 'variable-expression'], ['end', 'Valeur de fin', '10', 'variable-expression'], ['step', 'Pas (facultatif)', '2', 'text']] },
        tantque: { title: 'Ajouter une boucle Tant que', fields: [['condition', 'Condition', '', 'text']] }
        ,affectation: { title: 'Ajouter une affectation', fields: [['variable', 'Variable déclarée', '', 'variables'], ['expression', 'Valeur à affecter', '', 'variable-expression']] }
    };

    window.openInstructionDialog = function (kind) {
        const definition = definitions[kind];
        if (!definition) return;
        activeKind = kind;
        const e = editor();
        savedSelection = { start: e.selectionStart, end: e.selectionEnd };
        document.getElementById('instructionTitle').textContent = definition.title;
        document.getElementById('instructionFields').innerHTML = definition.fields.map(([name, label, placeholder, type]) => {
            const id = `guided-${name}`;
            if (type === 'checkbox') return `<label class="guided-check-field" for="${id}"><input id="${id}" name="${name}" type="checkbox"><span>${escapeHtml(label)}</span></label>`;
            if (type === 'select') return `<label class="guided-field" for="${id}"><span>${escapeHtml(label)}</span><select id="${id}" name="${name}"><option>entier</option><option>reel</option><option>chaine</option><option>booleen</option></select></label>`;
            if (type === 'variables') {
                const variables = getDeclaredVariables();
                const multiple = name === 'values';
                const selectionHint = multiple ? 'Sélectionnez une ou plusieurs variables avec Ctrl ou Cmd.' : 'Sélectionnez une variable.';
                return `<label class="guided-field" for="${id}"><span>${escapeHtml(label)}</span><select id="${id}" name="${name}" ${multiple ? `multiple size="${Math.min(Math.max(variables.length, 2), 6)}"` : ''} ${variables.length ? 'required' : 'disabled'}>${variables.length ? variables.map(variable => `<option value="${escapeHtml(variable)}">${escapeHtml(variable)}</option>`).join('') : '<option>Aucune variable déclarée</option>'}</select><small>${selectionHint}</small></label>`;
            }
            if (type === 'variable-expression') {
                const variables = getDeclaredVariables();
                const listId = `${id}-variables`;
                const placeholderAttr = placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : '';
                const hint = variables.length
                    ? `Choisissez une variable déclarée ou saisissez une expression${placeholder ? ` (ex. ${escapeHtml(placeholder)})` : ''}.`
                    : `Aucune variable déclarée : saisissez une expression${placeholder ? ` (ex. ${escapeHtml(placeholder)})` : ''}.`;
                return `<label class="guided-field" for="${id}"><span>${escapeHtml(label)}</span><input id="${id}" name="${name}" type="text" list="${listId}"${placeholderAttr} autocomplete="off" required><datalist id="${listId}">${variables.map(variable => `<option value="${escapeHtml(variable)}"></option>`).join('')}</datalist><small>${hint}</small></label>`;
            }
            const placeholderAttr = placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : '';
            const stepHint = name === 'step' ? '<small id="guided-step-hint">Facultatif : saisissez un pas (ex. 2).</small>' : '';
            return `<label class="guided-field" for="${id}"><span>${escapeHtml(label)}</span><input id="${id}" name="${name}" type="text"${placeholderAttr} autocomplete="off" ${name === 'step' ? '' : 'required'}>${stepHint}</label>`;
        }).join('');
        const stepInput = document.getElementById('guided-step');
        const stepHintEl = document.getElementById('guided-step-hint');
        if (stepInput && stepHintEl) {
            stepInput.addEventListener('input', () => {
                const isOne = stepInput.value.trim() === '1';
                stepHintEl.textContent = isOne
                    ? 'Le pas 1 n’est pas nécessaire : la boucle Pour fonctionne déjà avec un pas de 1 sans l’ajouter.'
                    : 'Facultatif : saisissez un pas (ex. 2).';
                stepHintEl.style.color = isOne ? 'var(--accent-primary)' : '';
            });
        }
        modal().classList.add('active');
        modal().setAttribute('aria-hidden', 'false');
        document.getElementById('instructionFields').querySelector('input, select')?.focus();
    };

    window.closeInstructionDialog = function () {
        modal().classList.remove('active');
        modal().setAttribute('aria-hidden', 'true');
    };

    function insertDeclaration(declaration, kind) {
        const e = editor();
        const code = e.value;
        const marker = kind === 'constant' ? /\bConst\b/i : /\bVar\b/i;
        const section = marker.exec(code);
        if (section) {
            const next = kind === 'constant'
                ? /\bDebut\b/i.exec(code.slice(section.index + section[0].length))
                : /\b(Const|Debut)\b/i.exec(code.slice(section.index + section[0].length));
            if (next) {
                const at = section.index + section[0].length + next.index;
                const before = code.slice(0, at).replace(/\s*$/, '\n    ');
                e.value = before + declaration + '\n' + code.slice(at);
                const cursor = before.length + declaration.length + 1;
                e.setSelectionRange(cursor, cursor);
                e.dispatchEvent(new Event('input', { bubbles: true }));
                e.focus();
                return;
            }
        }
        if (kind === 'constant') {
            const debut = /\bDebut\b/i.exec(code);
            if (debut) {
                const at = debut.index;
                const before = code.slice(0, at).replace(/\s*$/, '\n');
                const block = `Const\n    ${declaration}\n`;
                e.value = before + block + code.slice(at);
                const cursor = before.length + block.length;
                e.setSelectionRange(cursor, cursor);
                e.dispatchEvent(new Event('input', { bubbles: true }));
                e.focus();
                return;
            }
        }
        insertGuidedText(declaration);
    }

    function insertInSection(text, section) {
        const e = editor();
        const code = e.value;
        const declaration = section === 'declaration';
        const startMarker = declaration ? /\b(?:Var|Const)\b/i : /\bDebut\b/i;
        const endMarker = declaration ? /\bDebut\b/i : /\bFin\b/i;
        const startMatch = startMarker.exec(code);
        if (!startMatch) {
            window.alert(declaration ? 'Position incorrecte : ajoutez Var ou Const avant Debut.' : 'Position incorrecte : ajoutez Debut avant les instructions.');
            return false;
        }
        const sectionStart = startMatch.index + startMatch[0].length;
        const endMatch = endMarker.exec(code.slice(sectionStart));
        if (!endMatch) {
            window.alert(declaration ? 'Position incorrecte : la section des déclarations doit précéder Debut.' : 'Position incorrecte : ajoutez Fin après Debut.');
            return false;
        }
        const sectionEnd = sectionStart + endMatch.index;
        const requested = savedSelection ? savedSelection.start : e.selectionStart;
        const requestedEnd = savedSelection ? savedSelection.end : e.selectionEnd;
        let at = requested;
        if (at < sectionStart || at > sectionEnd) at = sectionEnd;
        if (requestedEnd !== requested && (requestedEnd < sectionStart || requestedEnd > sectionEnd)) at = sectionEnd;
        const prefix = at > 0 && code[at - 1] !== '\n' ? '\n' : '';
        const suffix = at < code.length && code[at] !== '\n' ? '\n' : '';
        const insertion = `${prefix}${text}${suffix}`;
        e.value = code.slice(0, at) + insertion + code.slice(at);
        const cursor = at + insertion.length;
        e.setSelectionRange(cursor, cursor);
        savedSelection = null;
        e.dispatchEvent(new Event('input', { bubbles: true }));
        e.focus();
        return true;
    }

    function validateVariableName(name) {
        const normalized = name.toLocaleLowerCase();
        const keywords = new Set([
            'var', 'const', 'debut', 'fin', 'si', 'alors', 'sinon', 'finsi', 'pour', 'de', 'a', 'pas', 'faire', 'finpour',
            'tantque', 'fintantque', 'repeter', 'jusqua', 'lire', 'ecrire', 'entier', 'reel', 'chaine', 'booleen',
            'vrai', 'faux', 'et', 'ou', 'non', 'mod', 'div'
        ]);
        if (!/^[a-z_][a-z0-9_]*$/i.test(name)) return 'Utilisez uniquement des lettres, chiffres et _ ; le nom ne peut pas commencer par un chiffre.';
        if (keywords.has(normalized)) return 'Ce nom est réservé par la syntaxe de l’algorithme.';
        if (getDeclaredVariables().some(variable => variable.toLocaleLowerCase() === normalized)) return 'Une variable porte déjà ce nom.';
        return '';
    }

    document.getElementById('instructionForm').addEventListener('submit', event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const value = key => String(form.get(key) || '').trim();
        const values = key => form.getAll(key).map(item => String(item).trim()).filter(Boolean);
        if (activeKind === 'variable') {
            const error = validateVariableName(value('name'));
            if (error) {
                const nameInput = document.getElementById('guided-name');
                nameInput.setCustomValidity(error);
                nameInput.reportValidity();
                nameInput.addEventListener('input', () => nameInput.setCustomValidity(''), { once: true });
                return;
            }
        }
        if ((activeKind === 'pour' || activeKind === 'affectation') && !value('variable')) {
            window.alert('Veuillez d’abord déclarer une variable dans la section Var.');
            return;
        }
        let code = '';
        switch (activeKind) {
            case 'variable': insertDeclaration(`${value('name')}: ${value('type')};`, 'variable'); break;
            case 'constant': insertDeclaration(`${value('name')} = ${value('value')};`, 'constant'); break;
            case 'lire': code = `lire(${values('values').join(', ')});`; break;
            case 'ecrire': code = `ecrire(${value('values')});`; break;
            case 'si': code = `si ${value('condition')} alors\n    ${form.get('sinon') ? '\nsinon\n    ' : ''}\nfinsi`; break;
            case 'pour': {
                const step = value('step');
                const stepClause = step && step !== '1' ? ` pas ${step}` : '';
                code = `pour ${value('variable')} de ${value('start')} a ${value('end')}${stepClause} faire\n    \nfinpour`;
                break;
            }
            case 'tantque': code = `tantque ${value('condition')} faire\n    \nfintantque`; break;
            case 'affectation': code = `${values('variable')[0] || ''} <- ${value('expression')};`; break;
        }
        if (code) insertInSection(code, 'body');
        savedSelection = null;
        closeInstructionDialog();
    });

    window.insertGuidedText = function (text) {
        const e = editor();
        const start = savedSelection ? savedSelection.start : e.selectionStart;
        const end = savedSelection ? savedSelection.end : e.selectionEnd;
        const value = e.value;
        if (text === '') {
            const chunk = '\n\n';
            e.value = value.slice(0, start) + chunk + value.slice(end);
            e.setSelectionRange(start + 1, start + 1);
            savedSelection = null;
            e.dispatchEvent(new Event('input', { bubbles: true }));
            e.focus();
            return;
        }
        const lineStart = value.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
        const indent = (value.slice(lineStart, start).match(/^\s*/) || [''])[0];
        const insertion = text ? text.split('\n').map((line, i) => i ? indent + line : line).join('\n') : '';
        const leading = start > 0 && value[start - 1] !== '\n' ? '\n' : '';
        const trailing = end < value.length && value[end] !== '\n' ? '\n' : '';
        const chunk = leading + insertion + trailing;
        e.value = value.slice(0, start) + chunk + value.slice(end);
        const cursor = start + chunk.length;
        e.setSelectionRange(cursor, cursor);
        savedSelection = null;
        e.dispatchEvent(new Event('input', { bubbles: true }));
        e.focus();
    };

    function getDeclaredVariables() {
        const code = editor().value;
        const varSection = /\bVar\b/i.exec(code);
        if (!varSection) return [];
        const bodyStart = varSection.index + varSection[0].length;
        const bodyEnd = /\b(?:Const|Debut)\b/i.exec(code.slice(bodyStart));
        const body = code.slice(bodyStart, bodyEnd ? bodyStart + bodyEnd.index : code.length);
        const names = [];
        body.split(';').forEach(declaration => {
            const match = declaration.match(/([a-z_][a-z0-9_]*(?:\s*,\s*[a-z_][a-z0-9_]*)*)\s*:\s*(?:entier|reel|chaine|booleen)\b/i);
            if (match) match[1].split(',').forEach(name => names.push(name.trim()));
        });
        return [...new Set(names)];
    }

    modal().addEventListener('click', event => { if (event.target === modal()) closeInstructionDialog(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal().classList.contains('active')) closeInstructionDialog(); });
})();
