const CACHE = 'study-hub-v23';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=23',
  './grammar-data.js?v=18',
  './block-grammar.js?v=20',
  './core-concepts.js?v=18',
  './core-modules.js?v=18',
  './import-parser.js?v=23',
  './app.js?v=23',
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
