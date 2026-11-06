import React, { useState, useEffect } from 'react';
import GradientASCII from './GradientASCII/GradientASCII';

export default function BackgroundGradientASCII() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const darkActive = document.documentElement.classList.contains('dark');
      setIsDark(darkActive);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  // Theme palettes and opacities designed for subtle, high-legibility ambient background
  const colors = isDark
    ? ['#0C0C0D', '#141416', '#1E293B', '#38BDF8']
    : ['#F8F8F7', '#F1F5F9', '#CBD5E1', '#64748B'];

  const glyphOpacity = isDark ? 0.42 : 0.32;
  const gradientOpacity = isDark ? 0.22 : 0.18;
  const glow = isDark ? 0.15 : 0.06;

  return (
    <div className="w-full h-full relative">
      <GradientASCII
        colors={colors}
        shape="horizon"
        characters=" =+xX0S8#@"
        cellSize={18}
        density={0.75}
        glyphOpacity={glyphOpacity}
        gradientOpacity={gradientOpacity}
        glow={glow}
        speed={0.35}
        softness={0.5}
        scale={1.1}
        flow={0.5}
        mouseInteraction={true}
        scrambleRadius={0.12}
        clickEffect="wave"
        intro={true}
        lightMode={!isDark}
        fontFamily='"JetBrains Mono", "Geist Mono", ui-monospace, monospace'
      />
    </div>
  );
}

