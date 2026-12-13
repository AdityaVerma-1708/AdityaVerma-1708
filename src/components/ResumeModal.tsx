import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/about';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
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
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-base font-semibold text-[var(--ink-primary)] sm:text-lg"
                >
                  Aditya Verma — Resume
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  Official PDF · View inline, open in a new tab, or download
                </p>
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

            {/* Embedded PDF Viewer */}
            <div className="relative flex flex-1 flex-col bg-[var(--bg-card-muted)]">
              <iframe
                src={`${PROFILE_INFO.resumePdfUrl}#view=FitH`}
                title="Aditya Verma Resume PDF"
                className="h-full w-full flex-1 border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-2.5 text-xs text-[var(--ink-muted)]">
                <span>
                  On mobile browsers that don&apos;t preview PDFs inline, tap{' '}
                  <a
                    href={PROFILE_INFO.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-teal)] underline underline-offset-2"
                  >
                    Open Tab
                  </a>{' '}
                  or{' '}
                  <a
                    href={PROFILE_INFO.resumePdfUrl}
                    download={PROFILE_INFO.resumeDownloadName}
                    className="font-medium text-[var(--accent-teal)] underline underline-offset-2"
                  >
                    Download PDF
                  </a>
                  .
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
