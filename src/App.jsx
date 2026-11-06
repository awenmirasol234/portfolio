import React, { useState, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import BackgroundGradientASCII from './components/ui/BackgroundGradientASCII';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import ProjectsSection from './components/sections/ProjectsSection';
import AboutSection from './components/sections/AboutSection';
import ExperienceSection from './components/sections/ExperienceSection';
import SkillsSection from './components/sections/SkillsSection';
import CertificationsSection from './components/sections/CertificationsSection';
import EducationFaqSection from './components/sections/EducationFaqSection';
import ProjectModal from './components/common/ProjectModal';
import CertModal from './components/common/CertModal';
import Toast from './components/common/Toast';

export default function App() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [toast, setToast] = useState({ message: '', visible: false });
  const [copiedEmail, setCopiedEmail] = useState(false);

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
      {/* Ambient Background ASCII Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <BackgroundGradientASCII />
      </div>

      {/* Top Editorial Header & Masthead */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main Content Layout */}
      <div className="relative z-10 w-full min-h-screen overflow-x-clip">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-32 space-y-36 md:space-y-48 lg:space-y-56">
          <Hero onCopyEmail={handleCopyEmail} copied={copiedEmail} />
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

