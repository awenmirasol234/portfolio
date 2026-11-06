import React, { useState, useCallback } from 'react';
import { useTheme, useScrollLock } from '@/hooks';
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
import { ProjectModal, CertModal, Toast } from '@/components/common';

export default function App() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [toast, setToast] = useState({ message: '', visible: false });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [splashComplete, setSplashComplete] = useState(false);

  // Lock scroll until splash screen curtain completes
  useScrollLock(!splashComplete);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast({ message: '', visible: false });
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      showToast(`Email copied to clipboard: ${email}`);
      setTimeout(() => setCopiedEmail(false), 2800);
    } catch (err) {
      setCopiedEmail(true);
      showToast(`Email: ${email}`);
      setTimeout(() => setCopiedEmail(false), 2800);
    }
  }, [showToast]);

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
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full min-h-screen overflow-x-clip">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-32 space-y-36 md:space-y-48 lg:space-y-56">
          <HeroSection
            key={heroReady ? 'hero-ready' : 'hero-init'}
            onCopyEmail={handleCopyEmail}
            copied={copiedEmail}
          />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <AboutSection theme={theme} />
          <ExperienceSection />
          <SkillsSection />
          <CertificationsSection theme={theme} onSelectCert={setSelectedCert} />
          <EducationFaqSection isDark={isDark} />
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
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}

