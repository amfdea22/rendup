const CACHE_NAME = 'rendup-v20261231';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/styles.css?v=20261231',
  '/app.js?v=20261231',
  '/landing.js?v=20261231',
  '/carteira.js?v=20261231',
  '/explorar.js?v=20261231',
  '/explorar-hub.js?v=20261231',
  '/fiis-menu.js?v=20261231',
  '/auth-menu.js?v=20261231',
  '/b3-catalog.js?v=20261231',
  '/static-api.js?v=20261231',
  '/assets/favicon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => null)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => null);
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
