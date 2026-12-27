import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, BarChart3, TrendingUp, Sparkles, Cpu } from 'lucide-react';
import { SKILLS, PROFICIENCY_METRICS } from '../constants';

const ICON_MAP = {
  Megaphone,
  BarChart: BarChart3,
  TrendingUp,
  Sparkles,
};

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-stone/55 border-b border-line relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <div className="eyebrow-teal mb-4">
            <span className="w-8 h-[1.5px] bg-teal-deep" />
            <span>Capabilities</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-4">
            Technical <span className="serif italic font-medium text-teal-deep">Proficiency</span>{' '}
            &amp; Tooling
          </h2>
          <p className="text-base text-muted leading-relaxed">
            A balanced stack spanning paid acquisition, data analytics, executive
            dashboards, CRM ops, and AI-assisted building with Google Antigravity.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
          {/* 4 Domain Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {SKILLS.map((category, idx) => {
              const Icon = ICON_MAP[category.icon];
              const badgeStyle =
                category.accent === 'teal'
                  ? 'bg-teal-soft text-teal-deep'
                  : category.accent === 'amber'
                  ? 'bg-amber-soft text-amber-deep'
                  : 'bg-ink text-canvas';

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="editorial-card editorial-card-hover p-7"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${badgeStyle}`}
                    >
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink leading-tight">
                        {category.title}
                      </h3>
                      <p className="text-xs text-subtle mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-canvas border border-line text-xs font-medium text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Proficiency Bars (Explicit static Tailwind classes so every bar renders!) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="editorial-card p-8 lg:sticky lg:top-24"
          >
            <div className="flex items-center gap-3 mb-7 pb-5 border-b border-line">
              <div className="w-10 h-10 rounded-xl bg-teal-soft text-teal-deep flex items-center justify-center">
                <Cpu size={18} />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">
                  Core Strengths Snapshot
                </h3>
                <p className="text-xs text-subtle">
                  Relative hands-on mastery across disciplines
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {PROFICIENCY_METRICS.map((metric, idx) => (
                <div key={metric.name}>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold text-ink">
                      {metric.name}
                    </span>
                    <span className="text-xs font-mono font-semibold text-muted">
                      {metric.level}%
                    </span>
                  </div>
                  <p className="text-[11px] text-subtle mb-2.5">{metric.label}</p>
                  <div className="h-2.5 w-full rounded-full bg-stone overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.level}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`h-full rounded-full ${metric.colorClass}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};