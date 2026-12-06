import { motion } from 'motion/react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { SectionHeading } from './ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-surface-soft)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="experience-heading">
          <SectionHeading
            index="02"
            eyebrow="Experience · Connectivity & Networks"
            packetHeader="Header H3 · Nokia Career"
            title="Telecommunications engineering at Nokia."
            description="Building wireless network software across 5G and 4G LTE platforms, with primary focus on Layer 2 transport components and exposure to AI-RAN."
            accentColor="var(--accent-teal)"
          />
        </div>

        <div className="relative mt-14 space-y-8">
          <div
            className="pointer-events-none absolute bottom-6 left-[15px] top-6 hidden w-px bg-[var(--border-hairline)] md:block"
            aria-hidden="true"
          />

          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative md:pl-12"
            >
              <div
                className="absolute left-2 top-7 hidden h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-teal)]/70 bg-[var(--bg-canvas)] md:flex"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-teal)]" />
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--accent-teal)]">
                        {item.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-2xl font-semibold text-[var(--ink-primary)]">
                      {item.role}
                    </h3>
                  </div>

                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[var(--ink-body)]">
                  {item.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h4 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      Primary Areas
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-primary)]">
                      {item.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-3 shrink-0 bg-[var(--accent-teal)]/80"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-8">
                    <h4 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      Scope &amp; Contributions
                    </h4>
                    <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                      {item.highlights.map((highlight, hIdx) => (
                        <li
                          key={hIdx}
                          className={`flex items-start gap-3 ${
                            highlight.isPlaceholder
                              ? 'italic text-[var(--ink-muted)]'
                              : 'text-[var(--ink-secondary)]'
                          }`}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                            aria-hidden="true"
                          />
                          <span>{highlight.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--ink-body)]">
                  <span className="mr-1 text-[var(--ink-muted)]">Stack:</span>
                  {item.technologies.map((tech, tIdx) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2.5 whitespace-nowrap"
                    >
                      <span>{tech}</span>
                      {tIdx < item.technologies.length - 1 && (
                        <span className="text-[var(--ink-muted)]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
