
const CACHE_NAME = 'algofx-cache-v21';

const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './version.json',
  './aide.html',
  // Core files
  './files/styles.css',
  './files/core.js',
  './files/history.js',
  './files/guard.js',
  './files/interpreter.js',
  './files/theme.js',
  './files/ui.js',
  './files/Cascadia.woff2',
  './files/templates.js',
  './files/stepsyntax.js',
  './files/LineNumberAutosave.js',
  './files/indentation.js',
  './files/guided-mode.js',
  './files/organigramme.js',
  './files/dessin.js',
  './files/app-update.js',
  './files/autocomplete.js',
  './files/error-highlighting.js',
  './files/error-highlighting.css',
  './files/supabase-auth.js',   // ← NEW
  // Assets
  './files/fxlogo.png',
  './assets/og-image.png',
  // Icons
  './assets/icons/icon-72.png',
  './assets/icons/icon-96.png',
  './assets/icons/icon-128.png',
  './assets/icons/icon-144.png',
  './assets/icons/icon-152.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-384.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-512-maskable.png'
];

const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      // 'reload' bypasses the HTTP cache, so a new version gets new files
      await cache.addAll(FILES_TO_CACHE.map(u => new Request(u, { cache: 'reload' })));
      // A CDN failure must not block the installation
      await cache.add(SUPABASE_JS).catch(() => {});
      // Migration : les pages d'avant la v21 sont bloquées sur l'ancien script, on active tout de suite
      const old = (await caches.keys()).some(k => Number(k.match(/^algofx-cache-v(\d+)$/)?.[1]) <= 20);
      if (old) self.skipWaiting();
    })
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k.startsWith('algofx-cache-') && k !== CACHE_NAME)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function fetchAndStore(event, key) {
  const response = await fetch(event.request);
  // Never store errors (404, 500...)
  if (response.ok || response.type === 'opaque') {
    const copy = response.clone();
    event.waitUntil(caches.open(CACHE_NAME).then(c => c.put(key, copy)));
  }
  return response;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Supabase API: leave it to the browser
  if (/\.supabase\.(co|io)$/.test(url.hostname)) return;

  // External files: network first
  if (url.origin !== self.location.origin) {
    event.respondWith(
      fetchAndStore(event, request).catch(async () =>
        (await caches.match(request)) || Response.error())
    );
    return;
  }

  // version.json: network first, so updates can be detected
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(
      fetchAndStore(event, './version.json').catch(async () =>
        (await caches.match('./version.json')) || Response.error())
    );
    return;
  }

  // Local files: cache first
  event.respondWith(
    caches.match(request, { ignoreSearch: request.mode === 'navigate' }).then(cached =>
      cached || fetchAndStore(event, request).catch(async () =>
        // index.html is a fallback for pages only, not for scripts or images
        (request.mode === 'navigate' && await caches.match('./index.html')) || Response.error())
    )
  );
});
