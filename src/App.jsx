import React, { useState, useCallback, Suspense, lazy } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

// Lazy load WebGL background shader to prioritize initial page render
const BackgroundGradientASCII = lazy(() => import('@/components/layout/BackgroundGradientASCII'));

export default function App() {
  const isSplashSkipped = typeof window !== 'undefined' && (() => {
    try {
      return sessionStorage.getItem('portfolio_splash_seen') === 'true';
    } catch {
      return false;
    }
  })();

  const [heroReady, setHeroReady] = useState(() => isSplashSkipped);
  const [splashComplete, setSplashComplete] = useState(() => isSplashSkipped);

  const handleRevealHero = useCallback(() => setHeroReady(true), []);
  const handleSplashComplete = useCallback(() => {
    setSplashComplete(true);
    // Recalculate ScrollTrigger positions once body overflow:hidden lock is removed
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  // Prevent page scroll while splash screen animation runs
  useScrollLock(!splashComplete);

  return (
    <>
      {splashComplete ? null : (
        <SplashScreen
          onReveal={handleRevealHero}
          onComplete={handleSplashComplete}
        />
      )}

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <Suspense fallback={null}>
          <BackgroundGradientASCII paused={!heroReady} />
        </Suspense>
      </div>

      <Navbar />

      <div className="relative z-10 w-full min-h-screen">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-36 space-y-36 md:space-y-48 lg:space-y-56">
          <HeroSection ready={heroReady} />
          <ProjectsSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <CertificationsSection />
          <EducationFaqSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
