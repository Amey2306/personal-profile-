import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Target,
  ChevronDown,
  Info,
} from 'lucide-react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';

export const Projects: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(PROJECTS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  const getImageSrc = (project: Project) =>
    failedImages[project.id] ? project.fallbackImage : project.image;

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % PROJECTS.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = PROJECTS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const nextProject = PROJECTS[nextIdx];
      setSelectedId(nextProject.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 bg-surface border-b border-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <p className="section-label mb-2.5">
              <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
              01 · Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              Featured Real-Estate Projects
            </h2>
          </div>
          <p className="text-sm sm:text-base text-secondary max-w-lg leading-relaxed">
            Six flagship launches and regional portfolios across Mumbai, Navi Mumbai, MMR plotted corridors, and Pune—select any project to inspect its visual showcase, goals, and outcomes.
          </p>
        </div>

        {/* DESKTOP (>= xl): Vertical Project List + Sticky 50/50 Split Showcase */}
        <div className="hidden xl:grid xl:grid-cols-[316px_1fr] gap-6 items-start">
          {/* Left: Vertical Elevated List */}
          <div
            role="tablist"
            aria-label="Real estate projects"
            aria-orientation="vertical"
            className="flex flex-col gap-3"
          >
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`project-tab-${project.id}`}
                  aria-selected={isSelected}
                  aria-controls={`project-panel-${project.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(project.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative w-full text-left rounded-2xl border px-4 py-4 transition-all duration-200 cursor-pointer focus-cobalt overflow-hidden ${
                    isSelected
                      ? 'bg-canvas border-cobalt/40 shadow-elevated'
                      : 'bg-surface border-line hover:border-line-strong hover:bg-canvas/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-project-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      aria-hidden="true"
                      className="absolute left-0 inset-y-2.5 w-1 rounded-r-full bg-cobalt"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted min-w-0">
                      <span className={isSelected ? 'text-cobalt' : 'text-muted'}>
                        {project.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans font-medium text-secondary truncate">
                        {project.developer}
                      </span>
                    </span>
                    {project.isSample && (
                      <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full bg-subtle text-muted shrink-0">
                        Sample
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      className={`text-sm font-display font-bold tracking-tight truncate transition-colors ${
                        isSelected ? 'text-ink' : 'text-ink/90'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-cobalt tabular-nums shrink-0">
                      {project.primaryMetric}
                    </span>
                  </div>

                  <p className="inline-flex items-center gap-1 text-xs text-muted mt-1">
                    <MapPin size={12} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Showcase Panel — Architectural Image / Goals & Achievements */}
          <div className="xl:sticky xl:top-20 xl:self-start">
            <motion.article
              key={activeProject.id}
              role="tabpanel"
              id={`project-panel-${activeProject.id}`}
              aria-labelledby={`project-tab-${activeProject.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-surface border border-line rounded-2xl shadow-elevated overflow-hidden grid xl:grid-cols-[44%_56%]"
            >
              {/* Half 1: High-res Architectural Image */}
              <div className="relative bg-subtle min-h-[560px] overflow-hidden">
                <img
                  src={getImageSrc(activeProject)}
                  alt={`${activeProject.title} — ${activeProject.location}`}
                  decoding="async"
                  onError={() => markImageFailed(activeProject.id)}
                  className={`w-full h-full absolute inset-0 object-cover ${
                    activeProject.imagePosition ?? 'object-center'
                  }`}
                />
                {/* Strong bottom gradient scrim solely behind image caption for WCAG AA readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink/95 via-ink/70 via-55% to-transparent"
                />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-surface/95 text-xs font-mono font-semibold text-ink shadow-card">
                    {activeProject.indexLabel} / 0{PROJECTS.length}
                  </span>
                  {activeProject.isSample && (
                    <span className="px-2.5 py-1 rounded-full bg-surface/95 text-xs font-medium text-secondary shadow-card">
                      Sample Figures
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-0.5">
                    {activeProject.developer}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight leading-tight text-white">
                    {activeProject.title}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs text-white mt-1">
                    <MapPin size={13} aria-hidden="true" className="shrink-0" />
                    {activeProject.location}
                  </p>
                </div>
              </div>

              {/* Half 2: Achievements & Goals Achieved */}
              <div className="p-5 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-cobalt font-semibold mb-1">
                      {activeProject.timeline}
                    </p>
                    <p className="text-sm text-secondary leading-snug">
                      {activeProject.summary}
                    </p>
                  </div>

                  {/* 2×2 Metrics Grid (clean borderless subtle blocks to avoid over-nesting) */}
                  <div className="grid grid-cols-2 gap-2">
                    {activeProject.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl bg-canvas px-3 py-2">
                        <p className="text-xs font-medium text-muted leading-tight">
                          {metric.label}
                        </p>
                        <p className="text-base font-display font-bold text-ink tabular-nums mt-0.5 leading-tight">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {activeProject.isSample && activeProject.sampleNote && (
                    <p className="flex items-start gap-1.5 text-xs text-muted leading-snug bg-cobalt-soft/75 rounded-lg px-2.5 py-1.5">
                      <Info size={13} className="text-cobalt shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{activeProject.sampleNote}</span>
                    </p>
                  )}

                  {/* Goals */}
                  <div>
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-ink mb-1.5">
                      <Target size={13} className="text-cobalt" aria-hidden="true" />
                      Project Goals
                    </h4>
                    <ul className="space-y-1">
                      {activeProject.goals.map((goal) => (
                        <li
                          key={goal}
                          className="flex items-start gap-2 text-sm text-secondary leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"
                          />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-ink mb-1.5">
                      <CheckCircle2 size={13} className="text-cobalt" aria-hidden="true" />
                      Goals Achieved
                    </h4>
                    <ul className="space-y-1">
                      {activeProject.achievements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink leading-snug"
                        >
                          <CheckCircle2
                            size={14}
                            className="text-cobalt shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Tags + Official URL */}
                <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((tag) => (
                      <span key={tag} className="pill-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {activeProject.officialUrl && (
                    <a
                      href={activeProject.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:text-cobalt-hover transition-colors focus-cobalt rounded-md"
                    >
                      Official Project
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          </div>
        </div>

        {/* MOBILE & TABLET (< xl): Vertical Elevated Expandable Accordion Cards */}
        <div className="xl:hidden space-y-3.5">
          {PROJECTS.map((project) => {
            const isOpen = expandedMobileId === project.id;
            return (
              <div
                key={project.id}
                className={`rounded-2xl border bg-surface overflow-hidden transition-shadow duration-200 ${
                  isOpen ? 'border-cobalt/40 shadow-elevated' : 'border-line shadow-card'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-project-body-${project.id}`}
                  onClick={() => setExpandedMobileId(isOpen ? null : project.id)}
                  className="w-full min-h-[72px] px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer focus-cobalt"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
                      <span className={isOpen ? 'text-cobalt font-semibold' : ''}>
                        {project.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans text-secondary truncate">{project.developer}</span>
                      {project.isSample && (
                        <span className="px-2 py-0.5 rounded-full bg-subtle text-muted text-xs shrink-0">
                          Sample
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-display font-semibold text-ink tracking-tight truncate">
                      {project.title}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs text-muted mt-0.5">
                      <MapPin size={12} aria-hidden="true" className="shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p className="text-sm font-mono font-semibold text-cobalt tabular-nums">
                        {project.primaryMetric}
                      </p>
                      <p className="text-xs text-muted hidden sm:block">
                        {project.primaryMetricLabel}
                      </p>
                    </div>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`text-secondary transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cobalt' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mobile-project-body-${project.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-line"
                    >
                      <div className="relative aspect-[16/10] w-full bg-subtle overflow-hidden">
                        <img
                          src={getImageSrc(project)}
                          alt={`${project.title} — ${project.location}`}
                          loading="lazy"
                          decoding="async"
                          onError={() => markImageFailed(project.id)}
                          className={`w-full h-full object-cover ${
                            project.imagePosition ?? 'object-center'
                          }`}
                        />
                        {project.isSample && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface/95 text-xs font-medium text-secondary shadow-card">
                            Sample Figures
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-5">
                        <p className="text-sm text-secondary leading-relaxed">{project.summary}</p>

                        <div className="grid grid-cols-2 gap-2.5">
                          {project.metrics.map((metric) => (
                            <div key={metric.label} className="rounded-xl bg-canvas px-3 py-2.5">
                              <p className="text-xs text-muted">{metric.label}</p>
                              <p className="text-base font-display font-bold text-ink tabular-nums mt-0.5">
                                {metric.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        {project.isSample && project.sampleNote && (
                          <p className="flex items-start gap-2 text-xs text-muted leading-relaxed bg-cobalt-soft/70 rounded-xl px-3.5 py-2.5">
                            <Info size={14} className="text-cobalt shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{project.sampleNote}</span>
                          </p>
                        )}

                        <div>
                          <h4 className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-ink mb-2">
                            <Target size={14} className="text-cobalt" aria-hidden="true" />
                            Project Goals
                          </h4>
                          <ul className="space-y-1.5">
                            {project.goals.map((goal) => (
                              <li
                                key={goal}
                                className="flex items-start gap-2 text-sm text-secondary leading-snug"
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"
                                />
                                <span>{goal}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-ink mb-2">
                            <CheckCircle2 size={14} className="text-cobalt" aria-hidden="true" />
                            Goals Achieved
                          </h4>
                          <ul className="space-y-1.5">
                            {project.achievements.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-ink leading-snug"
                              >
                                <CheckCircle2
                                  size={15}
                                  className="text-cobalt shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span key={tag} className="pill-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                          {project.officialUrl && (
                            <a
                              href={project.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 min-h-[44px] px-1 text-sm font-semibold text-cobalt hover:text-cobalt-hover focus-cobalt rounded-md"
                            >
                              Official Project
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
