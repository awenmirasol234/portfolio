import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { flushSync } from 'react-dom';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      if (theme === 'dark') {
        themeColor.setAttribute('content', '#0C0C0D');
      } else {
        themeColor.setAttribute('content', '#F8F8F7');
      }
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
    }
  }, [theme]);

  const toggleTheme = useCallback((event) => {
    let nextTheme = 'dark';
    if (theme === 'dark') {
      nextTheme = 'light';
    }

    const canAnimate = typeof document !== 'undefined'
      && typeof document.startViewTransition === 'function'
      && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (!canAnimate) {
      setTheme(nextTheme);
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (event && event.currentTarget && typeof event.currentTarget.getBoundingClientRect === 'function') {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.classList.add('theme-switching');

    const transition = document.startViewTransition(() => {
      root.classList.toggle('dark', nextTheme === 'dark');
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 360,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }).catch(() => {});

    transition.finished.finally(() => {
      root.classList.remove('theme-switching');
    });
  }, [theme]);

  const value = useMemo(() => ({
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
