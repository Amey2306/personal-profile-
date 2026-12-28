import React from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  Activity,
  Zap,
  PieChart,
  Search,
  Target,
  BarChart3,
  Rocket,
} from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';

const PILLARS = [
  {
    icon: Layers,
    eyebrow: 'Scale & Volume',
    stat: '10+',
    unit: 'Active Projects',
    desc: 'Running simultaneous launches and sustenance cycles without losing precision—built around repeatable checklists and clean ownership.',
    tags: ['Concurrent Ops', 'Launch Readiness'],
    accent: 'blue' as const,
  },
  {
    icon: Activity,
    eyebrow: 'Resilience',
    stat: '100%',
    unit: 'Target Focus',
    desc: 'A pragmatic, never-give-up mindset. When conventional channels plateau, I test creative, funnel, and automation workarounds backed by data.',
    tags: ['Rapid Iteration', 'Problem Solving'],
    accent: 'emerald' as const,
  },
  {
    icon: Zap,
    eyebrow: 'MarTech & AI Architecture',
    stat: 'AI-First',
    unit: 'Workflow Stack',
    desc: 'Bridging marketing and technology using Google Antigravity, AI Studio, N8N, Make.com, and Power Apps to remove repetitive manual bottlenecks.',
    tags: ['Antigravity', 'N8N', 'Salesforce', 'HubSpot'],
    accent: 'amber' as const,
  },
  {
    icon: PieChart,
    eyebrow: 'Decision Intelligence',
    stat: 'BI-Driven',
    unit: 'Reporting',
    desc: 'Turning raw ad and CRM exports into clear Power BI, Tableau, and Looker Studio dashboards so budget shifts happen fast and confidently.',
    tags: ['Power BI', 'Tableau', 'GA4', 'Excel Macros'],
    accent: 'emerald' as const,
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Search,
    title: 'Discovery',
    desc: 'Audit micro-market demand, competitor positioning, and existing funnel leakage.',
  },
  {
    num: '02',
    icon: Target,
    title: 'Strategy & Stack',
    desc: 'Map channel mix, KPI targets, CRM routing, and AI workflows before launch.',
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Execution & BI',
    desc: 'Deploy campaigns with live dashboards tracking CPL, L2W, and booking velocity.',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Scale & Automate',
    desc: 'Double down on winning cohorts and automate reporting and lead follow-up.',
  },
];

export const Approach: React.FC = () => {
  return (
    <section
      id="approach"
      className="py-24 bg-canvas border-b border-line relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <div className="eyebrow mb-4">
            <span className="w-8 h-[1.5px] bg-amber-deep" />
            <span>Methodology</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08] mb-5">
            Strategic <span className="serif italic font-medium text-blue-700">Philosophy</span>{' '}
            &amp; Marketing Engineering
          </h2>
          <p className="text-base sm:text-lg text-muted leading-relaxed text-balance">
            Combining paid media discipline, executive analytics, and AI-powered
            automation to turn marketing spend into measurable revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.eyebrow}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group"
            >
              <TiltCard3D
                intensity={7}
                className="editorial-card editorial-card-hover p-8 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div
                      style={{ transform: 'translateZ(20px)' }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
                        item.accent === 'emerald'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : item.accent === 'blue'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200/70'
                          : 'bg-amber-soft text-amber-deep border border-amber-200/70'
                      }`}
                    >
                      <item.icon size={22} strokeWidth={1.75} />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                      {item.eyebrow}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2.5 mb-3">
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                      {item.stat}
                    </span>
                    <span
                      className={`serif italic text-lg ${
                        item.accent === 'emerald'
                          ? 'text-emerald-700'
                          : item.accent === 'blue'
                          ? 'text-blue-700'
                          : 'text-amber-deep'
                      }`}
                    >
                      {item.unit}
                    </span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="chip-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Process Bar */}
        <div className="editorial-card p-8 sm:p-10 bg-white">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/70 px-2.5 py-1 rounded-md">
                    {step.num}
                  </span>
                  <step.icon size={16} className="text-emerald-600" />
                </div>
                <h3 className="text-base font-bold text-ink mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};