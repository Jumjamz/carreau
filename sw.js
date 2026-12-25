// Généré par scripts/build-pwa.mjs
const CACHE = 'carreau-82d6b1a66e';
const FILES = ["./","data.js","fredoka-latin-500-normal.woff2","fredoka-latin-600-normal.woff2","fredoka-latin-700-normal.woff2","fredoka-latin-ext-500-normal.woff2","fredoka-latin-ext-600-normal.woff2","fredoka-latin-ext-700-normal.woff2","i18n.js","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest","native.js","nunito-latin-600-normal.woff2","nunito-latin-700-normal.woff2","nunito-latin-800-normal.woff2","nunito-latin-ext-600-normal.woff2","nunito-latin-ext-700-normal.woff2","nunito-latin-ext-800-normal.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() =>
    e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
