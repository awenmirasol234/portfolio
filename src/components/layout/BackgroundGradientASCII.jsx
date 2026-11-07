import React from 'react';
import GradientASCII from '@/components/ui/GradientASCII';
import { useTheme } from '@/context/ThemeContext';

// Hoist static theme palettes to module scope (server-hoist-static-io, rerender-memo-with-default-value)
const DARK_PALETTE = ['#0C0C0D', '#141416', '#27272A', '#52525B', '#A1A1AA', '#E4E4E7'];
const LIGHT_PALETTE = ['#F8F8F7', '#F0F0EE', '#D4D4D8', '#A1A1AA', '#52525B', '#18181B'];

function BackgroundGradientASCII() {
  const { isDark } = useTheme();

  const colors = isDark ? DARK_PALETTE : LIGHT_PALETTE;
  const glyphOpacity = isDark ? 0.32 : 0.24;
  const gradientOpacity = isDark ? 0.18 : 0.08;
  const glow = isDark ? 0.08 : 0.0;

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

export default React.memo(BackgroundGradientASCII);

