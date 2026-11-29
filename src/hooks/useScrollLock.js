import { useEffect } from 'react';

/**
 * Global reference counter for body scroll locks.
 * Prevents race conditions when multiple overlays, modals, or curtains mount/unmount concurrently.
 */
let lockCount = 0;
let originalOverflow = '';

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked || typeof document === 'undefined') return;

    if (lockCount === 0) {
      originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    lockCount++;

    return () => {
      lockCount--;
      if (lockCount <= 0) {
        lockCount = 0;
        document.body.style.overflow = originalOverflow;
      }
    };
  }, [isLocked]);
}
