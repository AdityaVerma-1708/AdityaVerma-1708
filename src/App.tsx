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
import { PacketSCurveJourney } from './components/PacketSCurveJourney';

const OBSERVED_SECTIONS: NavSectionId[] = PACKET_SEGMENTS.map((s) => s.id);
const THEME_STORAGE_KEY = 'av-portfolio-theme';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'dark';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);

  // Sync .dark class on <html> and persist user theme selection
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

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
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-teal)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-teal-ink)]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <HeroSection
            theme={theme}
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeOpen(true)}
          />

          <PacketSCurveJourney
            activeSection={activeSection}
            theme={theme}
            onNavigate={handleNavigate}
          >
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <LearningSection />
            <ContactSection onOpenResume={() => setResumeOpen(true)} />
          </PacketSCurveJourney>
        </main>

        <Footer onNavigate={handleNavigate} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
