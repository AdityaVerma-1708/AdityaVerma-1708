import { PROFILE_INFO } from '../data/about';
import type { NavSectionId } from '../types/portfolio';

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
    <footer className="border-t border-slate-800/80 bg-[#080D18] py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
              AV<span className="text-[#22D3EE]">.</span>
            </span>
            <span className="text-xs text-slate-500" aria-hidden="true">
              /
            </span>
            <span className="text-xs font-medium text-slate-400">
              {PROFILE_INFO.name} — {PROFILE_INFO.identity}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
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
              className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col justify-between gap-2 border-t border-slate-800/60 px-5 pt-6 text-xs text-slate-500 sm:flex-row sm:px-8">
        <p>© {year} Aditya Verma. All rights reserved.</p>
        <p>
          Interactive network visual is a conceptual portfolio map of engineering domains.
        </p>
      </div>
    </footer>
  );
}
