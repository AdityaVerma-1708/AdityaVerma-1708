import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/about';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPlainTextResume(): string {
  const lines = [
    `${PROFILE_INFO.name} — ${PROFILE_INFO.designation}, ${PROFILE_INFO.company}`,
    `${PROFILE_INFO.tagline}`,
    `Email: ${PROFILE_INFO.contact.email} | LinkedIn: ${PROFILE_INFO.contact.linkedinLabel} | GitHub: ${PROFILE_INFO.contact.githubLabel}`,
    '',
    'PROFILE',
    PROFILE_INFO.heroDescription,
    '',
    'EXPERIENCE',
    ...EXPERIENCE_ITEMS.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      exp.summary,
      ...exp.highlights.map((h) => `  - ${h.text}`),
      `  Technologies: ${exp.technologies.join(', ')}`,
      '',
    ]),
    'PROJECTS',
    '- AI-Powered Cover Letter Generator (Google Gemini API) — [Add Repository / Demo URL]',
    '- Google Gemini API Applications — [Add Repository URL]',
    '',
    'SKILLS',
    ...SKILL_CATEGORIES.map(
      (cat) => `- ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
    ),
    '',
    'EDUCATION',
    `${PROFILE_INFO.education.degree} — ${PROFILE_INFO.education.institution} (${PROFILE_INFO.education.period})`,
  ];
  return lines.join('\n');
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadText = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aditya_Verma_Resume_Template.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-scrim)] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-4">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-semibold text-[var(--ink-primary)]"
                >
                  Resume Preview
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  Replace bracketed placeholders with final dates &amp; links or link your hosted PDF.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <Printer
                    className="h-3.5 w-3.5 text-[var(--accent-blue)]"
                    aria-hidden="true"
                  />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-teal-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-teal-hover)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download (.txt)</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                  aria-label="Close resume preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="overflow-y-auto p-6 text-sm sm:p-8"
            >
              <div className="border-b border-[var(--border-hairline)] pb-5">
                <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                  {PROFILE_INFO.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent-teal)]">
                  {PROFILE_INFO.designation} · {PROFILE_INFO.company}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--ink-muted)]">
                  <a
                    href={PROFILE_INFO.contact.emailUrl}
                    className="transition-colors hover:text-[var(--accent-teal)]"
                  >
                    {PROFILE_INFO.contact.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE_INFO.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[var(--accent-teal)]"
                  >
                    {PROFILE_INFO.contact.linkedinLabel}
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE_INFO.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[var(--accent-teal)]"
                  >
                    {PROFILE_INFO.contact.githubLabel}
                  </a>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-mono text-xs font-medium text-[var(--accent-blue)]">
                    Summary
                  </h4>
                  <p className="mt-2 leading-relaxed text-[var(--ink-body)]">
                    {PROFILE_INFO.heroDescription}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-[var(--accent-teal)]">
                    Experience
                  </h4>
                  <div className="mt-3 space-y-4">
                    {EXPERIENCE_ITEMS.map((exp) => (
                      <div
                        key={exp.id}
                        className="border-t border-[var(--border-subtle)] pt-3 first:border-t-0 first:pt-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-display font-semibold text-[var(--ink-primary)]">
                            {exp.role} — {exp.company}
                          </p>
                          <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-[var(--accent-amber)]">
                    Technical Skills
                  </h4>
                  <div className="mt-2.5 space-y-2 text-xs text-[var(--ink-body)]">
                    {SKILL_CATEGORIES.map((cat) => (
                      <p key={cat.id}>
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {cat.title}:{' '}
                        </span>
                        {cat.items.map((i) => i.name).join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                    Education
                  </h4>
                  <p className="mt-1.5 font-medium text-[var(--ink-primary)]">
                    {PROFILE_INFO.education.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {PROFILE_INFO.education.institution} · {PROFILE_INFO.education.period}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
