import { motion } from 'motion/react';
import { LEARNING_TOPICS } from '../data/about';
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
            eyebrow="Continuous Exploration"
            packetHeader="Header H6 · Ongoing Learning"
            title="Ongoing learning & future directions."
            description="Areas I am actively studying to deepen my grasp of intelligent wireless networks, cloud-native systems, and reliable generative AI software."
            accentColor="var(--accent-teal)"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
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

              <h3 className="font-display mt-3 text-xl font-semibold text-[var(--ink-primary)]">
                {topic.title}
              </h3>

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
    </section>
  );
}
