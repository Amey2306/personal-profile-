import {
  ProfileInfo,
  HeroHighlight,
  OrbitSkill,
  Project,
  Experience,
  EducationItem,
  SkillPillar,
  ProficiencyMetric,
  AIWorkflowModule,
  DashboardKpi,
  TrendPoint,
  ChannelMixItem,
  FunnelStage,
  FaqItem,
} from './types';

export const PROFILE: ProfileInfo = {
  name: 'Amey Shinde',
  firstName: 'Amey',
  lastName: 'Shinde',
  initials: 'AS',
  role: 'Digital Marketing Manager & MarTech Strategist',
  headlineTagline: 'Performance Marketing · Data Analytics · AI Workflows',
  summary:
    'I scale real-estate revenue across 10+ concurrent launches by pairing full-funnel performance marketing with executive BI dashboards, CRM automation, and Google Antigravity workflows.',
  email: 'ameyshinde2391@gmail.com',
  phone: '+91 90041 43320',
  phoneHref: '+919004143320',
  whatsappHref:
    'https://wa.me/919004143320?text=Hi%20Amey%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/ameyshinde23/',
  linkedinLabel: 'linkedin.com/in/ameyshinde23',
  location: 'Mumbai, India',
  availability: 'Open to strategy, MarTech & AI workflow consulting',
  // Real cropped editorial headshot in public/images/amey-shinde.jpg
  photoUrl: '/images/amey-shinde.jpg',
  resumeUrl: undefined,
};

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  { value: '₹6 Cr', label: 'Quarterly Budget', sublabel: 'Godrej MMR portfolio' },
  { value: '10+', label: 'Active Projects', sublabel: '4 launches · 6 sustenance' },
  { value: '<2%', label: 'Cost of Marketing', sublabel: 'Strict revenue efficiency' },
  { value: '60%', label: 'Revenue Lift', sublabel: 'Chennai digital growth' },
];

// 8 crisp headline pills arranged evenly (offset by 22.5°) on a true circular orbit
export const ORBIT_SKILLS: OrbitSkill[] = [
  { id: 'google-ads', label: 'Google Ads', pillar: 'performance', pillarLabel: 'Performance', angle: 22.5 },
  { id: 'power-bi', label: 'Power BI', pillar: 'analytics', pillarLabel: 'Analytics', angle: 67.5 },
  { id: 'antigravity', label: 'Antigravity', pillar: 'ai', pillarLabel: 'AI', angle: 112.5 },
  { id: 'salesforce', label: 'Salesforce CRM', pillar: 'martech', pillarLabel: 'MarTech', angle: 157.5 },
  { id: 'meta-ads', label: 'Meta Ads', pillar: 'performance', pillarLabel: 'Performance', angle: 202.5 },
  { id: 'ga4-sql', label: 'GA4 & SQL', pillar: 'analytics', pillarLabel: 'Analytics', angle: 247.5 },
  { id: 'ai-studio', label: 'AI Studio', pillar: 'ai', pillarLabel: 'AI', angle: 292.5 },
  { id: 'n8n-make', label: 'N8N & Make', pillar: 'martech', pillarLabel: 'MarTech', angle: 337.5 },
];

// Strictly the 6 named real-estate projects (A5)
export const PROJECTS: Project[] = [
  {
    id: 'godrej-reserve',
    indexLabel: '01',
    title: 'Godrej Reserve',
    developer: 'Godrej Properties',
    location: 'Kandivali East, Mumbai',
    category: 'Godrej Properties',
    role: 'Account Manager (Secondment · Madison India)',
    timeline: 'Sept 2023 – Present',
    summary:
      'High-intent digital launch and sustained luxury demand generation across Google Search, Meta, and property portals—governed by full-funnel Cost Per Lead, site walk-in, and booking KPIs.',
    primaryMetric: '2,778',
    primaryMetricLabel: 'Sample leads',
    isSample: true,
    sampleNote: 'Sample project figures shown for portfolio dashboard illustration; career-wide MMR KPIs reflect verified role scope.',
    metrics: [
      { label: 'Leads (Sample)', value: '2,778', note: 'Illustrative export' },
      { label: 'CPL (Sample)', value: '₹5,686', note: 'Cost Per Lead' },
      { label: 'MMR Scope', value: '₹6 Cr/qtr', note: 'Portfolio budget' },
      { label: 'Cost Ratio', value: '<2%', note: 'Cost of marketing' },
    ],
    goals: [
      'Capture qualified luxury-segment buyers across Western Mumbai suburbs',
      'Maintain strict Cost of Marketing discipline under 2% of revenue',
      'Accelerate campaign go-live readiness across creative, tracking, and CRM',
    ],
    achievements: [
      'Led full-funnel acquisition across Google, Meta, and leading real-estate portals',
      'Connected paid media exports to Power BI scorecards for weekly launch pacing',
      'Contributed to cutting portfolio go-live timelines by 20% and lifting revenue 10%',
    ],
    tags: ['Luxury Launch', 'Performance Ads', 'MMR'],
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-reserve',
    image:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/60b39176-56e2-49f6-b8c0-c0c673b3d7c3.webp',
    fallbackImage: '/images/godrej-launch.jpg',
    imagePosition: 'object-bottom',
  },
  {
    id: 'godrej-horizon',
    indexLabel: '02',
    title: 'Godrej Horizon',
    developer: 'Godrej Properties',
    location: 'Dadar–Wadala, Mumbai',
    category: 'Godrej Properties',
    role: 'Account Manager (Secondment · Madison India)',
    timeline: 'Sept 2023 – Present',
    summary:
      'End-to-end media planning, budget pacing, and executive reporting for South-Central Mumbai residences—aligning high-intent search demand with CRM qualification and site visits.',
    primaryMetric: '1,524',
    primaryMetricLabel: 'Sample leads',
    isSample: true,
    sampleNote: 'Sample project figures shown for portfolio dashboard illustration; career-wide MMR KPIs reflect verified role scope.',
    metrics: [
      { label: 'Leads (Sample)', value: '1,524', note: 'Illustrative export' },
      { label: 'CPL (Sample)', value: '₹4,247', note: 'Cost Per Lead' },
      { label: 'Go-live Speed', value: '-20%', note: 'Faster launch' },
      { label: 'Attribution', value: 'CRM Live', note: 'Search + Meta' },
    ],
    goals: [
      'Build sustained high-intent pipeline in the competitive Dadar–Wadala corridor',
      'Improve lead quality handoff between ad platforms, call-centre, and sales',
      'Deliver clear channel-level attribution across Search, Meta, and Portals',
    ],
    achievements: [
      'Standardized campaign naming and UTM structures for cleaner CRM reporting',
      'Balanced launch bursts with sustenance pacing to protect blended CPL efficiency',
      'Flagged sudden CPL spikes and L2W drop-offs quickly via automated QA reporting',
    ],
    tags: ['South-Central', 'Media Planning', 'CRM Attribution'],
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-horizon',
    image: '/images/dashboard-skyline.jpg',
    fallbackImage: '/images/dashboard-skyline.jpg',
    imagePosition: 'object-[78%_bottom]',
  },
  {
    id: 'godrej-city',
    indexLabel: '03',
    title: 'Godrej City',
    developer: 'Godrej Properties',
    location: 'Panvel, Navi Mumbai',
    category: 'Godrej Properties',
    role: 'Account Manager (Secondment · Madison India)',
    timeline: 'Sept 2023 – Present',
    summary:
      'Township-scale performance marketing and conversion funnel optimization in Panvel—focused on efficient lead acquisition cost, sustained walk-in flow, and booking velocity.',
    primaryMetric: '₹2,359',
    primaryMetricLabel: 'Sample CPL',
    isSample: true,
    sampleNote: 'Sample project figures shown for portfolio dashboard illustration; career-wide MMR KPIs reflect verified role scope.',
    metrics: [
      { label: 'CPL (Sample)', value: '₹2,359', note: 'Cost Per Lead' },
      { label: 'Leads (Sample)', value: '1,299', note: 'Illustrative export' },
      { label: 'Bookings (Sample)', value: '96', note: 'CRM tally' },
      { label: 'Revenue Lift', value: '+10%', note: 'MMR portfolio' },
    ],
    goals: [
      'Scale township-level buyer volume across Navi Mumbai while keeping CPL tight',
      'Convert digital enquiries efficiently into scheduled weekend site walk-ins',
      'Reallocate budgets dynamically toward best-performing audience segments',
    ],
    achievements: [
      'Drove strong cost efficiency in the illustrative portfolio view (₹2,359 CPL)',
      'Aligned creative rotation and remarketing funnels to sustain booking momentum',
      'Unified township metrics alongside other MMR launches in a single BI dashboard',
    ],
    tags: ['Township', 'Navi Mumbai', 'Lead-to-Booking'],
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-city-panvel',
    image:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/ee17153e-8377-4abb-9549-1f379065d8fd.jpg',
    fallbackImage: '/images/godrej-city.jpg',
  },
  {
    id: 'godrej-mmr-plotted',
    indexLabel: '04',
    title: 'Godrej MMR Plotted Projects',
    developer: 'Godrej Properties',
    location: 'Karjat · Khalapur · MMR Region',
    category: 'Plotted & MMR',
    role: 'Account Manager (Secondment · Madison India)',
    timeline: 'Sept 2023 – Present',
    summary:
      'Regional digital management across Godrej’s MMR plotted developments (including Woodside Estate and Hillview corridor), scaling investor and second-home demand through unified dashboards.',
    primaryMetric: '1,850',
    primaryMetricLabel: 'Sample leads',
    isSample: true,
    sampleNote: 'Sample project figures shown for portfolio dashboard illustration; career-wide MMR KPIs reflect verified role scope.',
    metrics: [
      { label: 'Leads (Sample)', value: '1,850', note: 'Illustrative export' },
      { label: 'CPL (Sample)', value: '₹3,800', note: 'Cost Per Lead' },
      { label: 'Portfolio', value: 'Multi-Site', note: 'MMR plotted' },
      { label: 'Cost Ratio', value: '<2%', note: 'Portfolio target' },
    ],
    goals: [
      'Reach second-home seekers and long-term land investors across MMR',
      'Consolidate reporting across multiple plotted launches into one regional view',
      'Protect spend efficiency across dispersed micro-markets and buyer intents',
    ],
    achievements: [
      'Managed multi-project MMR plotted portfolio alongside flagship residential launches',
      'Built comparative CPL and walk-in tracking views across Karjat & Khalapur clusters',
      'Accelerated stakeholder decision-making with clear launch vs. sustenance splits',
    ],
    tags: ['Plotted Dev', 'MMR Region', 'Regional Strategy'],
    officialUrl:
      'https://www.godrejproperties.com/mumbai/plotted/godrej-woodside-estate',
    image: '/images/plotted-mmr.jpg',
    fallbackImage: '/images/plotted-mmr.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'mahindra-citadel',
    indexLabel: '05',
    title: 'Mahindra Citadel',
    developer: 'Mahindra Lifespaces',
    location: 'Pimpri, Pune',
    category: 'Mahindra Lifespaces',
    role: 'Asst. Marketing Manager – Digital',
    timeline: 'Sept 2022 – Aug 2023',
    summary:
      'Full-funnel digital acquisition, YouTube & social brand building, and lead qualification optimization for Mahindra Lifespaces in Pune—contributing to 40% digital revenue growth in the Pune region.',
    primaryMetric: '+40%',
    primaryMetricLabel: 'Pune revenue growth',
    isSample: false,
    metrics: [
      { label: 'Pune Revenue', value: '+40%', note: 'Digital growth' },
      { label: 'Qualified Leads', value: '35%', note: 'Funnel benchmark' },
      { label: 'Budget Saved', value: '15%', note: 'Spend optimization' },
      { label: 'Chennai Lift', value: '+60%', note: 'Regional role scope' },
    ],
    goals: [
      'Expand qualified digital demand for residential launches in Pimpri, Pune',
      'Pair upper-funnel YouTube/social awareness with intent-driven search capture',
      'Improve marketing spend efficiency without sacrificing walk-in volume',
    ],
    achievements: [
      'Contributed to 40% digital revenue growth in Pune (60% in Chennai across role scope)',
      'Lifted qualified lead share to 35% through sharper targeting and CRM feedback loops',
      'Optimized overall digital media budget by 15% while scaling funnel output',
    ],
    tags: ['Pune Market', 'Performance', 'YouTube & Social'],
    officialUrl:
      'https://www.mahindralifespaces.com/residential/pune-properties/mahindra-citadel/',
    image:
      'https://housing-images.n7net.in/4f2250e8/ea9e105899215b48ea50aa657c2fd525/v0/large/mahindra_citadel_phase_1-pimpri-pune-mahindra_lifespaces.jpeg',
    fallbackImage: '/images/mahindra-citadel.jpg',
  },
  {
    id: 'mahindra-alcove',
    indexLabel: '06',
    title: 'Mahindra Alcove',
    developer: 'Mahindra Lifespaces',
    location: 'Chandivali, Mumbai',
    category: 'Mahindra Lifespaces',
    role: 'Asst. Marketing Manager – Digital',
    timeline: 'Sept 2022 – Aug 2023',
    summary:
      'Digital performance, brand sustenance, and funnel-ratio optimization for Chandivali residences in Mumbai—pairing high-intent search capture with disciplined social retargeting.',
    primaryMetric: '18–20%',
    primaryMetricLabel: 'L2W conversion ratio',
    isSample: false,
    metrics: [
      { label: 'L2W Ratio', value: '18–20%', note: 'Lead to Walk-in' },
      { label: 'Qualified Leads', value: '35%', note: 'Role benchmark' },
      { label: 'Budget Saved', value: '15%', note: 'Role optimization' },
      { label: 'Market', value: 'Mumbai', note: 'Chandivali' },
    ],
    goals: [
      'Sustain steady digital walk-in flow for Mumbai residences across search & social',
      'Strengthen lead-to-walk-in (L2W) conversion quality with tight sales alignment',
      'Reduce wasted ad spend on low-intent queries via structured negative keywords & retargeting',
    ],
    achievements: [
      'Helped elevate the Lead-to-Walk-in (L2W) benchmark to 18–20% across campaigns',
      'Paired high-intent search capture with creative social retargeting sequences',
      'Maintained clean funnel reporting aligned to qualified lead (35%) targets',
    ],
    tags: ['Mumbai', 'Sustenance', 'L2W Optimization'],
    image: '/images/mahindra-alcove.jpg',
    fallbackImage: '/images/mahindra-alcove.jpg',
    imagePosition: 'object-center',
  },
];

// 4 pillars × 8 skills = 32 skills total (Performance Marketing explicitly #1!)
export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'performance',
    title: 'Performance Marketing',
    subtitle: 'Paid Acquisition & Revenue Scaling',
    description:
      'Full-funnel campaign planning, bidding, and creative testing across search, social, video, and messaging to lower Cost Per Lead (CPL) and drive bookings.',
    icon: 'Megaphone',
    skills: [
      'Google Ads',
      'Meta Ads (FB / IG)',
      'LinkedIn Ads',
      'YouTube Ads',
      'Pinterest Ads',
      'Twitter / X Ads',
      'WhatsApp Marketing',
      'Native Ads',
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics & BI',
    subtitle: 'Executive Dashboards & Attribution',
    description:
      'Turning raw multi-channel ad and CRM exports into decision-ready scorecards, funnel diagnostics, and clear ROI stories for leadership.',
    icon: 'BarChart3',
    skills: [
      'Power BI',
      'Tableau',
      'Google Analytics 4',
      'Looker Studio',
      'Microsoft Clarity',
      'Advanced Excel (Macros)',
      'SQL Basics',
      'Funnel Cohort Analysis',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Antigravity',
    subtitle: 'Agentic Building & Prototyping',
    description:
      'Using Google Antigravity, Gemini AI Studio, and low-code automation to ship reporting hubs, launch planners, and interactive tools rapidly.',
    icon: 'Sparkles',
    skills: [
      'Google Antigravity',
      'Google AI Studio',
      'Gemini Workflows',
      'N8N Automation',
      'Make.com',
      'Power Apps',
      'Prompt Engineering',
      'Agent Prototyping',
    ],
  },
  {
    id: 'martech',
    title: 'MarTech & CRM',
    subtitle: 'Operations, Routing & Strategy',
    description:
      'Connecting paid acquisition straight into sales pipelines with instant lead routing, budget governance, and agile launch execution across 10+ concurrent projects.',
    icon: 'Layers',
    skills: [
      'Media Planning',
      'Budget Optimization',
      'Creative Strategy',
      'Salesforce CRM',
      'LeadSquared',
      'HubSpot',
      'Agile Project Ops',
      '10+ Concurrent Launches',
    ],
  },
];

export const PROFICIENCY_METRICS: ProficiencyMetric[] = [
  {
    name: 'Performance Marketing',
    level: 95,
    label: 'Google, Meta, LinkedIn, YouTube',
    barClass: 'bg-cobalt',
  },
  {
    name: 'Project & Budget Leadership',
    level: 94,
    label: '10+ threads · ₹6 Cr/qtr budget',
    barClass: 'bg-ink',
  },
  {
    name: 'MarTech & CRM Automation',
    level: 92,
    label: 'Salesforce, LeadSquared, N8N, Make',
    barClass: 'bg-cobalt-hover',
  },
  {
    name: 'Data Analytics & Dashboards',
    level: 90,
    label: 'Power BI, Tableau, GA4, Excel, SQL',
    barClass: 'bg-cobalt',
  },
  {
    name: 'AI & Antigravity Workflows',
    level: 88,
    label: 'Antigravity, AI Studio, Gemini',
    barClass: 'bg-secondary',
  },
];

// High-contrast dashboard series (Cobalt #1d4ed8, Ink #0f1115, Deep Slate #4b5563, Slate #64748b)
export const CHART_COLORS = {
  search: '#1d4ed8',
  meta: '#0f1115',
  portals: '#4b5563',
  native: '#64748b',
  grid: '#e2e4e0',
  axis: '#59606e',
};

export const DASHBOARD_KPIS: DashboardKpi[] = [
  {
    id: 'roi',
    label: 'Illustrative ROAS / ROI',
    value: '450%',
    explanation: 'Return on ad spend benchmark',
    note: 'Sample dashboard model',
    data: [{ v: 310 }, { v: 340 }, { v: 335 }, { v: 380 }, { v: 410 }, { v: 450 }],
    type: 'area',
    color: CHART_COLORS.search,
  },
  {
    id: 'qualified',
    label: 'Qualified Lead Rate',
    value: '35%',
    explanation: 'Share passing CRM screening (18–20% L2W)',
    note: 'Role benchmark',
    data: [{ v: 24 }, { v: 27 }, { v: 26 }, { v: 30 }, { v: 33 }, { v: 35 }],
    type: 'area',
    color: CHART_COLORS.meta,
  },
  {
    id: 'projects',
    label: 'Concurrent Projects',
    value: '10+',
    explanation: '4 launches + 6 sustenance threads',
    note: 'MMR & Pune scope',
    data: [{ v: 4 }, { v: 6 }, { v: 7 }, { v: 9 }, { v: 10 }],
    type: 'bar',
    color: CHART_COLORS.search,
  },
  {
    id: 'bookings',
    label: 'Sample Bookings',
    value: '453',
    explanation: 'End-to-end CRM closed units',
    note: 'Illustrative funnel tally',
    data: [{ v: 58 }, { v: 74 }, { v: 88 }, { v: 108 }, { v: 125 }],
    type: 'bar',
    color: CHART_COLORS.portals,
  },
];

// Note: `portals` combines Property Portals (2,085) + Native / Other (695) = 2,780 to match CHANNEL_DATA (total 13,900)
export const TREND_DATA: TrendPoint[] = [
  { month: 'Oct', search: 920, meta: 740, portals: 440 },
  { month: 'Nov', search: 1080, meta: 820, portals: 500 },
  { month: 'Dec', search: 1260, meta: 980, portals: 560 },
  { month: 'Jan', search: 1440, meta: 1120, portals: 640 },
  { month: 'Feb', search: 1555, meta: 1205, portals: 640 },
];

export const CHANNEL_DATA: ChannelMixItem[] = [
  { name: 'Google Search', value: 45, leads: '6,255', color: CHART_COLORS.search },
  { name: 'Meta Ads (FB/IG)', value: 35, leads: '4,865', color: CHART_COLORS.meta },
  { name: 'Property Portals', value: 15, leads: '2,085', color: CHART_COLORS.portals },
  { name: 'Native / Other', value: 5, leads: '695', color: CHART_COLORS.native },
];

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    label: 'Raw Leads',
    detail: 'All captured enquiries across paid channels',
    value: 13900,
    pct: 100,
    color: CHART_COLORS.meta,
  },
  {
    label: 'Qualified Leads',
    detail: 'CRM-verified buyer intent (35% of raw)',
    value: 4865,
    pct: 35,
    color: CHART_COLORS.search,
  },
  {
    label: 'Site Walk-ins',
    detail: 'L2W — visits completed at project site (19%)',
    value: 2641,
    pct: 19,
    color: CHART_COLORS.portals,
  },
  {
    label: 'Bookings',
    detail: 'Confirmed unit sales (3.3% of raw leads)',
    value: 453,
    pct: 3.3,
    color: CHART_COLORS.native,
  },
];

// All 6 AI & Antigravity workflow modules
export const AI_WORKFLOWS: AIWorkflowModule[] = [
  {
    id: 'antigravity-portfolio',
    title: 'Antigravity Rapid Web & Tool Builder',
    category: 'Antigravity',
    stack: ['Google Antigravity', 'React', 'TypeScript', 'Tailwind'],
    summary:
      'Using Google Antigravity to plan, design, build, and iterate interactive dashboards, landing pages, and portfolio experiences directly from business requirements.',
    workflowSteps: [
      'Translate campaign KPIs & requirements into structured component specs',
      'Delegate multi-file UI builds and theme refactors to coding agents',
      'Verify responsive layouts, contrast, and live data flows in-browser',
      'Iterate quickly with versioned commits and zero manual boilerplate',
    ],
    outcome: 'Cuts prototype-to-live turnaround from days to a single working session.',
  },
  {
    id: 'antigravity-analytics',
    title: 'Automated Campaign QA & Reporting Agent',
    category: 'Antigravity',
    stack: ['Google Antigravity', 'SQL', 'Excel Macros', 'Power BI'],
    summary:
      'AI-assisted analysis pipeline that structures raw media exports, surfaces anomalies in CPL and lead-to-walk-in ratios, and generates executive summary views.',
    workflowSteps: [
      'Ingest multi-channel CSV exports (Google, Meta, Property Portals)',
      'Standardize project naming, campaign stages, and funnel attribution',
      'Flag sudden CPL spikes, drop-offs in L2W%, and pacing gaps',
      'Export clean summary tables ready for Power BI & stakeholder decks',
    ],
    outcome: 'Eliminates repetitive weekly spreadsheet cleanup across 10+ live projects.',
  },
  {
    id: 'strategic-intelligence',
    title: 'Strategic Intelligence Hub',
    category: 'Google AI Studio',
    stack: ['Google AI Studio', 'Gemini', 'Media Planning'],
    summary:
      'Core strategic analysis and decision-support prototype built in Google AI Studio for real-estate launch planning and competitive benchmarking.',
    workflowSteps: [
      'Synthesize micro-market trends, buyer personas, and competitor spend',
      'Stress-test budget allocation scenarios across search, social, and portals',
      'Generate structured launch checklists and go-live timelines',
    ],
    outcome: 'Faster launch readiness aligned with regional revenue targets.',
    externalUrl:
      'https://aistudio.google.com/apps/3abb3440-d623-4420-95d6-506ffa4b52f2?showPreview=true&showAssistant=true',
    externalLabel: 'Open in AI Studio',
  },
  {
    id: 'market-predictor',
    title: 'Market & Funnel Predictor',
    category: 'Google AI Studio',
    stack: ['Google AI Studio', 'Gemini', 'Forecasting'],
    summary:
      'Predictive modeling assistant for estimating expected leads, walk-ins, and booking pace based on historical CPL and channel mix.',
    workflowSteps: [
      'Feed historical campaign pacing and seasonal conversion ratios',
      'Simulate spend reallocations across high-intent channels',
      'Compare optimistic, base, and conservative booking forecasts',
    ],
    outcome: 'Clearer spend decisions before committing quarterly budgets.',
    externalUrl:
      'https://aistudio.google.com/apps/f37acaad-3d9a-4a34-9830-d55a8b84844d?showPreview=true&showAssistant=true',
    externalLabel: 'Open in AI Studio',
  },
  {
    id: 'martech-crm-flow',
    title: 'Lead-to-CRM Automation Pipeline',
    category: 'Automation',
    stack: ['N8N', 'Make.com', 'Salesforce', 'LeadSquared'],
    summary:
      'End-to-end lead routing, instant WhatsApp acknowledgement, call-centre sync, and automated follow-up triggers connected directly to ad platforms.',
    workflowSteps: [
      'Capture instant leads from Meta, Google, and landing pages via webhook',
      'Deduplicate, enrich project metadata, and assign sales ownership',
      'Push directly into Salesforce / LeadSquared / HubSpot in real time',
      'Trigger instant WhatsApp welcome & call-centre callback SLA',
    ],
    outcome: 'Higher qualified lead velocity and zero manual CSV lead uploads.',
    externalUrl:
      'https://aistudio.google.com/apps/drive/1HT8CyWWsjN1Bu_a8joQdBvL-Hdh5N9d5?showPreview=true&showAssistant=true',
    externalLabel: 'View Prototype',
  },
  {
    id: 'power-apps-ops',
    title: 'Power Apps Campaign Ops Suite',
    category: 'Automation',
    stack: ['Power Apps', 'Power BI', 'HubSpot'],
    summary:
      'Custom internal tracking workflows connecting creative approvals, go-live timelines, and regional KPI scorecards into one streamlined hub.',
    workflowSteps: [
      'Centralize creative briefs, media plans, and launch dependencies',
      'Automate approval reminders to protect go-live deadlines',
      'Feed live status updates straight into executive reporting views',
    ],
    outcome: 'Contributed to cutting project go-live timelines by 20%.',
    externalUrl:
      'https://aistudio.google.com/apps/9feb8891-576d-4396-9856-d9271a1389ce?showPreview=true&showAssistant=true',
    externalLabel: 'View Analytics Hub',
  },
];

// All 5 structured roles with complete highlights preserved
export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: 'Account Manager (Secondment at Godrej Properties)',
    company: 'Madison India',
    period: 'Sept 2023 – Present',
    location: 'Mumbai',
    description:
      'Acting as spokesperson at Godrej Properties managing the MMR region across 4 launches and 6 sustenance projects including Godrej Reserve, Godrej Horizon, Godrej City, and plotted developments across MMR.',
    highlights: [
      'Managed ₹6 Cr quarterly budget, lifting revenue by 10%',
      'Reduced go-live timelines by 20% across concurrent launches',
      'Maintained Cost of Marketing strictly under 2%',
    ],
    tags: ['Real Estate', 'Budgeting', 'KPI Ownership'],
  },
  {
    id: 2,
    role: 'Asst. Marketing Manager – Digital',
    company: 'Mahindra Lifespaces',
    // TODO: confirm overlap dates with Amey (matches original constants.ts)
    period: 'Sept 2022 – Aug 2023',
    location: 'Mumbai (Worli)',
    description:
      'Led digital growth across Pune and Chennai markets alongside Mumbai projects including Mahindra Citadel and Mahindra Alcove, pairing full-funnel performance ads with social media and YouTube.',
    highlights: [
      '60% digital revenue growth in Chennai & 40% in Pune',
      'Lifted L2W ratio to 18–20% with 35% qualified leads',
      'Optimized overall digital spend by 15%',
    ],
    tags: ['Performance', 'YouTube & Social', 'Funnel Growth'],
  },
  {
    id: 3,
    role: 'Digital Marketing Manager',
    company: 'Xanadu Realty',
    // TODO: confirm overlap dates with Amey (matches original constants.ts)
    period: 'Sept 2022 – Aug 2023',
    location: 'Mumbai',
    description:
      'Executed performance marketing, brand engagement, and media budgeting across residential real-estate portfolios with tight call-centre and CRM tracking.',
    highlights: [
      'Aligned lead-to-walk-in and walk-in-to-booking targets',
      'Integrated call-centre workflows for cleaner lead attribution',
    ],
    tags: ['CRM Integration', 'Media Planning', 'Call Centre Ops'],
  },
  {
    id: 4,
    role: 'Digital Marketing Specialist',
    company: 'Proptech Solutions',
    period: 'March 2022 – Sept 2022',
    location: 'Mumbai',
    description:
      'Drove customer acquisition through paid digital channels and organic SEO for plotted development projects across Navi Mumbai.',
    highlights: ['Multi-channel acquisition & local SEO execution'],
    tags: ['SEO', 'Lead Generation', 'PropTech'],
  },
  {
    id: 5,
    role: 'Sales Executive',
    company: 'Forbinary Technologies',
    period: 'May 2019 – Aug 2021',
    location: 'Mumbai',
    description:
      'Owned sales and revenue generation for a SaaS platform empowering SMEs to build branded mobile apps, bridging customer insights into product roadmaps.',
    highlights: ['B2B SaaS outreach, demos, and revenue closing'],
    tags: ['SaaS', 'B2B Sales', 'Market Insights'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'dmce',
    institution: 'Datta Meghe College of Engineering',
    degree: 'B.E. in Mechanical Engineering',
    period: '2012 – 2016',
  },
  {
    id: 'fr-agnel',
    institution: 'Fr. Agnels Polytechnic',
    degree: 'Diploma in Mechanical Engineering',
    period: '2008 – 2012',
  },
];

export const QUICK_FAQS: FaqItem[] = [
  {
    id: 'availability',
    question: 'Are you open to new roles or consulting?',
    answer:
      'Yes — available for Performance Marketing leadership, MarTech/CRM automation, BI dashboard architecture, and Google Antigravity workflow consulting.',
  },
  {
    id: 'expertise',
    question: 'What are your core strengths?',
    answer:
      'Full-funnel paid media (Google, Meta, LinkedIn, YouTube), executive analytics (Power BI, Tableau, GA4, SQL), and CRM automation (Salesforce, LeadSquared, N8N, Make).',
  },
  {
    id: 'portfolio',
    question: 'Which real-estate brands have you worked on?',
    answer:
      'Key work spans Godrej Reserve, Godrej Horizon, Godrej City, Godrej MMR Plotted Projects, Mahindra Citadel (Pune), and Mahindra Alcove (Mumbai).',
  },
  {
    id: 'ai',
    question: 'How do you use Google Antigravity & AI?',
    answer:
      'I prototype reporting hubs, automated campaign QA checks, funnel forecasting models, and interactive web tools using Antigravity and Google AI Studio.',
  },
];