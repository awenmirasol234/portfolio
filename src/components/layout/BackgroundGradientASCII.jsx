import React, { useState, useEffect } from 'react';
import GradientASCII from '@/components/ui/GradientASCII';
import { useTheme } from '@/context/ThemeContext';

// Static monochromatic color ramps for ASCII canvas shading
const DARK_PALETTE = ['#0C0C0D', '#141416', '#232326', '#52525B', '#A1A1AA', '#E6E6E4'];
const LIGHT_PALETTE = ['#F8F8F7', '#F0F0EE', '#D4D4D8', '#A1A1AA', '#52525B', '#18181B'];
const MOBILE_QUERY = '(pointer: coarse), (max-width: 768px)';

function BackgroundGradientASCII({ paused = false }) {
  const { isDark } = useTheme();
  const [isScrolling, setIsScrolling] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia(MOBILE_QUERY).matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia(MOBILE_QUERY);
    const handleChange = (e) => setIsMobile(e.matches);
    setIsMobile(mql.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // Throttle WebGL simplex canvas rendering during rapid scrolling to preserve 100% compositor FPS
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let scrollTimeout = null;
    const onScroll = () => {
      setIsScrolling(true);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 140);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const colors = isDark ? DARK_PALETTE : LIGHT_PALETTE;
  const glyphOpacity = isDark ? 0.32 : 0.24;
  const gradientOpacity = isDark ? 0.18 : 0.08;
  // Skip offscreen halo + blur FBO passes on mobile to stay within tight GPU budgets
  const glow = isMobile ? 0.0 : isDark ? 0.08 : 0.0;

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
        mouseInteraction={!isMobile}
        scrambleRadius={0.12}
        clickEffect={isMobile ? 'none' : 'wave'}
        intro={true}
        lightMode={!isDark}
        dpr={isMobile ? 1 : undefined}
        targetFps={isMobile ? 24 : 30}
        paused={paused || isScrolling}
        fontFamily='"JetBrains Mono", "Geist Mono", ui-monospace, monospace'
      />
    </div>
  );
}

export default React.memo(BackgroundGradientASCII);

