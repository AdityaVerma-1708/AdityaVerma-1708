import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import {
  CORE_PILLARS,
  JOURNEY_TIMELINE,
  PERSONAL_INTERESTS,
  PROFILE_INFO,
  SCHOOLING_TIMELINE,
} from '../data/about';
import { SectionHeading } from './ui/SectionHeading';
import { PortraitGalleryCard } from './PortraitGalleryCard';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border-hairline)] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="about-heading">
          <SectionHeading
            index="01"
            eyebrow="About · Foundations & Personal Story"
            packetHeader="Header H2 · Education & Origins"
            title="A software engineer bridging systems, connectivity and applied AI."
            description="I work as an Associate Software Engineer at Nokia Solutions and Networks in Bengaluru, developing 5G and 4G LTE Layer 2 transport software while building applied AI and networking applications."
            accentColor="var(--accent-slate)"
          />
        </div>

        {/* Portrait Showcase + Narrative Intro Editorial Split */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Single Portrait / Animated Multi-Photo Stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <PortraitGalleryCard />
          </motion.div>

          {/* Right: Story Narrative + Three Balanced Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="space-y-5 text-[15px] leading-[1.75] text-[var(--ink-secondary)] lg:col-span-8"
          >
            <p className="text-base font-medium text-[var(--ink-primary)]">
              My engineering perspective sits across three connected disciplines:
              dependable software engineering, modern telecommunications networking,
              and practical artificial intelligence.
            </p>
            <p>
              At Nokia Solutions and Networks, I contribute to the development and maintenance
              of Nokia&apos;s 5G and 4G LTE Transport Component (Layer 2) while engaging in
              AI-RAN initiatives. Previously as a Software Engineer Intern at Nokia, I managed
              CRT pipelines with Jenkins, Helm, and Git, resolved Coverity security findings,
              and worked across Kubernetes administration and Linux debugging (ctags, cscope).
            </p>
            <p>
              Outside telecom infrastructure, I enjoy sharpening algorithms (300+ problems
              solved on LeetCode in C++) and building practical software—including
              CoverLetter-Generator powered by the Google Gemini API, a real-time Java socket
              chat application, and a Chrome extension.
            </p>

            {/* Three Balanced Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-3">
              {CORE_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                    <span className="font-semibold" style={{ color: pillar.accent }}>
                      {pillar.index}
                    </span>
                    <span
                      className="h-px flex-1 bg-[var(--border-hairline)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highest Education + Schooling Progression */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-12"
        >
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[var(--accent-blue)]">
                    Education &amp; Schooling
                  </span>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                    Academic Progression
                  </h3>
                </div>
                <GraduationCap
                  className="h-4 w-4 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SCHOOLING_TIMELINE.map((edu, idx) => (
                <div
                  key={edu.id}
                  className={
                    idx > 0
                      ? 'border-t border-[var(--border-subtle)] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0'
                      : undefined
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={
                        idx === 0
                          ? 'font-medium text-[var(--accent-teal)]'
                          : 'font-medium text-[var(--ink-secondary)]'
                      }
                    >
                      {edu.level}
                    </span>
                    <span className="font-mono text-[var(--ink-muted)] tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <h4 className="font-display mt-1.5 text-base font-semibold text-[var(--ink-primary)]">
                    {edu.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    {edu.institution}
                  </p>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      edu.isPlaceholder
                        ? 'italic text-[var(--ink-muted)]'
                        : 'text-[var(--ink-secondary)]'
                    }`}
                  >
                    {edu.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                Core CS Coursework
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-[var(--ink-body)]">
                {PROFILE_INFO.education.coursework.map((course, idx) => (
                  <span key={course} className="inline-flex items-center gap-2">
                    <span>{course}</span>
                    {idx < PROFILE_INFO.education.coursework.length - 1 && (
                      <span className="text-[var(--ink-muted)]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Beyond Engineering: Personal Interests & Life Layers */}
        <div className="mt-16 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                Beyond Engineering · Personal Interests
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Different parts of life outside work that shape perspective and creativity.
              </p>
            </div>
            <p className="text-xs text-[var(--ink-muted)]">
              Ready to personalize with your hobbies, schooling stories &amp; interests.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PERSONAL_INTERESTS.map((interest, idx) => (
              <motion.article
                key={interest.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className="font-mono font-semibold tabular-nums"
                    style={{ color: interest.accentColor }}
                  >
                    {interest.index}
                  </span>
                  <span className="text-[var(--ink-muted)]">{interest.category}</span>
                </div>
                <h4 className="font-display mt-3 text-base font-semibold text-[var(--ink-primary)]">
                  {interest.title}
                </h4>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    interest.isPlaceholder
                      ? 'italic text-[var(--ink-muted)]'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {interest.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Professional & Academic Journey Timeline */}
        <div className="mt-16 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
              Engineering Journey
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Conceptual layers reflect your personal and technical evolution, not a 5G protocol stack.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div
              className="pointer-events-none absolute inset-x-4 top-[13px] hidden h-px bg-[var(--border-hairline)] lg:block"
              aria-hidden="true"
            />

            {JOURNEY_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative flex flex-col pt-1"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-[var(--bg-canvas)]"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {item.period}
                  </span>
                </div>

                <h4 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[var(--accent-teal)]">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
