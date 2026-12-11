import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import SkillsSection from '@/components/sections/SkillsSection';
import BusinessBenefitsSection from '@/components/sections/BusinessBenefitsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import EducationFaqSection from '@/components/sections/EducationFaqSection';
import ProjectPage from '@/components/sections/ProjectPage';
import { projects } from '@/data/projects';

function getProjectSlugFromPath() {
  if (typeof window === 'undefined') {
    return null;
  }
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (match) {
    return match[1];
  }
  return null;
}

export default function App() {
  const projectSlug = getProjectSlugFromPath();

  if (projectSlug) {
    const project = projects.find((item) => item.slug === projectSlug);
    return (
      <>
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 bg-editorial-grid" />
        <Navbar />
        <div className="relative z-10 w-full min-h-screen">
          <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-36">
            <ProjectPage project={project} />
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 bg-editorial-grid" />

      <Navbar />

      <div className="relative z-10 w-full min-h-screen">
        <main className="max-w-6xl mx-auto px-6 pt-28 sm:pt-36 pb-24 md:pb-36 space-y-36 md:space-y-48 lg:space-y-56">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <BusinessBenefitsSection />
          <CertificationsSection />
          <EducationFaqSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
