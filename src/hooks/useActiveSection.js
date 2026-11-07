import { useState, useEffect } from 'react';

// Hoist empty array to prevent new reference creation when default argument is used (rerender-memo-with-default-value)
const DEFAULT_SECTION_IDS = [];

/**
 * Tracks which section is currently active based on viewport scroll position.
 * Uses native IntersectionObserver off the main thread to eliminate per-tick synchronous layout reflows.
 *
 * @param {string[]} sectionIds - Array of section element IDs to observe.
 * @param {number} topOffset - Extra offset in pixels below the navigation dock.
 * @returns {string} - The ID of the currently active section.
 */
export function useActiveSection(sectionIds = DEFAULT_SECTION_IDS, topOffset = 16) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (!sectionIds.length || typeof window === 'undefined') return;

    const lastSectionId = sectionIds[sectionIds.length - 1];
    let rafId = null;

    // Check if scrolled near the absolute bottom of page to activate the trailing section (e.g. Contact / Footer)
    const checkBottom = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom && lastSectionId) {
        setActiveSection((prev) => (prev === lastSectionId ? prev : lastSectionId));
        return true;
      }
      return false;
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        checkBottom();
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // IntersectionObserver with upper viewport rootMargin to track section activation lines
    const observer = new IntersectionObserver(
      (entries) => {
        if (checkBottom()) return;

        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Sort by top distance to select the uppermost active section in the activation band
          visibleEntries.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          const nextId = visibleEntries[0].target.id;
          setActiveSection((prev) => (prev === nextId ? prev : nextId));
        }
      },
      {
        rootMargin: `-${70 + topOffset}px 0px -50% 0px`,
        threshold: [0, 0.05, 0.15],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    checkBottom();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      observer.disconnect();
    };
  }, [sectionIds, topOffset]);

  return activeSection;
}
