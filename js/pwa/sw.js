const CACHE_NAME = 'esquinita-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/Style.css',
  '/js/config.js',
  '/js/app.js',
  '/js/pwa.js',
  '/js/db/local-db.js',
  '/js/modules/store.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});