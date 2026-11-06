/**
 * Utility functions
 */

/**
 * Merges class names, filtering out falsy values.
 * Standard helper aligned with components.json
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

