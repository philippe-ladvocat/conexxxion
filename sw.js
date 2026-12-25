const CACHE_NAME = 'connexxxion-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/heart.png',
  './assets/icons/padlock.png',
  './assets/icons/flame.png',
  './assets/tokens/sun.webp',
  './assets/tokens/moon.webp',
  './assets/tokens/star.webp',
  './assets/tokens/lovers.webp',
  './assets/tokens/fool.webp',
  './assets/tokens/magician.webp',
  './assets/tokens/wheel.webp',
  './assets/tokens/hermit.webp',
  './assets/tokens/justice.webp',
  './assets/tokens/strength.webp'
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
