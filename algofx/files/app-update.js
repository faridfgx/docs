(function () {
    const VERSION_URL = './version.json';
    const VERSION_KEY = 'algofx-app-version';
    const checkVersion = async () => {
        try {
            const response = await fetch(`${VERSION_URL}?t=${Date.now()}`, { cache: 'no-store' });
            if (!response.ok) return;
            const data = await response.json();
            const latest = Number(data.version);
            if (!Number.isFinite(latest)) return;
            const current = Number(localStorage.getItem(VERSION_KEY) || 0);
            if (latest > current) {
                localStorage.setItem(VERSION_KEY, String(latest));
                window.location.reload();
            } else if (!current) {
                localStorage.setItem(VERSION_KEY, String(latest));
            }
        } catch (error) {
            console.warn('AlgoFX version check failed:', error);
        }
    };

    checkVersion();
    window.setInterval(checkVersion, 5 * 60 * 1000);
    window.addEventListener('focus', checkVersion);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkVersion();
    });

})();
