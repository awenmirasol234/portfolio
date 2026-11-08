const preloadedImages = new Set();

/**
 * Preload an image to warm the browser's HTTP/memory cache.
 * Idempotent: Subsequent calls with the same URL are no-ops.
 * 
 * @param {string} src - The image path or URL to preload
 */
export function preloadImage(src) {
  if (!src || preloadedImages.has(src) || typeof window === 'undefined') {
    return;
  }
  preloadedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}
