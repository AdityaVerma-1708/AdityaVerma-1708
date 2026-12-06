import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { NavSectionId } from './types/portfolio';
import { PACKET_SEGMENTS } from './data/about';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { LearningSection } from './components/LearningSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { PacketFlowRail } from './components/PacketFlowRail';

const OBSERVED_SECTIONS: NavSectionId[] = PACKET_SEGMENTS.map((s) => s.id);

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleNavigate = useCallback((id: NavSectionId) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const topId = visible[0].target.id as NavSectionId;
          setActiveSection(topId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D18] text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#22D3EE] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080D18]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          {/* Full-bleed Hero with 3D 4-layer network */}
          <HeroSection
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeOpen(true)}
          />

          {/* Scrolling portfolio corridor with dedicated right lane on desktop for PacketFlowRail */}
          <div className="lg:pr-[204px] xl:pr-[220px]">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <LearningSection />
            <ContactSection onOpenResume={() => setResumeOpen(true)} />
            <Footer onNavigate={handleNavigate} />
          </div>
        </main>

        {/* Live on-screen flowing packet conduit (Source UE -> Encapsulated Headers -> Receiver UE) */}
        <PacketFlowRail
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
