const CACHE = 'study-hub-v15';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=15',
  './grammar-data.js?v=15',
  './core-concepts.js?v=15',
  './app.js?v=15',
  './manifest.webmanifest',
  './icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.pathname.includes('/api/') || u.hostname === 'api.github.com') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (!res || !res.ok) throw new Error('HTTP ' + (res && res.status));
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))),
  );
});
