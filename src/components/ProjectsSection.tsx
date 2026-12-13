import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeading } from './ui/SectionHeading';

type ProjectFilter = 'all' | 'ai' | 'systems' | 'web';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-card-muted)]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-card-muted)] bg-network-grid-dense p-6">
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full max-w-[320px]"
        aria-hidden="true"
      >
        <g stroke={project.accentColor} strokeOpacity="0.45" fill="none">
          <rect x="30" y="34" width="90" height="50" rx="6" />
          <rect x="240" y="34" width="90" height="50" rx="6" />
          <rect x="135" y="106" width="90" height="46" rx="6" />
          <path d="M120 59 H240" strokeDasharray="4 4" />
          <path d="M75 84 V129 H135" />
          <path d="M285 84 V129 H225" />
        </g>
        <circle cx="75" cy="59" r="4" fill={project.accentColor} />
        <circle cx="285" cy="59" r="4" fill={project.accentColor} />
        <circle cx="180" cy="129" r="5" fill={project.accentColor} />
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = PROJECTS.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const filterOptions: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & Gemini' },
    { id: 'systems', label: 'Systems & Sockets' },
    { id: 'web', label: 'Extensions' },
  ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[var(--border-hairline)] bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div id="projects-heading">
            <SectionHeading
              index="03"
              eyebrow="Projects · Application & Intelligence"
              packetHeader="Header H4 · Built Work"
              title="Selected software & AI applications."
              description="Practical builds spanning Google Gemini API automation, real-time Java socket networking, and lightweight Chrome extensions—each linked directly to GitHub."
              accentColor="var(--accent-amber)"
            />
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            {filterOptions.map((opt) => {
              const selected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(opt.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Project Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 ${
            visibleProjects.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-xs transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <ProjectVisual project={project} />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span style={{ color: project.accentColor }} className="font-semibold">
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {project.statusNote}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-semibold text-[var(--ink-primary)]">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--ink-body)]">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>{tech}</span>
                      {tIdx < project.technologies.length - 1 && (
                        <span className="text-[var(--ink-muted)]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-teal)]"
                  >
                    <span>Architecture Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-body)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Inspection Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-scrim)] p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl"
            >
              <div className="relative">
                <ProjectVisual project={activeProject} />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-overlay)] text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
                  <span style={{ color: activeProject.accentColor }} className="font-semibold">
                    {activeProject.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.statusNote}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-2xl font-semibold text-[var(--ink-primary)]"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-body)]">
                  {activeProject.summary}
                </p>

                <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] p-4">
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    Design &amp; Engineering Notes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeProject.architectureNote}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {activeProject.highlights.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeProject.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  {activeProject.githubUrl ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2.5 rounded-lg bg-[var(--accent-teal)] px-4 py-2 text-xs font-semibold text-[var(--accent-teal-ink)] transition-colors hover:bg-[var(--accent-teal-hover)]"
                    >
                      <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-4 py-3 text-xs text-[var(--ink-body)]">
                      <Code2
                        className="h-4 w-4 shrink-0 text-[var(--accent-blue)]"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono">{activeProject.githubLabel}</span>
                    </div>
                  )}

                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[var(--accent-amber)]"
                        aria-hidden="true"
                      />
                      <span>{activeProject.demoLabel ?? 'Live Demo'}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
