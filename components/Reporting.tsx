import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Users,
  Building2,
  Target,
  Calculator,
  Database,
  ArrowUpRight,
  BarChart2,
  LineChart as LineIcon,
  Filter,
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
import { TOP_DASHBOARD_PROJECTS } from '../constants';

const MULTI_TREND_DATA = [
  { month: 'Oct', search: 920, meta: 740, portals: 440 },
  { month: 'Nov', search: 1080, meta: 820, portals: 500 },
  { month: 'Dec', search: 1260, meta: 980, portals: 560 },
  { month: 'Jan', search: 1440, meta: 1120, portals: 640 },
  { month: 'Feb', search: 1555, meta: 1205, portals: 640 },
];

const PROJECT_BAR_DATA = [
  { name: 'Reserve', leads: 2778, cpl: 5686 },
  { name: 'Woodside', leads: 1850, cpl: 3800 },
  { name: 'Horizon', leads: 1524, cpl: 4247 },
  { name: 'City', leads: 1299, cpl: 2359 },
];

const CHANNEL_DATA = [
  { name: 'Google Search', value: 45, leads: '6,255', color: '#1d4ed8' },
  { name: 'Meta (FB/IG)', value: 35, leads: '4,865', color: '#059669' },
  { name: 'Property Portals', value: 15, leads: '2,085', color: '#0284c7' },
  { name: 'Native & Other', value: 5, leads: '695', color: '#0f172a' },
];

const FUNNEL_STAGES = [
  { label: 'Raw Leads', value: 13900, pct: 100, color: '#0f172a' },
  { label: 'Qualified Leads (35%)', value: 4865, pct: 35, color: '#1d4ed8' },
  { label: 'Site Walk-ins (19%)', value: 2641, pct: 19, color: '#059669' },
  { label: 'Bookings', value: 453, pct: 3.3, color: '#0d9488' },
];

const SPARK_ROI = [{ v: 310 }, { v: 340 }, { v: 335 }, { v: 380 }, { v: 410 }, { v: 450 }];
const SPARK_QUAL = [{ v: 24 }, { v: 27 }, { v: 26 }, { v: 30 }, { v: 33 }, { v: 35 }];
const MINI_BARS_PROJ = [{ v: 4 }, { v: 6 }, { v: 7 }, { v: 9 }, { v: 10 }];
const MINI_BARS_BOOK = [{ v: 58 }, { v: 74 }, { v: 88 }, { v: 108 }, { v: 125 }];

const ChartTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-xl">
      {label && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-1.5">
          {label}
        </p>
      )}
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-xs font-semibold text-slate-900 flex items-center gap-2 my-0.5">
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{ backgroundColor: entry.color || entry.fill }}
          />
          <span className="text-slate-600 font-normal">{entry.name}:</span>
          <span className="font-mono">
            {typeof entry.value === 'number'
              ? entry.value.toLocaleString('en-IN')
              : entry.value}
          </span>
        </p>
      ))}
    </div>
  );
};

export const Reporting: React.FC = () => {
  const [chartTab, setChartTab] = useState<'trends' | 'projects' | 'funnel'>('trends');

  // Interactive Campaign ROI & Funnel Calculator state
  const [budgetLakhs, setBudgetLakhs] = useState<number>(60);
  const [cpl, setCpl] = useState<number>(3500);
  const [l2wPct, setL2wPct] = useState<number>(18);

  const projectedLeads = Math.max(0, Math.round((budgetLakhs * 100000) / Math.max(cpl, 1)));
  const projectedWalkins = Math.round(projectedLeads * (l2wPct / 100));
  const projectedBookings = Math.round(projectedWalkins * 0.14);
  const costPerWalkin =
    projectedWalkins > 0
      ? Math.round((budgetLakhs * 100000) / projectedWalkins)
      : 0;

  return (
    <section
      id="dashboards"
      className="py-24 bg-[#F3F6F9] border-b border-line relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="eyebrow-teal mb-3">
              <span className="w-8 h-[1.5px] bg-teal-deep" />
              <span>Executive Analytics &amp; BI Dashboards</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.08]">
              Real Estate Growth <span className="serif italic font-medium text-teal-deep">Suite</span>
            </h2>
            <p className="text-base text-muted mt-3 leading-relaxed">
              Modern BI reporting views inspired by live Power BI, Tableau, and Looker Studio
              dashboards—pairing KPI sparklines, multi-channel trends, and live funnel planning.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-[11px] font-medium text-slate-600 self-start lg:self-auto shadow-xs">
            <Database size={13} className="text-emerald-600" />
            <span>Representative sample figures from portfolio data</span>
          </div>
        </div>

        {/* YieldHub-Style Navy/Emerald Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0B2233] text-white shadow-[0_20px_50px_-20px_rgba(11,34,51,0.45)] mb-7">
          <img
            src="/images/dashboard-skyline.jpg"
            alt="Modern residential skyline representing real estate portfolio analytics"
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091D2D]/95 via-[#0B2233]/80 to-[#0B2233]/25" />

          <div className="relative z-10 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-emerald-300 font-semibold mb-3">
                Real Estate Performance Platform
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] mb-3">
                Better Insights.{' '}
                <span className="text-emerald-400">Stronger Returns.</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed mb-6">
                Monitoring spend, CPL, lead-to-walk-in velocity, and bookings across
                Godrej Properties &amp; Mahindra Lifespaces portfolios in real time.
              </p>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-[#07221B] text-xs font-bold uppercase tracking-[0.12em] hover:bg-emerald-400 transition-colors"
              >
                Explore Projects <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="bg-[#091D2D]/85 backdrop-blur-md border border-white/15 rounded-2xl p-5 min-w-[240px] self-start lg:self-end">
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs text-slate-300 font-medium">
                  Portfolio Tracked Spend
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-semibold">
                  +10% Rev
                </span>
              </div>
              <p className="text-3xl font-bold font-mono tracking-tight">₹ 3.02 Cr</p>
              <p className="text-[11px] text-slate-400 mt-1">
                13,900+ leads · 453 bookings (sample)
              </p>
            </div>
          </div>
        </div>

        {/* 4 KPI Cards with Inline Sparklines & Mini Bar Charts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
          {[
            {
              label: 'Campaign ROI',
              value: '450%',
              delta: '↑ 10% lift',
              sub: 'blended return',
              icon: TrendingUp,
              iconBg: 'bg-emerald-50 text-emerald-700',
              type: 'spark' as const,
              data: SPARK_ROI,
              color: '#059669',
            },
            {
              label: 'Qualified Lead Rate',
              value: '35%',
              delta: '↑ 18–20% L2W',
              sub: 'benchmark achieved',
              icon: Target,
              iconBg: 'bg-blue-50 text-blue-700',
              type: 'spark' as const,
              data: SPARK_QUAL,
              color: '#1d4ed8',
            },
            {
              label: 'Active MMR Projects',
              value: '10+',
              delta: '4 Launches',
              sub: '6 sustenance threads',
              icon: Building2,
              iconBg: 'bg-sky-50 text-sky-700',
              type: 'bar' as const,
              data: MINI_BARS_PROJ,
              color: '#0284c7',
            },
            {
              label: 'Total Bookings',
              value: '453',
              delta: '↑ <2% CoM',
              sub: 'sample CRM tally',
              icon: Users,
              iconBg: 'bg-teal-50 text-teal-700',
              type: 'bar' as const,
              data: MINI_BARS_BOOK,
              color: '#0f766e',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white rounded-2xl border border-slate-200/85 p-5 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)] flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${kpi.iconBg}`}
                >
                  <kpi.icon size={17} />
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {kpi.label}
                </span>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
                    {kpi.value}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-600 mt-1">
                    {kpi.delta}
                  </p>
                  <p className="text-[10px] text-slate-400">{kpi.sub}</p>
                </div>

                <div className="w-[92px] h-[46px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    {kpi.type === 'spark' ? (
                      <AreaChart data={kpi.data}>
                        <defs>
                          <linearGradient
                            id={`grad-${kpi.label.replace(/\s/g, '')}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="5%" stopColor={kpi.color} stopOpacity={0.28} />
                            <stop offset="95%" stopColor={kpi.color} stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <Area
                          type="monotone"
                          dataKey="v"
                          stroke={kpi.color}
                          strokeWidth={2}
                          fill={`url(#grad-${kpi.label.replace(/\s/g, '')})`}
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
            </div>
          ))}
        </div>

        {/* Middle Row: Multi-Series Market/Campaign Trends + Top Performing Projects */}
        <div className="grid lg:grid-cols-12 gap-6 mb-7">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-7 shadow-[0_2px_16px_-8px_rgba(15,23,42,0.08)] flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Campaign &amp; Growth Trends
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lead acquisition velocity by channel, project, and funnel stage
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
                {[
                  { id: 'trends', label: 'Trends', icon: LineIcon },
                  { id: 'projects', label: 'Projects', icon: BarChart2 },
                  { id: 'funnel', label: 'Funnel', icon: Filter },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setChartTab(t.id as any)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      chartTab === t.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <t.icon size={12} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {chartTab === 'trends' && (
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600 mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-700" />
                  Google Search
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  Meta Ads
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                  Property Portals
                </span>
              </div>
            )}

            <div className="h-[300px] w-full flex-1">
              <AnimatePresence mode="wait">
                {chartTab === 'trends' && (
                  <motion.div
                    key="trends"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full w-full"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={MULTI_TREND_DATA}
                        margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#475569' }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 11, fill: '#64748b' }}
                        />
                        <Tooltip content={<ChartTooltip />} />
                        <Line
                          type="monotone"
                          dataKey="search"
                          name="Google Search"
                          stroke="#1d4ed8"
                          strokeWidth={2.5}
                          dot={{ r: 3.5, fill: '#1d4ed8' }}
                          activeDot={{ r: 5 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="meta"
                          name="Meta Ads"
                          stroke="#059669"
                          strokeWidth={2.5}
                          dot={{ r: 3.5, fill: '#059669' }}
                          activeDot={{ r: 5 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="portals"
                          name="Property Portals"
                          stroke="#0284c7"
                          strokeWidth={2.2}
                          dot={{ r: 3.5, fill: '#0284c7' }}
                          activeDot={{ r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </motion.div>
                )}

                {chartTab === 'projects' && (
                  <motion.div
                    key="projects"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full w-full"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={PROJECT_BAR_DATA}
                        margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#475569' }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 11, fill: '#64748b' }}
                        />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar
                          dataKey="leads"
                          name="Leads"
                          fill="#059669"
                          radius={[8, 8, 0, 0]}
                          barSize={44}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </motion.div>
                )}

                {chartTab === 'funnel' && (
                  <motion.div
                    key="funnel"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col justify-center gap-5 px-2"
                  >
                    {FUNNEL_STAGES.map((stage) => (
                      <div key={stage.label} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-800">{stage.label}</span>
                          <span className="font-mono text-slate-600">
                            {stage.value.toLocaleString('en-IN')} ({stage.pct}%)
                          </span>
                        </div>
                        <div className="h-7 w-full rounded-lg bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.max(stage.pct, 6)}%` }}
                            transition={{ duration: 0.65 }}
                            className="h-full rounded-lg"
                            style={{ backgroundColor: stage.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Ranked Top Performing Projects Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-7 shadow-[0_2px_16px_-8px_rgba(15,23,42,0.08)]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Key Real Estate Projects
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Godrej &amp; Mahindra portfolio coverage
                </p>
              </div>
              <a
                href="#projects"
                className="text-xs font-semibold text-teal-deep hover:underline"
              >
                View all
              </a>
            </div>

            <div className="space-y-3">
              {TOP_DASHBOARD_PROJECTS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-400 w-4 text-center shrink-0">
                      {item.rank}
                    </span>
                    <img
                      src={item.thumb}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = item.fallback;
                      }}
                      className="w-11 h-11 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-200/60"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-slate-900 font-mono">
                      {item.metric}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-600 mt-0.5">
                      {item.delta}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Interactive ROI Calculator + Channel Mix Donut */}
        <div className="grid lg:grid-cols-12 gap-6 mb-7">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-7 shadow-[0_2px_16px_-8px_rgba(15,23,42,0.08)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Calculator size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Campaign Funnel Calculator
                </h3>
                <p className="text-xs text-slate-500">
                  Interactive media planning estimator for real-estate launches
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 items-center">
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-700">Monthly Ad Budget</span>
                    <span className="font-mono text-emerald-700">₹ {budgetLakhs} L</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={250}
                    step={5}
                    value={budgetLakhs}
                    onChange={(e) => setBudgetLakhs(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-700">Target CPL</span>
                    <span className="font-mono text-blue-700">
                      ₹ {cpl.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1500}
                    max={7000}
                    step={100}
                    value={cpl}
                    onChange={(e) => setCpl(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-700">Lead-to-Walk-in (L2W)</span>
                    <span className="font-mono text-slate-900">{l2wPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={l2wPct}
                    onChange={(e) => setL2wPct(Number(e.target.value))}
                    className="w-full accent-slate-800 cursor-pointer"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#F3F8F6] border border-emerald-200/70 p-5 space-y-4">
                <div className="flex justify-between items-baseline border-b border-emerald-200/60 pb-3">
                  <span className="text-xs text-slate-600 font-medium">Projected Leads</span>
                  <span className="text-2xl font-bold font-mono text-slate-900">
                    {projectedLeads.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-emerald-200/60 pb-3">
                  <span className="text-xs text-slate-600 font-medium">Est. Site Walk-ins</span>
                  <span className="text-xl font-bold font-mono text-emerald-700">
                    {projectedWalkins.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-baseline border-b border-emerald-200/60 pb-3">
                  <span className="text-xs text-slate-600 font-medium">
                    Est. Bookings (14% W2B)
                  </span>
                  <span className="text-xl font-bold font-mono text-blue-700">
                    {projectedBookings.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-slate-600 font-medium">Cost per Walk-in</span>
                  <span className="text-base font-bold font-mono text-slate-900">
                    ₹ {costPerWalkin.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Channel Mix Donut Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/85 p-6 sm:p-7 shadow-[0_2px_16px_-8px_rgba(15,23,42,0.08)] flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Channel Demand Mix
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Blended lead share across core digital sources
              </p>
            </div>

            <div className="grid sm:grid-cols-2 items-center gap-4 my-4">
              <div className="relative h-[210px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CHANNEL_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                    >
                      {CHANNEL_DATA.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-bold font-mono text-slate-900">
                    13,900+
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                    Total Leads
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {CHANNEL_DATA.map((ch) => (
                  <div key={ch.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: ch.color }}
                      />
                      <span className="text-slate-700 font-medium truncate">
                        {ch.name}
                      </span>
                    </div>
                    <div className="font-mono text-right shrink-0 ml-2">
                      <span className="font-bold text-slate-900">{ch.value}%</span>
                      <span className="text-slate-400 ml-1.5">{ch.leads}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 3D Growth Illustration Feature Strip (inspired by user's 2nd reference image) */}
        <div className="bg-white rounded-3xl border border-slate-200/85 overflow-hidden shadow-[0_2px_16px_-8px_rgba(15,23,42,0.08)]">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="p-8 sm:p-10">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-700 font-semibold mb-3">
                Analytics-Led Strategy
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4">
                Turning charts into step-by-step revenue growth
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Every campaign starts with clean tracking and ends with executive clarity—so
                stakeholders always know which channel, creative, and micro-market is driving
                bookings.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { title: 'Power BI & Tableau', sub: 'Automated KPI views' },
                  { title: 'GA4 & Clarity', sub: 'Behavior & drop-offs' },
                  { title: 'Excel & SQL', sub: 'Fast cohort audits' },
                ].map((tool) => (
                  <div
                    key={tool.title}
                    className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3"
                  >
                    <p className="text-xs font-bold text-slate-900">{tool.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{tool.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 sm:p-6 flex items-center justify-center">
              <img
                src="/images/growth-staircase.jpg"
                alt="Strategist climbing upward growth steps surrounded by analytics charts"
                className="w-full max-w-[540px] h-auto rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
