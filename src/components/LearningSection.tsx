import { motion } from 'motion/react';
import { LEARNING_TOPICS } from '../data/about';
import { SectionHeading } from './ui/SectionHeading';

export function LearningSection() {
  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="relative border-t border-slate-800/70 bg-[#080D18] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div id="learning-heading">
          <SectionHeading
            index="05"
            eyebrow="Continuous Exploration"
            packetHeader="Header H6 · Ongoing Learning"
            title="Ongoing learning & future directions."
            description="Areas I am actively studying to deepen my grasp of intelligent wireless networks, cloud-native systems, and reliable generative AI software."
            accentColor="#22D3EE"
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
              className="flex flex-col rounded-xl border border-slate-800/80 bg-[#101B2C]/75 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4 text-xs">
                <span
                  className="font-mono tabular-nums"
                  style={{ color: topic.accentColor }}
                >
                  {topic.index}
                </span>
                <span className="text-slate-400">{topic.domain}</span>
              </div>

              <h3 className="font-display mt-3 text-xl font-semibold text-[#F8FAFC]">
                {topic.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {topic.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-800/75 pt-4 text-xs text-slate-300">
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
