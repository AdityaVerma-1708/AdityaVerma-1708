import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeading } from './ui/SectionHeading';

type ProjectFilter = 'all' | 'ai' | 'systems';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#080D18]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111C2D] via-[#111C2D]/15 to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  // Bespoke inline architectural schematic visual for placeholder / fallback slots
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-slate-800/80 bg-[#09101E] bg-network-grid-dense p-6">
      <svg
        viewBox="0 0 360 180"
        className="h-full w-full max-w-[320px]"
        aria-hidden="true"
      >
        <g stroke={project.accentColor} strokeOpacity="0.4" fill="none">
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
    { id: 'systems', label: 'Systems & Placeholders' },
  ];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-slate-800/70 bg-[#080D18] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div id="projects-heading">
            <SectionHeading
              index="03"
              eyebrow="Projects · Application & Intelligence"
              packetHeader="Header H4 · Built Work"
              title="Selected software & AI applications."
              description="Applied software work powered by the Google Gemini API alongside structured project slots ready for upcoming systems and networking repositories."
              accentColor="#A78BFA"
            />
          </div>

          {/* Interactive Filter Tabs (functional button controls) */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-slate-800 bg-[#101B2C] p-1"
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
                      ? 'bg-[#1A2B45] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Editorial Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#111C2D] transition-colors duration-200 hover:border-slate-700"
            >
              <ProjectVisual project={project} />

              <div className="flex flex-1 flex-col p-6">
                {/* Quiet 1-line unboxed kicker */}
                <div className="flex items-center justify-between gap-3 text-xs text-[#94A3B8]">
                  <span style={{ color: project.accentColor }} className="font-medium">
                    {project.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {project.statusNote}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-xl font-semibold text-[#F8FAFC]">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary}
                </p>

                {/* Unboxed tech stack */}
                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-300">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>{tech}</span>
                      {tIdx < project.technologies.length - 1 && (
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Working interactive action footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
                  >
                    <span>View Architecture &amp; Links</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <span className="font-mono text-[11px] text-slate-500">
                    {project.isPlaceholder ? 'Editable Slot' : 'Links configurable'}
                  </span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070F]/85 p-4 sm:p-6"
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
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0D1626] shadow-2xl"
            >
              <div className="relative">
                <ProjectVisual project={activeProject} />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#080D18]/90 text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                  <span style={{ color: activeProject.accentColor }} className="font-medium">
                    {activeProject.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.statusNote}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-2xl font-semibold text-[#F8FAFC]"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeProject.summary}
                </p>

                <div className="mt-5 rounded-xl border border-slate-800 bg-[#101B2C] p-4">
                  <p className="font-mono text-xs text-slate-400">
                    Design &amp; Engineering Notes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {activeProject.architectureNote}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[#94A3B8]">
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

                {/* Honest Link Placeholders (never fabricated URLs) */}
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#111C2D] px-4 py-3 text-xs text-slate-300">
                    <Code2 className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                    <span className="truncate font-mono">{activeProject.githubPlaceholder}</span>
                  </div>

                  {activeProject.demoPlaceholder && (
                    <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#111C2D] px-4 py-3 text-xs text-slate-300">
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono">
                        {activeProject.demoPlaceholder}
                      </span>
                    </div>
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
