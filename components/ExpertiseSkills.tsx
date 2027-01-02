import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, BarChart3, Sparkles, Layers } from 'lucide-react';
import { SKILL_PILLARS, PROFICIENCY_METRICS } from '../constants';
import type { SkillPillar } from '../types';

const PILLAR_ICONS: Record<SkillPillar['icon'], React.FC<{ size?: number; className?: string }>> = {
  Megaphone,
  BarChart3,
  Sparkles,
  Layers,
};

export const ExpertiseSkills: React.FC = () => {
  return (
    <section
      id="expertise"
      className="py-16 sm:py-20 bg-canvas border-b border-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <p className="section-label mb-3">
              <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
              02 · Core Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              Performance Marketing, Analytics &amp; MarTech
            </h2>
          </div>
          <p className="text-sm sm:text-base text-secondary max-w-lg leading-relaxed">
            All 32 core capabilities organized across four clear pillars—built to connect paid media spend directly with measurable pipeline and bookings.
          </p>
        </div>

        {/* 4 Pillar Cards — All 32 Skills Visible (8 per pillar, zero truncation) */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {SKILL_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const isPrimary = idx < 2;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="surface-card p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          isPrimary ? 'bg-cobalt text-white' : 'bg-subtle text-ink'
                        }`}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-bold text-ink tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-xs font-mono uppercase tracking-[0.1em] text-muted mt-0.5">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-cobalt tabular-nums shrink-0 pt-1">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 pt-2" aria-label={`${pillar.title} skills`}>
                  {pillar.skills.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-canvas text-sm font-medium text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Clean Executive Proficiency Breakdown */}
        <div className="surface-card p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-ink tracking-tight">
                Capability Depth Summary
              </h3>
              <p className="text-sm text-secondary mt-1">
                Self-assessed hands-on proficiency across day-to-day campaign leadership and systems delivery.
              </p>
            </div>
            <span className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
              5 Core Domains
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
            {PROFICIENCY_METRICS.map((metric, idx) => (
              <div key={metric.name}>
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">{metric.name}</p>
                    <p className="text-xs text-muted mt-0.5">{metric.label}</p>
                  </div>
                  <span className="text-sm font-mono font-semibold text-ink tabular-nums shrink-0">
                    {metric.level}%
                  </span>
                </div>
                <div
                  className="h-2.5 w-full rounded-full bg-subtle overflow-hidden"
                  role="progressbar"
                  aria-label={metric.name}
                  aria-valuenow={metric.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: metric.level / 100 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full w-full origin-left rounded-full ${metric.barClass}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
