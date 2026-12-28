import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROJECTS, EXPERIENCE } from '../constants';
import { TiltCard3D } from './TiltCard3D';

const CATEGORIES = [
  'All',
  'Godrej Properties',
  'Mahindra Lifespaces',
  'Plotted & MMR',
] as const;

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const realEstateProjects = PROJECTS.filter((p) => p.category !== 'AI & SaaS');

  const filtered =
    activeCategory === 'All'
      ? realEstateProjects
      : realEstateProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-canvas border-b border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-3">
              <span className="w-6 h-px bg-cobalt" />
              01 · Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              Portfolio <span className="font-light text-muted">Projects</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-ink text-white border-ink'
                    : 'bg-white text-secondary border-line hover:border-ink/25 hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, delay: idx * 0.03 }}
                className="group h-full"
              >
                <TiltCard3D intensity={5} className="surface-card surface-card-hover overflow-hidden flex flex-col h-full">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.location}`}
                      loading="lazy"
                      onError={(e) => {
                        if (e.currentTarget.src !== project.fallbackImage) {
                          e.currentTarget.src = project.fallbackImage;
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted mb-2">
                      <span className="truncate">{project.developer}</span>
                      <span className="text-cobalt font-medium shrink-0">{project.impact}</span>
                    </div>

                    <h3 className="text-base font-semibold text-ink tracking-tight mb-1">
                      {project.title}
                    </h3>

                    <p className="inline-flex items-center gap-1 text-xs text-muted mb-3">
                      <MapPin size={11} className="shrink-0" />
                      {project.location}
                    </p>

                    <p className="text-xs text-secondary leading-relaxed flex-1 mb-4">
                      {project.description}
                    </p>

                    <div className="flex items-center justify-between pt-3.5 border-t border-line">
                      <span className="pill-meta">{project.tags[0]}</span>
                      {project.officialUrl ? (
                        <a
                          href={project.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-cobalt transition-colors"
                        >
                          Official <ArrowUpRight size={13} />
                        </a>
                      ) : (
                        <a
                          href={project.link}
                          className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-cobalt transition-colors"
                        >
                          Explore <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Compact Career Strip — keeps total page tight */}
        <div id="career" className="mt-20 pt-14 border-t border-line scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="section-label mb-2">
                <span className="w-6 h-px bg-cobalt" />
                02 · Career
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-[-0.03em]">
                Experience <span className="font-light text-muted">Timeline</span>
              </h3>
            </div>
            <p className="text-xs text-muted max-w-sm">
              7+ years across real-estate growth, SaaS sales, and digital leadership in Mumbai.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {EXPERIENCE.slice(0, 4).map((exp) => (
              <div
                key={exp.id}
                className="surface-card p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-ink">{exp.company}</h4>
                    <p className="text-xs text-cobalt font-medium mt-0.5">{exp.role}</p>
                  </div>
                  <span className="text-[10px] font-mono text-muted whitespace-nowrap shrink-0 pt-0.5">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  {exp.highlights[0] || exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
