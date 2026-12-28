/* AlgoFX : active la nouvelle version sans attendre la fermeture des onglets */
(function () {
  if (!('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker;
  const hadController = !!sw.controller;   // faux à la toute première visite
  let reloading = false, asked = false;

  sw.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    if (typeof saveToLocalStorage === 'function') saveToLocalStorage();
    location.reload();
  });

  function offer(worker) {
    if (!worker || asked || !sw.controller) return;
    asked = true;
    if (confirm('Une nouvelle version d’AlgoFX est disponible. Mettre à jour maintenant ?'))
      worker.postMessage({ type: 'SKIP_WAITING' });
  }

  function watch(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', () => { if (worker.state === 'installed') offer(worker); });
  }

  sw.ready.then(reg => {
    offer(reg.waiting);
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    const check = () => reg.update().catch(() => {});   // hors ligne : on ignore
    check();
    setInterval(check, 5 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  });
})();
