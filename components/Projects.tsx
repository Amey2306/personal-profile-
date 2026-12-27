import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';

const CATEGORIES = [
  'All',
  'Godrej Properties',
  'Mahindra Lifespaces',
  'Plotted & MMR',
  'AI & SaaS',
] as const;

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-stone/55 border-b border-line relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="eyebrow-teal mb-4">
              <span className="w-8 h-[1.5px] bg-teal-deep" />
              <span>Portfolio Showcase</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-3">
              Featured <span className="serif italic font-medium text-teal-deep">Projects</span>
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Real-estate launches, sustenance portfolios, and MMR plotted developments
              across Godrej Properties and Mahindra Lifespaces—plus AI &amp; SaaS work.
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-surface border border-line self-start lg:self-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-ink text-canvas shadow-sm'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="editorial-card editorial-card-hover overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== project.fallbackImage) {
                        e.currentTarget.src = project.fallbackImage;
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-line text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                    {project.developer}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-[11px] text-subtle font-medium mb-2">
                    <MapPin size={12} className="text-teal-deep shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-lg font-bold text-ink tracking-tight leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <span className="inline-flex self-start px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/70 font-mono text-[11px] font-semibold mb-3">
                    {project.impact}
                  </span>

                  <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="chip-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {project.officialUrl && (
                        <a
                          href={project.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-deep hover:text-ink transition-colors"
                          title={`Official page for ${project.title}`}
                        >
                          Official <ExternalLink size={12} />
                        </a>
                      )}
                      <a
                        href={project.link}
                        className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-ink hover:text-amber-deep transition-colors"
                      >
                        Details <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
