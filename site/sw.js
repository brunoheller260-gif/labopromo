/* LaboPromo — service worker : application disponible hors ligne (coque + icônes).
   Stratégie : réseau d'abord pour la page, cache d'abord pour les ressources de la coque.
   La vidéo et les fichiers importés ne passent pas par le cache. */
const CACHE = 'labopromo-v30';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './apercu-accueil.webp'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          /* Seule la page d'accueil remplace la copie hors ligne de l'accueil (jamais une page d'erreur ni une autre page). */
          const accueil = [new URL('./', self.location.href).pathname, new URL('./index.html', self.location.href).pathname];
          if (res && res.ok && accueil.includes(url.pathname)) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  const core = new Set(CORE.map(p => new URL(p, self.location.href).pathname));
  if (!core.has(url.pathname)) return;

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
