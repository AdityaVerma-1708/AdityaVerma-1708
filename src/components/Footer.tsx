import { PROFILE_INFO } from '../data/about';
import type { NavSectionId } from '../types/portfolio';
import { BrandLogo } from './ui/BrandLogo';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

const FOOTER_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-transparent py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center text-[var(--ink-primary)]" aria-label="Aditya Verma">
              <BrandLogo className="h-6 w-auto" />
            </span>
            <span className="text-xs text-[var(--ink-muted)]" aria-hidden="true">
              /
            </span>
            <span className="text-xs font-medium text-[var(--ink-secondary)]">
              {PROFILE_INFO.name} — {PROFILE_INFO.identity}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
            {PROFILE_INFO.tagline}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-2 border-t border-[var(--border-subtle)] px-5 pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:px-8">
        <p>© {year} Aditya Verma. All rights reserved.</p>
        <p>
          Interactive network visual is a conceptual portfolio map of engineering domains.
        </p>
      </div>
    </footer>
  );
}
