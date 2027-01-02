import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  ExternalLink,
  CheckCircle2,
  SlidersHorizontal,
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
import {
  DASHBOARD_KPIS,
  TREND_DATA,
  CHANNEL_DATA,
  FUNNEL_STAGES,
  AI_WORKFLOWS,
  CHART_COLORS,
} from '../constants';

const AI_CATEGORIES = ['All', 'Antigravity', 'Google AI Studio', 'Automation'] as const;

interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: { fill?: string };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CleanTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-line rounded-xl px-3.5 py-2.5 shadow-elevated">
      {label && (
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-muted mb-1.5">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <p
            key={`${entry.name ?? 'series'}-${idx}`}
            className="text-xs font-mono font-semibold text-ink flex items-center gap-2 tabular-nums"
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: entry.color || entry.payload?.fill || CHART_COLORS.search }}
            />
            <span className="font-sans font-normal text-secondary">{entry.name}:</span>
            <span>
              {typeof entry.value === 'number'
                ? entry.value.toLocaleString('en-IN')
                : entry.value}
            </span>
          </p>
        ))}
      </div>
    </div>
  );
};

export const AnalyticsAI: React.FC = () => {
  const [aiFilter, setAiFilter] = useState<(typeof AI_CATEGORIES)[number]>('All');

  // Interactive Funnel Planner state
  const [budgetLakhs, setBudgetLakhs] = useState(60);
  const [cpl, setCpl] = useState(3500);
  const [l2w, setL2w] = useState(18);

  const estimatedLeads = Math.round((budgetLakhs * 100000) / Math.max(cpl, 1));
  const estimatedWalkins = Math.round(estimatedLeads * (l2w / 100));
  const estimatedBookings = Math.round(estimatedWalkins * 0.14);

  const visibleWorkflows =
    aiFilter === 'All'
      ? AI_WORKFLOWS
      : AI_WORKFLOWS.filter((wf) => wf.category === aiFilter);

  return (
    <section
      id="analytics"
      className="py-16 sm:py-20 bg-surface border-b border-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
          <div>
            <p className="section-label mb-3">
              <span className="w-6 h-px bg-cobalt" aria-hidden="true" />
              03 · Analytics &amp; AI
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-[-0.03em]">
              BI Dashboards &amp; AI Workflows
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 self-start lg:self-auto px-3.5 py-1.5 rounded-full bg-cobalt-soft border border-cobalt-border text-xs font-medium text-cobalt">
            <Database size={14} aria-hidden="true" />
            Illustrative Portfolio Dashboard
          </span>
        </div>

        {/* 1. KPI Summary Strip (Sparklines visible on mobile too!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {DASHBOARD_KPIS.map((kpi) => (
            <div
              key={kpi.id}
              className="surface-card p-5 flex items-end justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold text-secondary mb-1">{kpi.label}</p>
                <p className="text-2xl sm:text-3xl font-display font-bold text-ink tabular-nums tracking-tight">
                  {kpi.value}
                </p>
                <p className="text-xs text-muted mt-1 leading-snug">{kpi.explanation}</p>
                <p className="text-xs font-mono text-muted mt-1">{kpi.note}</p>
              </div>
              <div className="w-[74px] h-[44px] shrink-0" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%">
                  {kpi.type === 'area' ? (
                    <AreaChart data={kpi.data}>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={kpi.color}
                        strokeWidth={2}
                        fill={kpi.color}
                        fillOpacity={0.12}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  ) : (
                    <BarChart data={kpi.data}>
                      <Bar
                        dataKey="v"
                        fill={kpi.color}
                        radius={[3, 3, 0, 0]}
                        isAnimationActive={false}
                      />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Trend Line Chart + Donut Channel Mix */}
        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7 surface-card p-6 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
              <div>
                <h3 className="text-lg font-display font-bold text-ink tracking-tight">
                  Monthly Lead Acquisition Trend
                </h3>
                <p className="text-sm text-secondary mt-0.5">
                  Channel pacing across Search, Meta Ads, and Portals &amp; Other (sample export)
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs font-medium text-ink shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CHART_COLORS.search }}
                  />
                  Search
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CHART_COLORS.meta }}
                  />
                  Meta
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CHART_COLORS.portals }}
                  />
                  Portals &amp; Other
                </span>
              </div>
            </div>

            <div
              role="img"
              aria-label="Monthly lead acquisition trend line chart comparing Google Search, Meta Ads, and Portals & Other from October to February (sample export)"
              className="h-[260px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TREND_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={CHART_COLORS.grid} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: CHART_COLORS.axis, fontWeight: 500 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: CHART_COLORS.axis }}
                  />
                  <Tooltip content={<CleanTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="search"
                    name="Google Search"
                    stroke={CHART_COLORS.search}
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: CHART_COLORS.search }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="meta"
                    name="Meta Ads"
                    stroke={CHART_COLORS.meta}
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: CHART_COLORS.meta }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="portals"
                    name="Portals & Other"
                    stroke={CHART_COLORS.portals}
                    strokeWidth={2.2}
                    strokeDasharray="5 4"
                    dot={{ r: 3, fill: CHART_COLORS.portals }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 surface-card p-6 flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="text-lg font-display font-bold text-ink tracking-tight">
                Channel Mix
              </h3>
              <p className="text-sm text-secondary mt-0.5">
                Blended lead contribution by acquisition source (sample)
              </p>
            </div>

            <div className="grid sm:grid-cols-2 items-center gap-5">
              <div className="relative h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CHANNEL_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={82}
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
                  <span className="text-xl font-display font-bold text-ink tabular-nums">
                    13.9k+
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.1em] text-muted">
                    Leads
                  </span>
                </div>
              </div>

              <ul className="space-y-3">
                {CHANNEL_DATA.map((c) => (
                  <li key={c.name} className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm text-ink min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: c.color }}
                      />
                      <span className="truncate">{c.name}</span>
                    </span>
                    <span className="text-sm font-mono font-semibold text-ink tabular-nums shrink-0">
                      {c.value}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Funnel Progression + Interactive Budget Planner */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-6 surface-card p-6">
            <h3 className="text-lg font-display font-bold text-ink tracking-tight mb-1">
              Full-Funnel Conversion View
            </h3>
            <p className="text-sm text-secondary mb-5">
              How raw enquiries progress to qualified buyers, site walk-ins (L2W), and bookings.
            </p>

            <div className="space-y-4">
              {FUNNEL_STAGES.map((stage) => (
                <div key={stage.label}>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <div>
                      <span className="text-sm font-semibold text-ink">{stage.label}</span>
                      <span className="hidden sm:inline text-xs text-muted ml-2">
                        {stage.detail}
                      </span>
                    </div>
                    <span className="text-sm font-mono font-semibold text-ink tabular-nums shrink-0">
                      {stage.value.toLocaleString('en-IN')} ({stage.pct}%)
                    </span>
                  </div>
                  <p className="sm:hidden text-xs text-muted mb-1.5">{stage.detail}</p>
                  <div className="h-3 w-full rounded-full bg-subtle overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(stage.pct, 4)}%`,
                        backgroundColor: stage.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 surface-card p-6 bg-canvas flex flex-col justify-between gap-6">
            <div>
              <h3 className="inline-flex items-center gap-2 text-lg font-display font-bold text-ink tracking-tight mb-1">
                <SlidersHorizontal size={18} className="text-cobalt" aria-hidden="true" />
                Quick Funnel Estimator
              </h3>
              <p className="text-sm text-secondary mb-5">
                Adjust media budget, Cost Per Lead (CPL), and Lead-to-Walk-in (L2W) rate to model expected outcomes (assumes 14% walk-in-to-booking).
              </p>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center text-sm mb-1.5">
                    <label htmlFor="calc-budget" className="font-medium text-ink">
                      Campaign Budget
                    </label>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      ₹{budgetLakhs} Lakh
                    </span>
                  </div>
                  <div className="py-3">
                    <input
                      id="calc-budget"
                      type="range"
                      min={10}
                      max={250}
                      step={5}
                      value={budgetLakhs}
                      onChange={(e) => setBudgetLakhs(Number(e.target.value))}
                      className="w-full h-2 accent-cobalt cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-sm mb-1">
                    <label htmlFor="calc-cpl" className="font-medium text-ink">
                      Target CPL (Cost Per Lead)
                    </label>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      ₹{cpl.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="py-3">
                    <input
                      id="calc-cpl"
                      type="range"
                      min={1500}
                      max={7000}
                      step={100}
                      value={cpl}
                      onChange={(e) => setCpl(Number(e.target.value))}
                      className="w-full h-2 accent-cobalt cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-sm mb-1">
                    <label htmlFor="calc-l2w" className="font-medium text-ink">
                      L2W % (Lead to Walk-in)
                    </label>
                    <span className="font-mono font-semibold text-ink tabular-nums">{l2w}%</span>
                  </div>
                  <div className="py-3">
                    <input
                      id="calc-l2w"
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={l2w}
                      onChange={(e) => setL2w(Number(e.target.value))}
                      className="w-full h-2 accent-cobalt cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-line">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.08em] text-muted">
                  Est. Leads
                </p>
                <p className="text-xl sm:text-2xl font-display font-bold text-ink tabular-nums mt-0.5">
                  {estimatedLeads.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.08em] text-muted">
                  Walk-ins
                </p>
                <p className="text-xl sm:text-2xl font-display font-bold text-cobalt tabular-nums mt-0.5">
                  {estimatedWalkins.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.08em] text-muted">
                  Bookings
                </p>
                <p className="text-xl sm:text-2xl font-display font-bold text-ink tabular-nums mt-0.5">
                  {estimatedBookings.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. All 6 AI & Antigravity Workflow Modules */}
        <div className="pt-12 border-t border-line">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-[-0.025em]">
                AI &amp; Antigravity Workflows ({AI_WORKFLOWS.length})
              </h3>
              <p className="text-sm sm:text-base text-secondary mt-1.5 max-w-xl">
                Practical agentic tools, campaign QA pipelines, and CRM automations built with Google Antigravity, AI Studio, N8N, and Power Apps.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter AI workflows by category"
              className="flex flex-wrap gap-2"
            >
              {AI_CATEGORIES.map((category) => {
                const active = aiFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAiFilter(category)}
                    className={`relative min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer focus-cobalt ${
                      active ? 'text-white' : 'text-secondary hover:text-ink bg-canvas'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ai-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleWorkflows.map((wf) => (
              <article
                key={wf.id}
                className="surface-card p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3 -my-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-[0.1em] text-cobalt">
                      {wf.category}
                    </span>
                    {wf.externalUrl && (
                      <a
                        href={wf.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[44px] py-2 text-xs font-semibold text-ink hover:text-cobalt transition-colors shrink-0 focus-cobalt rounded-md"
                      >
                        {wf.externalLabel ?? 'Open'}
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <h4 className="text-lg font-display font-bold text-ink tracking-tight leading-snug">
                    {wf.title}
                  </h4>

                  <p className="text-sm text-secondary leading-relaxed">{wf.summary}</p>

                  <ol className="space-y-1.5 pt-1">
                    {wf.workflowSteps.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm text-ink leading-snug">
                        <span className="text-xs font-mono font-semibold text-cobalt pt-0.5 shrink-0 tabular-nums">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-3 pt-4 border-t border-line">
                  <div className="flex flex-wrap gap-1.5">
                    {wf.stack.map((tech) => (
                      <span key={tech} className="pill-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="flex items-start gap-2 text-xs font-medium text-ink bg-cobalt-soft/75 rounded-xl px-3.5 py-2.5 leading-snug">
                    <CheckCircle2
                      size={14}
                      className="text-cobalt shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{wf.outcome}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
