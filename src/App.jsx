import React, { useState } from 'react';
import { useScrollLock } from '@/hooks';
import { Navbar, Footer, BackgroundGradientASCII, SplashScreen } from '@/components/layout';
import {
  HeroSection,
  ProjectsSection,
  AboutSection,
  ExperienceSection,
  SkillsSection,
  CertificationsSection,
  EducationFaqSection,
} from '@/components/sections';
import { ProjectModal, CertModal } from '@/components/modals';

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
      {!splashComplete && (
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
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}
