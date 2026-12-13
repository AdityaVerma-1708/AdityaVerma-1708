import { motion } from 'motion/react';
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import {
  ACCOMPLISHMENTS,
  CERTIFICATIONS,
  LEARNING_TOPICS,
} from '../data/about';
import { SectionHeading } from './ui/SectionHeading';

export function LearningSection() {
  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="relative border-t border-[var(--border-hairline)] bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="learning-heading">
          <SectionHeading
            index="05"
            eyebrow="Accomplishments · Certifications & Exploration"
            packetHeader="Header H6 · Credentials & Growth"
            title="Accomplishments, certifications & ongoing exploration."
            description="Verified competitive programming milestones, technical certifications, and focus areas across AI-RAN, generative AI, and cloud-native telecom systems."
            accentColor="var(--accent-teal)"
          />
        </div>

        {/* Accomplishments Row */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ACCOMPLISHMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="font-display text-3xl font-bold tracking-tight tabular-nums"
                    style={{ color: item.accentColor }}
                  >
                    {item.metric}
                  </span>
                  <Trophy
                    className="h-4 w-4 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display mt-3 text-base font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-teal)] transition-opacity hover:opacity-80"
                >
                  <span>View LeetCode Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        {/* Verified Certifications Grid */}
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="font-display flex items-center gap-2 text-lg font-semibold text-[var(--ink-primary)]">
              <Award className="h-4 w-4 text-[var(--accent-teal)]" aria-hidden="true" />
              <span>Certifications &amp; Hackathons</span>
            </h3>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              4 verified credentials
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 shadow-xs transition-colors hover:border-[var(--border-strong)] sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p
                    className="font-mono text-[11px] font-medium"
                    style={{ color: cert.accentColor }}
                  >
                    {cert.issuer}
                  </p>
                  <h4 className="font-display mt-1 text-base font-semibold text-[var(--ink-primary)]">
                    {cert.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {cert.summary}
                  </p>
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Ongoing Technical Exploration */}
        <div className="mt-14 border-t border-[var(--border-hairline)] pt-12">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              Current Engineering Exploration
            </h3>
            <p className="text-xs text-[var(--ink-muted)]">
              Active technical areas beyond day-to-day deliverables
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEARNING_TOPICS.map((topic, idx) => (
              <motion.article
                key={topic.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 text-xs">
                  <span
                    className="font-mono font-semibold tabular-nums"
                    style={{ color: topic.accentColor }}
                  >
                    {topic.index}
                  </span>
                  <span className="text-[var(--ink-muted)]">{topic.domain}</span>
                </div>

                <h4 className="font-display mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                  {topic.title}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {topic.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--ink-body)]">
                  {topic.focusPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1 w-2.5 shrink-0"
                        style={{ backgroundColor: topic.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
