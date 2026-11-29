const CACHE_NAME = 'portfolio-images-v3';
const IMAGE_URL_PATTERN = /\/(images|icons|logos)\/|favicon\.svg/;

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('portfolio-images-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !IMAGE_URL_PATTERN.test(url.pathname)) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(request);

      // Guard against corrupt cache entries (e.g. SPA index.html fallback cached as an image)
      if (cachedResponse) {
        const cachedType = cachedResponse.headers.get('content-type') || '';
        if (cachedType.includes('text/html')) {
          await cache.delete(request);
        } else {
          return cachedResponse;
        }
      }

      return fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const contentType = networkResponse.headers.get('content-type') || '';
          if (contentType.startsWith('image/') || contentType.includes('svg')) {
            cache.put(request, networkResponse.clone());
          }
        }
        return networkResponse;
      });
    })
  );
});
