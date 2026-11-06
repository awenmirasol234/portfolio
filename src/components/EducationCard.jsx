import React, { useState, useEffect } from 'react';
import BorderGlow from './BorderGlow/BorderGlow';
import { education } from '../../data/index.js';

export default function EducationCard() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const isDark = theme === 'dark';

  return (
    <div className="space-y-4">
      {education.map((edu) => (
        <BorderGlow
          key={edu.id}
          edgeSensitivity={30}
          glowColor={isDark ? '0 0% 90%' : '240 5% 40%'}
          backgroundColor={isDark ? '#141416' : '#FFFFFF'}
          borderRadius={16}
          glowRadius={32}
          glowIntensity={isDark ? 1.0 : 0.65}
          coneSpread={28}
          animated={true}
          colors={
            isDark
              ? ['#71717a', '#a1a1aa', '#e4e4e7']
              : ['#d4d4d8', '#a1a1aa', '#71717a']
          }
          className="w-full transition-colors"
        >
          <div className="p-6 space-y-3">
            <div className="flex items-start sm:items-center space-x-4">
              <img
                src={edu.logo}
                alt={edu.institution}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 border border-neutral-300 dark:border-neutral-700 shadow-sm flex-shrink-0 object-contain"
              />
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 leading-snug">
                  {edu.institution}
                </h3>
                <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {edu.location}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-sm">
              <p className="font-medium text-neutral-800 dark:text-neutral-200">
                {edu.degree} in {edu.field}
              </p>
              <p className="text-xs font-mono text-neutral-500 mt-1">
                {edu.startYear} — {edu.endYear || 'Present'} ({edu.status})
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                {edu.description}
              </p>
            </div>
          </div>
        </BorderGlow>
      ))}
    </div>
  );
}

