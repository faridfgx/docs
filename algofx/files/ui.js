function toggleDropdown() {
    document.getElementById('dropdownMenu')?.classList.toggle('active');
}

function closeDropdown() {
    document.getElementById('dropdownMenu')?.classList.remove('active');
}

document.addEventListener('click', (event) => {
    const menu = document.querySelector('.hamburger-menu');
    if (menu && !menu.contains(event.target)) closeDropdown();
});

function toggleAutoComplete() {
    const checkbox = document.getElementById('autoCompleteToggle');
    if (checkbox) checkbox.checked = !checkbox.checked;
}

function populateTemplateModal() {
    const list = document.getElementById('templateList');
    if (!list || typeof templates === 'undefined') return;

    list.replaceChildren();
    templates.forEach((template, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'template-option';
        button.textContent = template.name;
        button.addEventListener('click', () => {
            const select = document.getElementById('templateSelect');
            if (select) {
                select.selectedIndex = index + 1;
                loadTemplate();
            }
            closeTemplateModal();
        });
        list.appendChild(button);
    });
}

function openTemplateModal() {
    populateTemplateModal();
    document.getElementById('templateModal')?.classList.add('active');
}

function closeTemplateModal() {
    document.getElementById('templateModal')?.classList.remove('active');
}

function downloadWindows() {
    confirmDownload();
}

function downloadAndroid() {
    const link = document.createElement('a');
    link.href = 'AlgoFX.apk';
    link.download = 'AlgoFX.apk';
    document.body.appendChild(link);
    link.click();
    link.remove();
}

let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
});

function installPWA() {
    const modal = document.getElementById('pwa-modal');
    if (!deferredInstallPrompt) {
        modal?.classList.remove('pwa-hidden');
        return;
    }

    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
    });
}

document.getElementById('pwa-install-btn')?.addEventListener('click', () => {
    const prompt = deferredInstallPrompt;
    document.getElementById('pwa-modal')?.classList.add('pwa-hidden');
    if (!prompt) return;
    prompt.prompt();
    prompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
    });
});

document.getElementById('pwa-dismiss-btn')?.addEventListener('click', () => {
    document.getElementById('pwa-modal')?.classList.add('pwa-hidden');
});

document.querySelector('#pwa-modal .pwa-backdrop')?.addEventListener('click', () => {
    document.getElementById('pwa-modal')?.classList.add('pwa-hidden');
});
