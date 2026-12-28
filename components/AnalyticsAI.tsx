import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart2,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Database,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AI_WORKFLOWS, SKILLS } from '../constants';
import { AntigravityOrbit3D } from './AntigravityOrbit3D';

const TREND_DATA = [
  { month: 'Oct', search: 920, meta: 740, portals: 440 },
  { month: 'Nov', search: 1080, meta: 820, portals: 500 },
  { month: 'Dec', search: 1260, meta: 980, portals: 560 },
  { month: 'Jan', search: 1440, meta: 1120, portals: 640 },
  { month: 'Feb', search: 1555, meta: 1205, portals: 640 },
];

const CHANNEL_DATA = [
  { name: 'Google Search', value: 45, leads: '6,255', color: '#1d4ed8' },
  { name: 'Meta (FB/IG)', value: 35, leads: '4,865', color: '#0f1115' },
  { name: 'Property Portals', value: 15, leads: '2,085', color: '#64748b' },
  { name: 'Native / Other', value: 5, leads: '695', color: '#cbd5e1' },
];

const SPARK_ROI = [{ v: 310 }, { v: 340 }, { v: 335 }, { v: 380 }, { v: 410 }, { v: 450 }];
const SPARK_QUAL = [{ v: 24 }, { v: 27 }, { v: 26 }, { v: 30 }, { v: 33 }, { v: 35 }];
const MINI_PROJ = [{ v: 4 }, { v: 6 }, { v: 7 }, { v: 9 }, { v: 10 }];
const MINI_BOOK = [{ v: 58 }, { v: 74 }, { v: 88 }, { v: 108 }, { v: 125 }];

const CleanTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-line rounded-xl px-3.5 py-2.5 shadow-lg">
      {label && (
        <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted mb-1">
          {label}
        </p>
      )}
      {payload.map((entry: any, idx: number) => (
        <p key={idx} className="text-xs font-mono font-semibold text-ink flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color || entry.fill }}
          />
          <span className="font-sans font-normal text-secondary">{entry.name}:</span>
          {typeof entry.value === 'number'
            ? entry.value.toLocaleString('en-IN')
            : entry.value}
        </p>
      ))}
    </div>
  );
};

export const AnalyticsAI: React.FC = () => {
  const [tab, setTab] = useState<'dashboards' | 'ai'>('dashboards');
  const [selectedAiId, setSelectedAiId] = useState(AI_WORKFLOWS[0].id);

  // Funnel calculator
  const [budget, setBudget] = useState(60);
  const [cpl, setCpl] = useState(3500);
  const [l2w, setL2w] = useState(18);

  const leads = Math.round((budget * 100000) / Math.max(cpl, 1));
  const walkins = Math.round(leads * (l2w / 100));
  const bookings = Math.round(walkins * 0.14);

  const featuredWorkflows = AI_WORKFLOWS.slice(0, 4);
  const activeWorkflow =
    featuredWorkflows.find((w) => w.id === selectedAiId) || featuredWorkflows[0];

  return (
    <section id="analytics" className="py-20 sm:py-24 bg-white border-b border-line scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-3">
              <span className="w-6 h-px bg-cobalt" />
              03 · Intelligence
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              Analytics &amp; <span className="font-light text-muted">AI Systems</span>
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-canvas border border-line self-start">
            <button
              type="button"
              onClick={() => setTab('dashboards')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                tab === 'dashboards'
                  ? 'bg-ink text-white shadow-xs'
                  : 'text-secondary hover:text-ink'
              }`}
            >
              <BarChart2 size={13} />
              BI Dashboards
            </button>
            <button
              type="button"
              onClick={() => setTab('ai')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                tab === 'ai'
                  ? 'bg-ink text-white shadow-xs'
                  : 'text-secondary hover:text-ink'
              }`}
            >
              <Sparkles size={13} />
              AI &amp; Antigravity
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'dashboards' ? (
            <motion.div
              key="dashboards"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* 4 Monochromatic + Cobalt KPI Sparklines */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Campaign ROI', value: '450%', note: 'Sample portfolio', data: SPARK_ROI, type: 'area', color: '#1d4ed8' },
                  { label: 'Qualified Rate', value: '35%', note: '18–20% L2W', data: SPARK_QUAL, type: 'area', color: '#0f1115' },
                  { label: 'Active Projects', value: '10+', note: 'MMR & Pune', data: MINI_PROJ, type: 'bar', color: '#1d4ed8' },
                  { label: 'Bookings', value: '453', note: 'Sample CRM tally', data: MINI_BOOK, type: 'bar', color: '#0f1115' },
                ].map((k) => (
                  <div key={k.label} className="surface-card p-5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-muted mb-1">{k.label}</p>
                      <p className="text-2xl font-bold font-mono text-ink tracking-tight">
                        {k.value}
                      </p>
                      <p className="text-[10px] text-muted mt-0.5">{k.note}</p>
                    </div>
                    <div className="w-[68px] h-[38px] shrink-0 hidden sm:block">
                      <ResponsiveContainer width="100%" height="100%">
                        {k.type === 'area' ? (
                          <AreaChart data={k.data}>
                            <Area
                              type="monotone"
                              dataKey="v"
                              stroke={k.color}
                              strokeWidth={1.8}
                              fill={k.color}
                              fillOpacity={0.08}
                              isAnimationActive={false}
                            />
                          </AreaChart>
                        ) : (
                          <BarChart data={k.data}>
                            <Bar dataKey="v" fill={k.color} radius={[2, 2, 0, 0]} isAnimationActive={false} />
                          </BarChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 surface-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div>
                      <h3 className="text-sm font-semibold text-ink">
                        Lead Acquisition Trend
                      </h3>
                      <p className="text-xs text-muted">
                        Monthly channel velocity across Search, Meta &amp; Portals
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-muted">
                      <Database size={11} /> Sample data
                    </span>
                  </div>

                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={TREND_DATA} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ecece8" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#7c8290' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#7c8290' }} />
                        <Tooltip content={<CleanTooltip />} />
                        <Line type="monotone" dataKey="search" name="Google Search" stroke="#1d4ed8" strokeWidth={2.2} dot={{ r: 3 }} />
                        <Line type="monotone" dataKey="meta" name="Meta Ads" stroke="#0f1115" strokeWidth={2.2} dot={{ r: 3 }} />
                        <Line type="monotone" dataKey="portals" name="Portals" stroke="#94a3b8" strokeWidth={2} dot={{ r: 2.5 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 surface-card p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-ink">Channel Mix</h3>
                    <p className="text-xs text-muted">Blended lead share by source</p>
                  </div>

                  <div className="grid sm:grid-cols-2 items-center gap-4 my-2">
                    <div className="relative h-[180px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={CHANNEL_DATA}
                            cx="50%"
                            cy="50%"
                            innerRadius={54}
                            outerRadius={76}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                          >
                            {CHANNEL_DATA.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<CleanTooltip />} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-base font-bold font-mono text-ink">13.9k+</span>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-muted">Leads</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {CHANNEL_DATA.map((c) => (
                        <div key={c.name} className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-2 text-secondary">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                            {c.name}
                          </span>
                          <span className="font-mono font-semibold text-ink">{c.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Interactive Funnel Estimator */}
              <div className="surface-card p-6 bg-canvas/70">
                <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 items-center">
                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <div className="flex justify-between text-[11px] font-medium mb-1.5">
                        <span className="text-secondary">Budget</span>
                        <span className="font-mono font-semibold text-ink">₹{budget}L</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={250}
                        step={5}
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="w-full accent-cobalt cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-medium mb-1.5">
                        <span className="text-secondary">Target CPL</span>
                        <span className="font-mono font-semibold text-ink">₹{cpl.toLocaleString('en-IN')}</span>
                      </div>
                      <input
                        type="range"
                        min={1500}
                        max={7000}
                        step={100}
                        value={cpl}
                        onChange={(e) => setCpl(Number(e.target.value))}
                        className="w-full accent-cobalt cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-medium mb-1.5">
                        <span className="text-secondary">L2W %</span>
                        <span className="font-mono font-semibold text-ink">{l2w}%</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={30}
                        step={1}
                        value={l2w}
                        onChange={(e) => setL2w(Number(e.target.value))}
                        className="w-full accent-cobalt cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 lg:border-l lg:border-line lg:pl-6">
                    <div>
                      <p className="text-[10px] font-mono uppercase text-muted">Leads</p>
                      <p className="text-lg font-bold font-mono text-ink">{leads.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-muted">Walk-ins</p>
                      <p className="text-lg font-bold font-mono text-cobalt">{walkins.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-muted">Bookings</p>
                      <p className="text-lg font-bold font-mono text-ink">{bookings.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-[0.95fr_1.05fr] gap-5 items-stretch"
            >
              <div className="surface-card p-6 bg-canvas/60 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-cobalt mb-1">
                    Google Antigravity Stack
                  </p>
                  <h3 className="text-xl font-bold text-ink tracking-tight mb-2">
                    Agentic workflows built for marketing ops
                  </h3>
                  <p className="text-xs text-secondary leading-relaxed">
                    Using Antigravity, Gemini AI Studio, N8N, and BI tools to turn raw campaign exports into live web apps, QA reports, and automated CRM pipelines.
                  </p>
                </div>
                <AntigravityOrbit3D />
              </div>

              <div className="surface-card p-6 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {featuredWorkflows.map((wf) => (
                    <button
                      key={wf.id}
                      type="button"
                      onClick={() => setSelectedAiId(wf.id)}
                      className={`text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                        wf.id === activeWorkflow.id
                          ? 'bg-ink text-white border-ink'
                          : 'bg-canvas text-ink border-line hover:border-ink/25'
                      }`}
                    >
                      <span className={`block text-[9px] font-mono uppercase tracking-wider mb-1 ${wf.id === activeWorkflow.id ? 'text-blue-300' : 'text-muted'}`}>
                        {wf.category}
                      </span>
                      <span className="font-medium leading-snug line-clamp-2">
                        {wf.title}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="pt-4 border-t border-line flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h4 className="text-base font-semibold text-ink">
                        {activeWorkflow.title}
                      </h4>
                      {activeWorkflow.externalUrl && (
                        <a
                          href={activeWorkflow.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-cobalt hover:underline shrink-0"
                        >
                          Open <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-secondary leading-relaxed mb-4">
                      {activeWorkflow.summary}
                    </p>
                    <ol className="space-y-2 mb-4">
                      {activeWorkflow.workflowSteps.slice(0, 3).map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5 text-xs text-ink">
                          <span className="font-mono text-[10px] font-semibold text-cobalt pt-0.5">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-ink bg-cobalt-soft border border-cobalt/15 rounded-xl px-4 py-2.5">
                    <CheckCircle2 size={14} className="text-cobalt shrink-0" />
                    <span>{activeWorkflow.outcome}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Single-Row Capabilities Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-10 border-t border-line">
          {SKILLS.map((cat) => (
            <div key={cat.title}>
              <p className="text-xs font-semibold text-ink mb-2.5 flex items-center gap-1.5">
                <ArrowRight size={12} className="text-cobalt" />
                {cat.title}
              </p>
              <p className="text-xs text-secondary leading-relaxed">
                {cat.skills.slice(0, 6).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
