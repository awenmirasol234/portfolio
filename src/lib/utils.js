/**
 * Lightweight, zero-dependency class name combiner.
 * Filters falsy values and joins class strings cleanly.
 *
 * @param {...(string|boolean|undefined|null)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
