(function () {
    if (!('serviceWorker' in navigator)) return;

    let refreshing = false;
    const showUpdateNotice = () => {
        if (document.getElementById('appUpdateNotice')) return;
        const notice = document.createElement('div');
        notice.id = 'appUpdateNotice';
        notice.setAttribute('role', 'status');
        notice.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:10000;max-width:calc(100vw - 32px);padding:14px 16px;border-radius:10px;background:#172033;color:#fff;box-shadow:0 6px 24px #0004;font:14px system-ui,sans-serif;display:flex;align-items:center;gap:12px';
        const message = document.createElement('span');
        message.textContent = 'Une nouvelle version d’AlgoFX est disponible.';
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Mettre à jour';
        button.style.cssText = 'border:0;border-radius:6px;padding:8px 10px;background:#38bdf8;color:#082f49;font-weight:700;cursor:pointer';
        button.addEventListener('click', () => {
            const waitingWorker = navigator.serviceWorker.controller ?
                registration.waiting : null;
            if (waitingWorker) waitingWorker.postMessage({ type: 'SKIP_WAITING' });
            else window.location.reload();
        });
        notice.append(message, button);
        document.body.appendChild(notice);
    };

    let registration;
    navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }).then(result => {
        registration = result;
        if (registration.waiting && navigator.serviceWorker.controller) showUpdateNotice();
        registration.addEventListener('updatefound', () => {
            const worker = registration.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
                if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateNotice();
            });
        });
        const checkForUpdate = () => registration.update().catch(() => {});
        window.setInterval(checkForUpdate, 60 * 60 * 1000);
        window.addEventListener('focus', checkForUpdate);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') checkForUpdate();
        });
    }).catch(error => console.error('AlgoFX service worker registration failed:', error));

    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
    });
})();
