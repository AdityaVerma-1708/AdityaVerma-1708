import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileDown, Menu, X } from 'lucide-react';
import type { NavSectionId } from '../types/portfolio';

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onNavigate, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-slate-800/80 bg-[#080D18]/95'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Monogram Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          aria-label="Aditya Verma Home"
        >
          AV<span className="text-[#22D3EE]">.</span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'skills' && activeSection === 'learning');
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#22D3EE]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-2 rounded-lg border border-[#22D3EE]/40 bg-[#101B2C] px-4 py-2 text-xs font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#22D3EE] hover:bg-[#15243A] md:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#101B2C] text-[#F8FAFC] transition-colors hover:border-slate-700 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile Navigation"
            className="border-t border-slate-800/80 bg-[#0A1120] px-5 pb-6 pt-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#111C2D] text-[#22D3EE]'
                        : 'text-[#94A3B8] hover:bg-[#101B2C] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
            <div className="mt-4 border-t border-slate-800/70 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#22D3EE]/50 bg-[#111C2D] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]"
              >
                <FileDown className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
