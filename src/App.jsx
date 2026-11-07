import React, { useState, Suspense, lazy } from 'react';
import { useScrollLock } from '@/hooks/useScrollLock';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundGradientASCII from '@/components/layout/BackgroundGradientASCII';
import SplashScreen from '@/components/layout/SplashScreen';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import SkillsSection from '@/components/sections/SkillsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import EducationFaqSection from '@/components/sections/EducationFaqSection';

const ProjectModal = lazy(() => import('@/components/modals/ProjectModal'));
const CertModal = lazy(() => import('@/components/modals/CertModal'));

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [heroReady, setHeroReady] = useState(false);
  const [splashComplete, setSplashComplete] = useState(false);

  // Lock scroll until splash screen curtain completes
  useScrollLock(!splashComplete);

  return (
    <>
      {/* Editorial Splash Screen */}
      {splashComplete ? null : (
        <SplashScreen
          onReveal={() => setHeroReady(true)}
          onComplete={() => setSplashComplete(true)}
        />
      )}

      {/* Ambient Background ASCII Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <BackgroundGradientASCII />
      </div>

      {/* Top Editorial Header & Masthead */}
      <Navbar />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full min-h-screen overflow-x-clip">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-32 space-y-36 md:space-y-48 lg:space-y-56">
          <HeroSection key={heroReady ? 'hero-ready' : 'hero-init'} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <CertificationsSection onSelectCert={setSelectedCert} />
          <EducationFaqSection />
          <Footer />
        </main>
      </div>

      {/* Modals & Overlays */}
      {selectedProject ? (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      ) : null}
      {selectedCert ? (
        <Suspense fallback={null}>
          <CertModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        </Suspense>
      ) : null}
    </>
  );
}
