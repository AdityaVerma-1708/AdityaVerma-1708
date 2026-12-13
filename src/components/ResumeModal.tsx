import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  ExternalLink,
  FileText,
  LayoutList,
  X,
} from 'lucide-react';
import {
  ACCOMPLISHMENTS,
  CERTIFICATIONS,
  PROFILE_INFO,
} from '../data/about';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

type ResumeViewMode = 'pdf' | 'summary';

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<ResumeViewMode>('pdf');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-scrim)] p-3 sm:p-6"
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
            className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-display text-base font-semibold text-[var(--ink-primary)] sm:text-lg"
                  >
                    Aditya Verma — Resume
                  </h2>
                  <p className="text-xs text-[var(--ink-muted)]">
                    Official PDF · View inline or download directly
                  </p>
                </div>

                {/* PDF / Summary Mode Toggle */}
                <div
                  role="tablist"
                  aria-label="Resume view mode"
                  className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] p-0.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'pdf'}
                    onClick={() => setViewMode('pdf')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      viewMode === 'pdf'
                        ? 'bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-xs'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'summary'}
                    onClick={() => setViewMode('summary')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      viewMode === 'summary'
                        ? 'bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-xs'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Summary</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3 py-1.5 text-xs font-medium text-[var(--ink-body)] whitespace-nowrap transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                >
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[var(--accent-blue)]"
                    aria-hidden="true"
                  />
                  <span>Open Tab</span>
                </a>

                <a
                  href={PROFILE_INFO.resumePdfUrl}
                  download={PROFILE_INFO.resumeDownloadName}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent-teal)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-teal-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-teal-hover)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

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

            {/* Body: Embedded PDF Viewer or Interactive Summary */}
            {viewMode === 'pdf' ? (
              <div className="relative flex flex-1 flex-col bg-[var(--bg-card-muted)]">
                <iframe
                  src={`${PROFILE_INFO.resumePdfUrl}#view=FitH`}
                  title="Aditya Verma Resume PDF"
                  className="h-full w-full flex-1 border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-2.5 text-xs text-[var(--ink-muted)]">
                  <span>
                    On mobile browsers that don&apos;t preview PDFs inline, tap{' '}
                    <strong className="text-[var(--ink-primary)]">Download PDF</strong> or switch to{' '}
                    <button
                      type="button"
                      onClick={() => setViewMode('summary')}
                      className="font-medium text-[var(--accent-teal)] underline underline-offset-2"
                    >
                      Summary view
                    </button>
                    .
                  </span>
                </div>
              </div>
            ) : (
              <div
                id="printable-resume"
                className="flex-1 overflow-y-auto p-6 text-sm sm:p-8"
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
                      href={PROFILE_INFO.contact.phoneUrl}
                      className="transition-colors hover:text-[var(--accent-teal)]"
                    >
                      {PROFILE_INFO.contact.phone}
                    </a>
                    <span aria-hidden="true">·</span>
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
                      LinkedIn
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE_INFO.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--accent-teal)]"
                    >
                      GitHub
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE_INFO.contact.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--accent-teal)]"
                    >
                      LeetCode
                    </a>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs font-medium text-[var(--accent-blue)]">
                      Education
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display font-semibold text-[var(--ink-primary)]">
                        {PROFILE_INFO.education.institution}
                      </p>
                      <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                        {PROFILE_INFO.education.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {PROFILE_INFO.education.degree}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium text-[var(--accent-teal)]">
                      Work Experience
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
                          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {exp.highlights.map((h, i) => (
                              <li key={i}>• {h.text}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium text-[var(--accent-amber)]">
                      Projects
                    </h4>
                    <div className="mt-2.5 space-y-3">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-display font-semibold text-[var(--ink-primary)]">
                              {proj.title}
                            </p>
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-xs text-[var(--accent-teal)] hover:underline"
                              >
                                GitHub →
                              </a>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {proj.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-medium text-[var(--accent-blue)]">
                      Technical Skills
                    </h4>
                    <div className="mt-2 space-y-1.5 text-xs text-[var(--ink-body)]">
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

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-xs font-medium text-[var(--accent-amber)]">
                        Accomplishments
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                        {ACCOMPLISHMENTS.map((acc) => (
                          <li key={acc.id}>
                            • <strong className="text-[var(--ink-primary)]">{acc.metric}</strong>{' '}
                            {acc.title}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs font-medium text-[var(--accent-teal)]">
                        Certifications
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                        {CERTIFICATIONS.map((cert) => (
                          <li key={cert.id}>
                            •{' '}
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--ink-primary)] hover:text-[var(--accent-teal)] hover:underline"
                            >
                              {cert.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
