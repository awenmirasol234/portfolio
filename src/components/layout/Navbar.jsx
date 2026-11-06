import React, { useState, useEffect } from 'react';
import { bio, navItems } from '../../../data/index.js';
import {
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
  ArrowUpRightIcon,
} from '../common/Icons';

export default function Navbar({ isDark, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full backdrop-blur-md bg-paper-light/85 dark:bg-carbon-dark/85 border-b border-paper-border dark:border-carbon-border transition-colors">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="group flex items-center">
          <span className="font-serif text-lg font-semibold tracking-tight group-hover:opacity-70 transition-opacity">
            {bio.name}
          </span>
        </a>

        {/* Navigation Links, Mobile Menu & Theme Toggle */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            onClick={toggleTheme}
            aria-label="Toggle Color Theme"
            className="p-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 transition-colors flex items-center justify-center"
          >
            {mobileMenuOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`w-full lg:hidden border-t border-paper-border dark:border-carbon-border bg-paper-light/98 dark:bg-carbon-dark/98 backdrop-blur-md transition-all duration-300 ${
          mobileMenuOpen
            ? 'block opacity-100 translate-y-0'
            : 'hidden opacity-0 -translate-y-2'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 py-6 flex flex-col space-y-4 text-xs font-mono uppercase tracking-widest text-neutral-700 dark:text-neutral-300">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link py-2 flex items-center justify-between hover:text-neutral-950 dark:hover:text-white transition-colors border-b border-neutral-200/50 dark:border-neutral-800/50"
            >
              <span>{`0${index + 1}. ${item.label}`}</span>
              <span className="text-neutral-400">→</span>
            </a>
          ))}

          <div className="pt-4 border-t border-paper-border dark:border-carbon-border flex flex-col sm:flex-row gap-3">
            <a
              href={bio.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 text-center text-xs font-mono uppercase tracking-wider transition-colors inline-flex items-center justify-center"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRightIcon />
            </a>
            <a
              href={`mailto:${bio.email}`}
              className="px-4 py-2.5 rounded-md bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-center text-xs font-mono uppercase tracking-wider font-semibold transition-opacity hover:opacity-90"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

