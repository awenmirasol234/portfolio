const preloadedImages = new Set();

export function preloadImage(src) {
  if (!src || preloadedImages.has(src) || typeof window === 'undefined') {
    return;
  }
  preloadedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}
