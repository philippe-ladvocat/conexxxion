const CACHE_NAME = 'connexxxion-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './assets/tokens/sun.png',
  './assets/tokens/moon.png',
  './assets/tokens/star.png',
  './assets/tokens/lovers.png',
  './assets/tokens/fool.png',
  './assets/tokens/magician.png',
  './assets/tokens/wheel.png',
  './assets/tokens/hermit.png',
  './assets/tokens/justice.png',
  './assets/tokens/strength.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {
        // Ignore missing optional assets so install still succeeds
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
