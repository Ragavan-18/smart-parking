self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('smart-parking-cache-v1').then((cache) => {
      return cache.addAll([
        '/assets/index.html',
        '/assets/manifest.json',
        '/assets/build/v1/favicon.svg'
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
