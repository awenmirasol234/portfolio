import React, { useState, useEffect, useRef, useCallback } from 'react';
import { bio } from '@/data/bio';
import { navItems, sectionIds } from '@/data/navigation';
import { useActiveSection, getSectionHeadingTop } from '@/hooks/useActiveSection';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useTheme } from '@/context/ThemeContext';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon, ArrowUpRightIcon } from '@/components/ui/Icons';

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navDockRef = useRef(null);
  const { activeSection, setProgrammaticTarget } = useActiveSection(sectionIds, 16);

  const handleNavigation = useCallback(
    (event, href) => {
      event.preventDefault();

      if (!href || href === '#') {
        setProgrammaticTarget('', 0);
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setMobileMenuOpen(false);
        return;
      }

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      const navDock = navDockRef.current;
      let headerOffset = 88;
      if (navDock) {
        headerOffset = navDock.getBoundingClientRect().bottom + 16;
      }

      const headingTop = getSectionHeadingTop(target);
      const targetTop = headingTop + window.scrollY - headerOffset;
      const maxScrollTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const scrollTop = Math.round(Math.max(0, Math.min(targetTop, maxScrollTop)));

      setProgrammaticTarget(targetId, scrollTop);
      window.history.pushState(null, '', href);
      window.scrollTo({ top: scrollTop, behavior: 'smooth' });
      setMobileMenuOpen(false);
    },
    [setProgrammaticTarget]
  );

  // Lock background scroll when mobile menu is open
  useScrollLock(mobileMenuOpen);

  // Discrete media query change listener replaces continuous unthrottled resize listener (client-event-listeners)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (e) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mql.addEventListener('change', handleMediaChange);
    return () => mql.removeEventListener('change', handleMediaChange);
  }, []);

  // Prune global keydown listener: only active when menu is open (client-event-listeners)
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Floating Pill Header Dock */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-40 flex flex-col items-center px-4 pointer-events-none">
        <div
          ref={navDockRef}
          data-navigation-dock
          className="pointer-events-auto max-w-5xl w-full md:w-auto flex items-center justify-between gap-1 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-paper-border/80 dark:border-carbon-border/80 bg-paper-light/85 dark:bg-carbon-dark/85 backdrop-blur-md shadow-lg shadow-neutral-900/5 dark:shadow-black/30 ring-1 ring-black/[0.04] dark:ring-white/[0.04] transition-[background-color,border-color,box-shadow] duration-200"
        >
          {/* Brand / Logo */}
          <a
            href="#"
            onClick={(event) => handleNavigation(event, '#')}
            className="flex items-center gap-2 pl-2 sm:pl-3 pr-2 py-1 rounded-full hover:bg-neutral-200/40 dark:hover:bg-neutral-800/40 transition-colors group"
          >
            <span className="font-serif text-sm sm:text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:opacity-80 transition-opacity whitespace-nowrap">
              <span className="sm:inline">{bio.name}</span>
            </span>
          </a>

          {/* Vertical Divider */}
          <div
            className="hidden md:block h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1"
            aria-hidden="true"
          />

          {/* Desktop & Tablet Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 text-[11px] lg:text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2.5 lg:px-3 py-1.5 rounded-full transition-colors duration-150 inline-flex items-center justify-center whitespace-nowrap ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Vertical Divider */}
          <div
            className="hidden md:block h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1"
            aria-hidden="true"
          />

          {/* Utility Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              className="p-2 rounded-full border border-neutral-200/80 dark:border-neutral-800/80 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors flex items-center justify-center"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-full border border-neutral-200/80 dark:border-neutral-800/80 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="w-4 h-4" />
              ) : (
                <MenuIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Dropdown Island */}
        <div
          className={`pointer-events-auto w-full max-w-sm sm:max-w-md mt-2 rounded-3xl border border-paper-border dark:border-carbon-border bg-paper-light/95 dark:bg-carbon-dark/95 backdrop-blur-xl shadow-2xl p-4 md:hidden transition-[opacity,transform] duration-200 ease-out origin-top ${
            mobileMenuOpen
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
          }`}
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col space-y-1 text-xs font-mono uppercase tracking-widest text-neutral-700 dark:text-neutral-300"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2.5 rounded-2xl flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold shadow-sm'
                      : 'hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={isActive ? 'opacity-90' : 'text-neutral-400'}>→</span>
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-paper-border dark:border-carbon-border flex flex-col sm:flex-row gap-2">
              <a
                href={bio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-center text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={`mailto:${bio.email}`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-center text-xs font-mono uppercase tracking-wider font-semibold transition-opacity hover:opacity-90"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Backdrop Overlay to dismiss on outside click */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-30 bg-black/25 dark:bg-black/60 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}

export default React.memo(Navbar);
