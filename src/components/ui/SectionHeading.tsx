import { motion } from 'motion/react';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  accentColor?: string;
  packetHeader?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  accentColor = 'var(--accent-teal)',
  packetHeader,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl"
    >
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--ink-secondary)]">
        <span
          className="font-mono font-semibold tabular-nums"
          style={{ color: accentColor }}
        >
          {index}
        </span>
        <span
          className="h-px w-6 bg-[var(--border-strong)]"
          aria-hidden="true"
        />
        <span className="tracking-wide">{eyebrow}</span>
        {packetHeader && (
          <>
            <span className="text-[var(--ink-muted)]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              {packetHeader}
            </span>
          </>
        )}
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
        {title}
      </h2>

      <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base">
        {description}
      </p>
    </motion.div>
  );
}
