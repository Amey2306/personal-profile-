import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Workflow,
  Cpu,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { AI_WORKFLOWS } from '../constants';
import { AIWorkflowModule } from '../types';
import { AntigravityOrbit3D } from './AntigravityOrbit3D';
import { TiltCard3D } from './TiltCard3D';

const CATEGORIES: Array<'All' | AIWorkflowModule['category']> = [
  'All',
  'Antigravity',
  'Google AI Studio',
  'Automation',
];

const CATEGORY_ICON = {
  Antigravity: Sparkles,
  'Google AI Studio': Cpu,
  Automation: Workflow,
};

export const AILab: React.FC = () => {
  const [filter, setFilter] = useState<'All' | AIWorkflowModule['category']>('All');
  const filtered =
    filter === 'All'
      ? AI_WORKFLOWS
      : AI_WORKFLOWS.filter((w) => w.category === filter);
  const [selectedId, setSelectedId] = useState(AI_WORKFLOWS[0].id);

  const activeWorkflow =
    filtered.find((w) => w.id === selectedId) || filtered[0] || AI_WORKFLOWS[0];

  const handleFilterChange = (cat: 'All' | AIWorkflowModule['category']) => {
    setFilter(cat);
    const nextList =
      cat === 'All' ? AI_WORKFLOWS : AI_WORKFLOWS.filter((w) => w.category === cat);
    if (nextList.length > 0 && !nextList.some((w) => w.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="ailab" className="py-24 bg-canvas border-b border-line relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="eyebrow mb-4">
              <span className="w-8 h-[1.5px] bg-blue-700" />
              <span className="text-blue-700">AI &amp; Antigravity Lab</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-4">
              Building Faster with{' '}
              <span className="serif italic font-medium text-blue-700">
                Antigravity
              </span>{' '}
              &amp; AI Workflows
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Practical AI systems I use to ship dashboards, automate CRM pipelines,
              QA multi-channel campaigns, and prototype decision tools without waiting
              on long dev queues.
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-stone border border-line self-start lg:self-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleFilterChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Orbital Ecosystem Spotlight */}
        <div className="editorial-card overflow-hidden mb-10 bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/70 border-blue-200/60">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-mono uppercase tracking-[0.18em] mb-4">
                <Sparkles size={11} className="text-amber-300" />
                Featured · Google Antigravity Ecosystem
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
                From business question to live 3D web apps &amp; BI dashboards
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                I combine marketing &amp; analytics domain expertise with Antigravity agents
                to scaffold React/Vite interfaces, connect AI Studio prototypes, automate
                CRM lead routing, and verify responsive visuals end-to-end.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Agent Workflows', 'Rapid 3D UI', 'Live Browser QA', 'BI Prep'].map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-ink shadow-xs"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-4 pb-4 lg:p-6">
              <AntigravityOrbit3D />
            </div>
          </div>
        </div>

        {/* Interactive Module Selector + Blueprint Panel */}
        <div className="grid lg:grid-cols-[0.42fr_0.58fr] gap-6 items-start">
          <div className="space-y-3">
            {filtered.map((item) => {
              const Icon = CATEGORY_ICON[item.category];
              const isSelected = item.id === activeWorkflow.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-white border-blue-600 shadow-[0_10px_30px_-14px_rgba(29,78,216,0.35)] -translate-y-0.5'
                      : 'bg-white/70 border-line hover:bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? item.category === 'Antigravity'
                          ? 'bg-blue-600 text-white'
                          : item.category === 'Automation'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white'
                        : 'bg-stone text-muted'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-subtle">
                        {item.category}
                      </span>
                      {isSelected && (
                        <ArrowRight size={14} className="text-blue-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-sm font-bold text-ink leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted mt-1 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3D Tilt Blueprint Card */}
          <div className="group lg:sticky lg:top-24">
            <TiltCard3D intensity={5} className="editorial-card p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflow.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        activeWorkflow.category === 'Antigravity'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200/70'
                          : activeWorkflow.category === 'Automation'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : 'bg-stone text-ink border border-line'
                      }`}
                    >
                      <Layers size={12} />
                      {activeWorkflow.category}
                    </span>

                    {activeWorkflow.externalUrl && (
                      <a
                        href={activeWorkflow.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-ink transition-colors"
                      >
                        {activeWorkflow.externalLabel || 'Open External App'}
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
                    {activeWorkflow.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                    {activeWorkflow.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {activeWorkflow.stack.map((tech) => (
                      <span key={tech} className="chip-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mb-8">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle mb-4">
                      Workflow Blueprint
                    </h4>
                    <ol className="space-y-3">
                      {activeWorkflow.workflowSteps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3.5 p-3.5 rounded-xl bg-canvas border border-line"
                        >
                          <span className="font-mono text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded shrink-0 mt-0.5">
                            0{i + 1}
                          </span>
                          <span className="text-sm text-ink leading-snug">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200/70 px-5 py-4 flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                        Impact
                      </p>
                      <p className="text-sm font-medium text-ink mt-0.5">
                        {activeWorkflow.outcome}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </TiltCard3D>
          </div>
        </div>
      </div>
    </section>
  );
};
