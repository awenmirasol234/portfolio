import { useState, useEffect } from 'react';

// Hoist empty array to prevent new reference creation when default argument is used (rerender-memo-with-default-value)
const DEFAULT_SECTION_IDS = [];

/**
 * Tracks which section is currently active based on viewport scroll position.
 * @param {string[]} sectionIds - Array of section element IDs to observe.
 * @param {number} topOffset - Extra offset in pixels below the navigation dock.
 * @returns {string} - The ID of the currently active section.
 */
export function useActiveSection(sectionIds = DEFAULT_SECTION_IDS, topOffset = 16) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (!sectionIds.length) return;

    const hasContact = sectionIds.includes('contact');

    const handleScroll = () => {
      // Check if user has scrolled near the bottom of the page (e.g. Contact / Footer)
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

      if (isAtBottom && hasContact) {
        setActiveSection('contact');
        return;
      }

      const navDock = document.querySelector('[data-navigation-dock]');
      let activationLine = topOffset;
      if (navDock) {
        activationLine = navDock.getBoundingClientRect().bottom + topOffset;
      }

      // Keep the last section whose top has crossed the visible viewport line active.
      let current = '';

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= activationLine) {
          current = sectionIds[i];
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds, topOffset]);

  return activeSection;
}
