import React, { useState, useCallback, Suspense, lazy } from 'react';
import { useScrollLock } from '@/hooks/useScrollLock';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SplashScreen from '@/components/layout/SplashScreen';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import SkillsSection from '@/components/sections/SkillsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import EducationFaqSection from '@/components/sections/EducationFaqSection';

// Defer heavy WebGL shaders and canvas context until after initial paint (bundle-dynamic-imports, async-suspense-boundaries)
const BackgroundGradientASCII = lazy(() => import('@/components/layout/BackgroundGradientASCII'));

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [splashComplete, setSplashComplete] = useState(false);

  // Stable event handlers to prevent cascading child re-renders (rerender-functional-setstate)
  const handleRevealHero = useCallback(() => setHeroReady(true), []);
  const handleSplashComplete = useCallback(() => setSplashComplete(true), []);

  // Lock scroll until splash screen curtain completes
  useScrollLock(!splashComplete);

  return (
    <>
      {/* Editorial Splash Screen */}
      {splashComplete ? null : (
        <SplashScreen
          onReveal={handleRevealHero}
          onComplete={handleSplashComplete}
        />
      )}

      {/* Ambient Background ASCII Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <Suspense fallback={null}>
          <BackgroundGradientASCII />
        </Suspense>
      </div>

      {/* Top Editorial Header & Masthead */}
      <Navbar />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full min-h-screen">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-32 space-y-36 md:space-y-48 lg:space-y-56">
          <HeroSection key={heroReady ? 'hero-ready' : 'hero-init'} />
          <ProjectsSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <CertificationsSection />
          <EducationFaqSection />
          <Footer />
        </main>
      </div>
    </>
  );
}
