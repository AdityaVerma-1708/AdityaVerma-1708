import { motion } from 'motion/react';
import { ArrowDownRight, FileDown } from 'lucide-react';
import { PROFILE_INFO } from '../data/about';
import type { NavSectionId } from '../types/portfolio';

interface HeroContentProps {
  onNavigate: (id: NavSectionId) => void;
  onOpenResume: () => void;
  reducedMotion: boolean;
}

export function HeroContent({
  onNavigate,
  onOpenResume,
  reducedMotion,
}: HeroContentProps) {
  const easeCurve: [number, number, number, number] = [0.16, 1, 0.3, 1];

  const getInitial = (y = 14) =>
    reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y };

  const getTransition = (delay: number) =>
    reducedMotion ? { duration: 0 } : { duration: 0.55, delay, ease: easeCurve };

  return (
    <div className="relative z-10 flex flex-col justify-center">
      {/* Small introductory label — clean unboxed typography */}
      <motion.div
        initial={getInitial(10)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.25)}
        className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-teal)]"
      >
        <span className="h-px w-7 bg-[var(--accent-teal)]/75" aria-hidden="true" />
        <span className="font-mono uppercase">{PROFILE_INFO.heroLabel}</span>
      </motion.div>

      {/* Main Display Heading */}
      <motion.h1
        initial={getInitial(16)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.45)}
        className="font-display max-w-xl text-[clamp(2.2rem,3.9vw,3.6rem)] font-semibold leading-[1.09] tracking-tight text-[var(--ink-primary)]"
      >
        {PROFILE_INFO.heroHeading}
      </motion.h1>

      {/* Identity lockup: Name + Website Concept */}
      <motion.div
        initial={getInitial(12)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.65)}
        className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1"
      >
        <span className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          {PROFILE_INFO.name}
        </span>
        <span className="text-[var(--ink-muted)]" aria-hidden="true">
          /
        </span>
        <span className="text-sm font-medium text-[var(--ink-secondary)]">
          {PROFILE_INFO.identity}
        </span>
      </motion.div>

      {/* Professional Description */}
      <motion.p
        initial={getInitial(12)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.8)}
        className="mt-3 max-w-lg text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base"
      >
        {PROFILE_INFO.heroDescription}
      </motion.p>

      {/* Technical Focus Tags — clean unboxed typographic strip */}
      <motion.div
        initial={getInitial(10)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(0.95)}
        aria-label="Core technical areas"
        className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-y border-[var(--border-hairline)] py-3 font-mono text-xs text-[var(--ink-body)]"
      >
        {PROFILE_INFO.heroTags.map((tag, index) => (
          <span key={tag} className="inline-flex items-center gap-2.5 whitespace-nowrap">
            <span>{tag}</span>
            {index < PROFILE_INFO.heroTags.length - 1 && (
              <span className="text-[var(--ink-muted)]" aria-hidden="true">
                ·
              </span>
            )}
          </span>
        ))}
      </motion.div>

      {/* Primary & Secondary CTAs */}
      <motion.div
        initial={getInitial(10)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(1.1)}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('projects')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-teal-ink)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--accent-teal-hover)]"
        >
          <span>Explore My Work</span>
          <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-muted)]"
        >
          <FileDown className="h-4 w-4 text-[var(--accent-blue)]" aria-hidden="true" />
          <span>Download Resume</span>
        </button>
      </motion.div>

      {/* Subtle Core Tagline */}
      <motion.p
        initial={getInitial(8)}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(1.25)}
        className="mt-8 text-xs text-[var(--ink-muted)]"
      >
        {PROFILE_INFO.tagline}
      </motion.p>
    </div>
  );
}
