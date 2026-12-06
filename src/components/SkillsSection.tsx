import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/skills';
import { NETWORK_LAYERS } from '../data/networkLayers';
import type { NetworkLayerId } from '../types/portfolio';
import { SectionHeading } from './ui/SectionHeading';

export function SkillsSection() {
  const [layerFilter, setLayerFilter] = useState<NetworkLayerId | 'all'>('all');

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-slate-800/70 bg-[#0B1220] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div id="skills-heading">
            <SectionHeading
              index="04"
              eyebrow="Skills · Systems & Infrastructure"
              packetHeader="Header H5 · Tech Stack"
              title="Technical capabilities across the stack."
              description="Organized by engineering domain and mapped to the four conceptual layers of my background — represented by practical context rather than arbitrary percentages."
              accentColor="#60A5FA"
            />
          </div>

          {/* Interactive Conceptual Layer Filter */}
          <div
            role="tablist"
            aria-label="Highlight skills by conceptual layer"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#101B2C] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={layerFilter === 'all'}
              onClick={() => setLayerFilter('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                layerFilter === 'all'
                  ? 'bg-[#1A2B45] text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              All Layers
            </button>
            {NETWORK_LAYERS.map((layer) => {
              const active = layerFilter === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLayerFilter(layer.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1A2B45] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: layer.color }}
                    aria-hidden="true"
                  />
                  <span>{layer.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured Capability Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isDimmed =
              layerFilter !== 'all' && category.linkedLayer !== layerFilter;
            const linkedLayerObj = NETWORK_LAYERS.find(
              (l) => l.id === category.linkedLayer
            );

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex flex-col rounded-xl border bg-[#111C2D] p-6 transition-all duration-200 ${
                  isDimmed
                    ? 'border-slate-800/50 opacity-45'
                    : 'border-slate-800/90 opacity-100'
                } ${idx === 3 ? 'lg:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: category.accentColor }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                      {category.title}
                    </h3>
                  </div>

                  {linkedLayerObj && (
                    <span className="font-mono text-[11px] text-slate-500">
                      Layer {linkedLayerObj.index}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {category.context}
                </p>

                <dl
                  className={`mt-5 grid gap-3.5 ${
                    idx === 3 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="border-t border-slate-800/60 pt-3"
                    >
                      <dt className="font-mono text-sm font-medium text-[#F8FAFC]">
                        {item.name}
                      </dt>
                      <dd className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
