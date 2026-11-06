import { useState, useEffect } from 'react';

/**
 * Tracks which section is currently active based on viewport scroll position.
 * @param {string[]} sectionIds - Array of section element IDs to observe.
 * @param {number} topOffset - Offset in pixels from top of viewport for trigger point.
 * @returns {string} - The ID of the currently active section.
 */
export function useActiveSection(sectionIds = [], topOffset = 180) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (!sectionIds.length) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // If user is near the very top of the page (in Hero), no specific section link is active
      if (scrollPosition < 150) {
        setActiveSection('');
        return;
      }

      // Check if user has scrolled near the bottom of the page (e.g. Contact / Footer)
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

      if (isAtBottom && sectionIds.includes('contact')) {
        setActiveSection('contact');
        return;
      }

      // Determine active section by checking element offsets from bottom to top
      const scrollTarget = scrollPosition + topOffset;
      let current = '';

      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollTarget) {
          current = sectionIds[i];
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds, topOffset]);

  return activeSection;
}
