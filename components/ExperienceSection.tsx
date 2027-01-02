import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../constants';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-canvas border-b border-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <p className="section-label mb-3">
              <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
              04 · Career
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              Experience Timeline
            </h2>
          </div>
          <p className="text-sm sm:text-base text-secondary max-w-lg leading-relaxed">
            Progression across real-estate digital leadership, multi-launch budgeting, PropTech acquisition, and B2B SaaS growth in Mumbai.
          </p>
        </div>

        {/* All 5 Roles — Complete Highlights */}
        <ol className="relative space-y-5 before:content-[''] before:hidden sm:before:block before:absolute before:left-[15px] before:top-6 before:bottom-6 before:w-px before:bg-line-strong">
          {EXPERIENCE.map((exp, idx) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="relative sm:pl-12"
            >
              <span
                aria-hidden="true"
                className={`hidden sm:flex absolute left-0 top-6 w-8 h-8 rounded-full border items-center justify-center text-xs font-mono font-semibold ${
                  idx === 0
                    ? 'bg-cobalt border-cobalt text-white'
                    : 'bg-surface border-line-strong text-ink'
                }`}
              >
                0{idx + 1}
              </span>

              <article className="surface-card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-display font-bold text-ink tracking-tight">
                      {exp.company}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-cobalt mt-0.5">
                      {exp.role}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <p className="text-xs font-mono font-semibold text-ink tabular-nums">
                      {exp.period}
                    </p>
                    {exp.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-muted mt-1 sm:justify-end">
                        <MapPin size={12} aria-hidden="true" />
                        {exp.location}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-sm text-secondary leading-relaxed mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-ink leading-snug"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-cobalt shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-line">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>

        {/* Compact Education Strip */}
        <div className="mt-10 pt-10 border-t border-line">
          <div className="flex items-center gap-2.5 mb-5">
            <GraduationCap size={18} className="text-cobalt" aria-hidden="true" />
            <h3 className="text-lg font-display font-bold text-ink tracking-tight">
              Education
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="surface-card px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{edu.institution}</p>
                  <p className="text-sm text-secondary mt-0.5">{edu.degree}</p>
                </div>
                <span className="text-xs font-mono font-semibold text-muted tabular-nums shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
