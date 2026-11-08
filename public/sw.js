const CACHE_NAME = 'portfolio-images-v1';
const IMAGE_URL_PATTERN = /\/(images|icons|logos)\/|favicon\.svg/;

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key.startsWith('portfolio-images-') && key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests matching our image/asset pattern
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (IMAGE_URL_PATTERN.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(request);

        const networkFetchPromise = fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              cache.put(request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch((err) => {
            // If network fails (e.g. offline), fallback to cached copy
            return cachedResponse;
          });

        // Stale-while-revalidate: respond with cached copy immediately if available,
        // otherwise wait for network fetch
        return cachedResponse || networkFetchPromise;
      })
    );
  }
});
