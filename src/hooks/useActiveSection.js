import { useState, useEffect, useCallback, useRef, startTransition } from 'react';

// Stable empty array reference for default parameter
const DEFAULT_SECTION_IDS = [];

// WeakMap cache for section top padding to eliminate style recalculation thrashing during scroll
const paddingTopCache = new WeakMap();

/**
 * Returns the viewport Y coordinate of a section's visible heading content,
 * accounting for any top padding (such as top border spacing on #education and #contact).
 * Uses a WeakMap cache to eliminate repetitive window.getComputedStyle calls during scroll.
 *
 * @param {HTMLElement} el
 * @param {boolean} [forceRefresh=false]
 * @returns {number}
 */
export function getSectionHeadingTop(el, forceRefresh = false) {
  const rect = el.getBoundingClientRect();
  let paddingTop = forceRefresh ? undefined : paddingTopCache.get(el);
  if (paddingTop === undefined) {
    paddingTop = parseFloat(window.getComputedStyle(el).paddingTop) || 0;
    paddingTopCache.set(el, paddingTop);
  }
  return rect.top + paddingTop;
}

/**
 * Tracks which section is currently active based on viewport scroll position
 * and keeps the navigation header synchronized with visible section titles.
 *
 * @param {string[]} sectionIds - Array of section element IDs in DOM order.
 * @param {number} topOffset - Minimum offset in pixels below the navigation dock.
 * @returns {{ activeSection: string, setProgrammaticTarget: (id: string, targetScrollY?: number) => void }}
 */
export function useActiveSection(sectionIds = DEFAULT_SECTION_IDS, topOffset = 16) {
  const [activeSection, setActiveSection] = useState('');
  const lockRef = useRef(null);
  const lockTimerRef = useRef(null);

  const setProgrammaticTarget = useCallback((id, targetScrollY = null) => {
    lockRef.current = {
      id,
      targetScrollY,
      inFlight: true,
    };
    setActiveSection((prev) => (prev === id ? prev : id));

    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      if (lockRef.current) {
        lockRef.current.inFlight = false;
      }
    }, 850);
  }, []);

  useEffect(() => {
    if (!sectionIds.length || typeof window === 'undefined') return;

    const lastSectionId = sectionIds[sectionIds.length - 1];
    let rafId = null;
    let navDock = null;
    let sectionElements = null;
    let cachedMaxScroll = 0;
    let cachedNavBottom = 72;
    let cachedHeadingDocTops = [];

    const queryElements = (forceRefresh = false) => {
      navDock = document.querySelector('[data-navigation-dock]');
      sectionElements = sectionIds.map((id) => document.getElementById(id));
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      cachedNavBottom = navDock ? navDock.getBoundingClientRect().bottom : 72;
      const scrollY = window.scrollY;
      cachedHeadingDocTops = sectionElements.map((el) =>
        el ? getSectionHeadingTop(el, forceRefresh) + scrollY : Infinity
      );
    };

    queryElements();

    const clearLockOnManualInput = () => {
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      lockRef.current = null;
    };

    const evaluateActiveSection = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const lock = lockRef.current;

      if (lock) {
        if (lock.targetScrollY !== null && Math.abs(scrollY - lock.targetScrollY) <= 4) {
          lock.inFlight = false;
          startTransition(() => {
            setActiveSection((prev) => (prev === lock.id ? prev : lock.id));
          });
          return;
        }
        if (lock.inFlight) {
          return;
        }
        // User scrolled away from the programmatic landing position
        lockRef.current = null;
      }

      // Activate trailing section (e.g. Contact / Footer) when scrolled to bottom of page
      if (cachedMaxScroll > 0 && scrollY >= cachedMaxScroll - 24 && lastSectionId) {
        startTransition(() => {
          setActiveSection((prev) => (prev === lastSectionId ? prev : lastSectionId));
        });
        return;
      }

      if (!navDock || !sectionElements) queryElements();
      const readingOffset = Math.max(
        topOffset + 16,
        Math.min(160, Math.round(window.innerHeight * 0.2))
      );
      const activationLine = cachedNavBottom + readingOffset;

      let current = '';
      const len = sectionIds.length;
      for (let i = 0; i < len; i++) {
        const headingDocTop = cachedHeadingDocTops[i];
        if (!Number.isFinite(headingDocTop)) continue;

        if (headingDocTop - scrollY <= activationLine) {
          current = sectionIds[i];
        } else {
          break;
        }
      }

      startTransition(() => {
        setActiveSection((prev) => (prev === current ? prev : current));
      });
    };

    let lastWindowWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
    let lastScrollHeight = typeof document !== 'undefined' ? document.documentElement.scrollHeight : 0;
    let resizeRafId = null;

    const handleResize = () => {
      const curWidth = window.innerWidth;
      const curScrollHeight = document.documentElement.scrollHeight;
      // Guard against minor layout shifts during scroll (e.g. mobile address bar)
      if (curWidth === lastWindowWidth && Math.abs(curScrollHeight - lastScrollHeight) < 60) {
        return;
      }
      lastWindowWidth = curWidth;
      lastScrollHeight = curScrollHeight;

      if (resizeRafId !== null) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        queryElements(true);
        scheduleEvaluate();
      });
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(evaluateActiveSection);
    };

    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('wheel', clearLockOnManualInput, { passive: true });
    window.addEventListener('touchmove', clearLockOnManualInput, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(document.body);
    }

    evaluateActiveSection();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', clearLockOnManualInput);
      window.removeEventListener('touchmove', clearLockOnManualInput);
      resizeObserver?.disconnect();
    };
  }, [sectionIds, topOffset]);

  return { activeSection, setProgrammaticTarget };
}
