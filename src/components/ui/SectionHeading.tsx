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
  accentColor = '#22D3EE',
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
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#94A3B8]">
        <span
          className="font-mono tabular-nums"
          style={{ color: accentColor }}
        >
          {index}
        </span>
        <span className="h-px w-6 bg-slate-700" aria-hidden="true" />
        <span className="tracking-wide">{eyebrow}</span>
        {packetHeader && (
          <>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {packetHeader}
            </span>
          </>
        )}
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
        {title}
      </h2>

      <p className="mt-3.5 text-[15px] leading-relaxed text-[#94A3B8] sm:text-base">
        {description}
      </p>
    </motion.div>
  );
}
