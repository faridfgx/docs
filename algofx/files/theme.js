(function () {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    root.setAttribute('data-theme', savedTheme === 'light' ? 'light' : 'dark');

    function applyTheme(theme) {
        const nextTheme = theme === 'light' ? 'light' : 'dark';
        root.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);

        const highlightToggle = document.getElementById('syntaxHighlightToggle');
        const editor = document.getElementById('codeEditor');
        if (editor && highlightToggle && !highlightToggle.checked) {
            editor.style.color = nextTheme === 'light' ? '#1e1e1e' : '#d4d4d4';
        }

        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            const icon = button.querySelector('span');
            if (icon) icon.textContent = nextTheme === 'light' ? '🌙' : '☀️';
            button.setAttribute('aria-label', nextTheme === 'light' ? 'Passer au thème sombre' : 'Passer au thème clair');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(root.getAttribute('data-theme'));
        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            button.addEventListener('click', () => {
                applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
            });
        });
    });
})();
