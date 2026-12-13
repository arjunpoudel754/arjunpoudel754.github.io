import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import { ProjectModal, ResumeModal } from './components/Modals';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import VisionSection from './components/VisionSection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setShowBackToTop(scrollTop > 350);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));

    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.lang-bar-fill').forEach((bar) => {
              const target = bar.getAttribute('data-progress') || '0';
              bar.style.width = `${target}%`;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <AchievementsSection />
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
        <VisionSection />
        <ContactSection onOpenResume={() => setResumeModalOpen(true)} />
      </main>

      <Footer showBackToTop={showBackToTop} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}
