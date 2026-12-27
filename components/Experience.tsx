import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Check } from 'lucide-react';
import { EXPERIENCE } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 bg-canvas border-b border-line relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <div className="eyebrow mb-4">
            <span className="w-8 h-[1.5px] bg-amber-deep" />
            <span>Career Path</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-4">
            Professional <span className="serif italic font-medium text-amber-deep">Journey</span>
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Progression across real estate digital growth, SaaS sales, CRM ops,
            and full-funnel marketing leadership in Mumbai.
          </p>
        </div>

        <div className="relative space-y-6 max-w-5xl">
          <div className="hidden md:block absolute left-[19px] top-4 bottom-4 w-px bg-line" />

          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="relative md:pl-14"
            >
              <div
                className={`hidden md:flex absolute left-0 top-7 w-10 h-10 rounded-full border-2 items-center justify-center font-mono text-xs font-bold z-10 ${
                  index === 0
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-surface text-amber-deep border-amber-deep/40'
                }`}
              >
                0{index + 1}
              </div>

              <div className="editorial-card editorial-card-hover p-7 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-ink tracking-tight">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-medium text-amber-deep mt-0.5">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone border border-line text-xs font-mono text-ink">
                      <Calendar size={12} className="text-amber-deep" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-canvas border border-line text-xs text-muted">
                        <MapPin size={11} className="text-teal-deep" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed mb-5">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 && (
                  <ul className="grid sm:grid-cols-2 gap-2.5 mb-5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs text-ink leading-relaxed"
                      >
                        <Check
                          size={14}
                          className="text-teal-deep shrink-0 mt-0.5"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="chip-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};