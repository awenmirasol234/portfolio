import { useState, useEffect, useCallback, useRef, startTransition } from 'react';
import { calculateReadingOffset, pickActiveSection } from './active-section-math';

const paddingTopCache = new WeakMap();

export function getSectionHeadingTop(el, forceRefresh = false) {
  const rect = el.getBoundingClientRect();

  let paddingTop;
  if (!forceRefresh) {
    paddingTop = paddingTopCache.get(el);
  }

  if (paddingTop === undefined) {
    paddingTop = parseFloat(window.getComputedStyle(el).paddingTop) || 0;
    paddingTopCache.set(el, paddingTop);
  }
  return rect.top + paddingTop;
}

export function useActiveSection(sectionIds, topOffset) {
  const [activeSection, setActiveSection] = useState('');
  const activeSectionRef = useRef('');
  const lockRef = useRef(null);
  const lockTimerRef = useRef(null);

  const updateActiveSection = useCallback((nextSection) => {
    if (activeSectionRef.current === nextSection) return;
    activeSectionRef.current = nextSection;
    startTransition(() => {
      setActiveSection(nextSection);
    });
  }, []);

  const setProgrammaticTarget = useCallback((id, targetScrollY = null) => {
    lockRef.current = {
      id,
      targetScrollY,
      inFlight: true,
    };
    updateActiveSection(id);

    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      lockTimerRef.current = null;
      if (lockRef.current) {
        lockRef.current.inFlight = false;
      }
    }, 850);
  }, [updateActiveSection]);

  useEffect(() => {
    if (!sectionIds.length || typeof window === 'undefined') return;

    const lastSectionId = sectionIds[sectionIds.length - 1];
    let rafId = null;
    let cachedMaxScroll = 0;
    let cachedNavBottom = 72;
    let cachedHeadingDocTops = [];

    const queryElements = (forceRefresh = false) => {
      const navDock = document.querySelector('[data-navigation-dock]');
      const sectionElements = sectionIds.map((id) => document.getElementById(id));
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (navDock) {
        cachedNavBottom = navDock.getBoundingClientRect().bottom;
      }
      const scrollY = window.scrollY;
      cachedHeadingDocTops = sectionElements.map((el) => {
        if (el) {
          return getSectionHeadingTop(el, forceRefresh) + scrollY;
        }
        return Infinity;
      });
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
          updateActiveSection(lock.id);
          return;
        }
        if (lock.inFlight) {
          return;
        }
        lockRef.current = null;
      }

      const lastHeadingTop = cachedHeadingDocTops[cachedHeadingDocTops.length - 1];
      if (
        cachedMaxScroll > 0 &&
        Number.isFinite(lastHeadingTop) &&
        scrollY >= cachedMaxScroll - 24 &&
        lastSectionId
      ) {
        updateActiveSection(lastSectionId);
        return;
      }

      const readingOffset = calculateReadingOffset(topOffset, window.innerHeight);
      const activationLine = cachedNavBottom + readingOffset;

      const current = pickActiveSection(
        sectionIds,
        cachedHeadingDocTops,
        scrollY,
        activationLine
      );

      updateActiveSection(current);
    };

    let lastWindowWidth = window.innerWidth;
    let lastScrollHeight = document.documentElement.scrollHeight;
    let resizeRafId = null;

    const handleResize = () => {
      const curWidth = window.innerWidth;
      const curScrollHeight = document.documentElement.scrollHeight;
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
      lockTimerRef.current = null;
      lockRef.current = null;
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', clearLockOnManualInput);
      window.removeEventListener('touchmove', clearLockOnManualInput);
      resizeObserver?.disconnect();
    };
  }, [sectionIds, topOffset, updateActiveSection]);

  return { activeSection, setProgrammaticTarget };
}
