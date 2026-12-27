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
    <section id="ailab" className="py-24 bg-canvas border-b border-line relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="eyebrow mb-4">
              <span className="w-8 h-[1.5px] bg-amber-deep" />
              <span>AI &amp; Antigravity Lab</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-4">
              Building Faster with{' '}
              <span className="serif italic font-medium text-amber-deep">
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
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Antigravity Spotlight Strip */}
        <div className="editorial-card p-6 sm:p-8 mb-8 bg-gradient-to-r from-amber-soft/50 via-surface to-teal-soft/50 border-amber-deep/15">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-12 h-12 rounded-2xl bg-ink text-canvas flex items-center justify-center shrink-0">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-deep mb-1">
                  Featured Workflow · Google Antigravity
                </p>
                <h3 className="text-xl font-bold text-ink mb-1.5">
                  From business question to working web app &amp; dashboard in one flow
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  I pair marketing &amp; analytics domain context with Antigravity agents
                  to scaffold React/Vite interfaces, refactor reporting pipelines,
                  validate visual layouts, and turn raw campaign spreadsheets into
                  interactive tools stakeholders can click through.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {['Agent Workflows', 'Rapid UI', 'Live QA', 'BI Prep'].map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1.5 rounded-full bg-surface border border-line text-[11px] font-semibold text-ink"
                >
                  {chip}
                </span>
              ))}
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
                      ? 'bg-surface border-ink shadow-md'
                      : 'bg-surface/60 border-line hover:bg-surface hover:border-ink/25'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? item.category === 'Antigravity'
                          ? 'bg-amber-soft text-amber-deep'
                          : item.category === 'Automation'
                          ? 'bg-teal-soft text-teal-deep'
                          : 'bg-ink text-canvas'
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
                        <ArrowRight size={14} className="text-amber-deep shrink-0" />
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

          {/* Detail Blueprint Card */}
          <div className="editorial-card p-8 sm:p-10 lg:sticky lg:top-24">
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
                        ? 'bg-amber-soft text-amber-deep'
                        : activeWorkflow.category === 'Automation'
                        ? 'bg-teal-soft text-teal-deep'
                        : 'bg-stone text-ink'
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-deep hover:text-ink transition-colors"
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
                        <span className="font-mono text-xs font-semibold text-amber-deep bg-amber-soft px-2 py-0.5 rounded shrink-0 mt-0.5">
                          0{i + 1}
                        </span>
                        <span className="text-sm text-ink leading-snug">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl bg-teal-soft/70 border border-teal-deep/15 px-5 py-4 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-teal-deep shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-deep">
                      Impact
                    </p>
                    <p className="text-sm font-medium text-ink mt-0.5">
                      {activeWorkflow.outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
