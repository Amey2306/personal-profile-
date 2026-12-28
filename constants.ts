import {
  ProfileInfo,
  Project,
  Experience,
  SkillCategory,
  AIWorkflowModule,
} from './types';

export const PROFILE: ProfileInfo = {
  name: 'Amey Shinde',
  firstName: 'Amey',
  lastName: 'Shinde',
  role: 'Digital Marketing Manager & MarTech Strategist',
  headlineTagline: 'Performance Marketing · AI Workflows · Data Analytics',
  summary:
    'I bridge performance marketing, AI automation, and executive analytics to scale revenue across 10+ concurrent campaigns—combining paid media precision with Antigravity agent workflows, CRM integrations, and decision-ready BI dashboards.',
  email: 'ameyshinde2391@gmail.com',
  phone: '+91 90041 43320',
  phoneHref: '+919004143320',
  linkedin: 'https://www.linkedin.com/in/ameyshinde23/',
  linkedinLabel: 'linkedin.com/in/ameyshinde23',
  location: 'Mumbai, India',
  availability: 'Available for Strategy, MarTech & AI Consulting',
  photoUrl: undefined,
  resumeUrl: undefined,
};

export const RESUME_CONTEXT = `
Name: Amey Shinde
Role: Digital Marketing Manager & MarTech Strategist
Email: ameyshinde2391@gmail.com
Phone: +91 90041 43320
LinkedIn: https://www.linkedin.com/in/ameyshinde23/
Location: Mumbai, India

Summary:
I am a high-performance Digital Marketing Manager known for a "Never Give Up" attitude. I specialize in MarTech, CRM integrations, AI workflows (Google Antigravity, Google AI Studio, Gemini), and end-to-end performance marketing across Google, Meta, LinkedIn, and Pinterest. I manage 10+ complex projects simultaneously, delivering creative strategy, automation (N8N, Make.com, Power Apps), and advanced analytics dashboards (Power BI, Tableau, GA4, Excel, SQL).

Key Real Estate Projects:
- Godrej Reserve (Kandivali East, Mumbai)
- Godrej Horizon (Dadar-Wadala, Mumbai)
- Godrej City (Panvel, Navi Mumbai)
- Godrej Woodside Estate & all Godrej MMR Region Plotted Projects
- Mahindra Citadel (Pimpri, Pune)
- Mahindra Alcove (Chandivali, Mumbai)

Skills:
- Performance Marketing: Google Ads, Meta Ads (Facebook/Instagram), LinkedIn Ads, Pinterest Ads, Twitter Ads, WhatsApp Marketing, YouTube Ads, Native Ads.
- AI & Antigravity Workflows: Google Antigravity, Agentic Prototyping, Google AI Studio, Gemini API, N8N, Make.com, Power Apps, Prompt Engineering.
- Data Analytics & Dashboards: Power BI, Tableau, Google Analytics 4, Microsoft Clarity, Looker Studio, Advanced Excel (Pivots, Macros), SQL Basics.
- Strategy & CRM: Media Planning, Campaign Execution, Creative Strategy, Budget Optimization, Salesforce, LeadSquared, HubSpot.

Experience:
1. Madison India / Account Manager (Secondment at Godrej Properties) — Sept 2023 - PRESENT, Mumbai
   - Acting as spokesperson at Godrej Properties.
   - Managing MMR region (4 Launches, 6 Sustenance Projects) including Godrej Reserve, Godrej Horizon, Godrej City, and plotted projects across MMR.
   - Managed 6Cr Budget in a Quarter, increasing revenue by 10%.
   - Minimized Go-live Date by 20%, kept Cost of Marketing < 2%.

2. Mahindra Lifespaces / Asst Marketing Manager - Digital — Sept 2022 - Aug 2023, Mumbai (Worli)
   - Key projects include Mahindra Citadel (Pune) and Mahindra Alcove (Mumbai).
   - Achieved 60% Revenue increment through Digital in Chennai and 40% in Pune.
   - Significant jump in L2W ratio (18-20%), 35% Qualified leads.
   - Budget optimisation by 15%.

3. Xanadu Realty / Digital Marketing Manager — Sept 2022 - Aug 2023, Mumbai
4. Proptech Solutions / Digital Marketing — March 2022 - Sept 2022, Mumbai
5. Forbinary Technologies / Sales Executive — May 2019 - Aug 2021, Mumbai
6. KHS Innovation and Engineering — Aug 2017 - Sept 2019
7. AGS Technologies / Jr. Engineer — July 2016 - July 2017
`;

export const HERO_HIGHLIGHTS = [
  { value: '₹6 Cr', label: 'Quarterly Budget Managed', accent: 'amber' as const },
  { value: '10+', label: 'Concurrent Projects', accent: 'teal' as const },
  { value: '<2%', label: 'Cost of Marketing', accent: 'amber' as const },
  { value: '60%', label: 'Chennai Revenue Lift', accent: 'teal' as const },
];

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

export const TOP_DASHBOARD_PROJECTS = [
  {
    rank: 1,
    name: 'Godrej City',
    location: 'Panvel, Navi Mumbai',
    metric: '₹ 2,359 CPL',
    delta: '96 Bookings',
    isSample: true,
    thumb:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/ee17153e-8377-4abb-9549-1f379065d8fd.jpg',
    fallback: '/images/godrej-city.jpg',
  },
  {
    rank: 2,
    name: 'Godrej Woodside & MMR Plots',
    location: 'Karjat · Khalapur · MMR',
    metric: '₹ 3,800 CPL',
    delta: '1,850 Leads',
    isSample: true,
    thumb:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/image-43-cmqgh9g2k0025fsph2vptgwt2.webp',
    fallback: '/images/plotted-mmr.jpg',
  },
  {
    rank: 3,
    name: 'Godrej Horizon',
    location: 'Dadar–Wadala, Mumbai',
    metric: '₹ 4,247 CPL',
    delta: '1,524 Leads',
    isSample: true,
    thumb:
      'https://housing-images.n7net.in/4f2250e8/71e9bbcfdb6d01763952570e34fd1671/v0/large/godrej_horizon-wadala-mumbai-godrej_properties_ltd.jpeg',
    fallback: '/images/dashboard-skyline.jpg',
  },
  {
    rank: 4,
    name: 'Godrej Reserve',
    location: 'Kandivali East, Mumbai',
    metric: '₹ 5,686 CPL',
    delta: '2,778 Leads',
    isSample: true,
    thumb:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/60b39176-56e2-49f6-b8c0-c0c673b3d7c3.webp',
    fallback: '/images/godrej-launch.jpg',
  },
  {
    rank: 5,
    name: 'Mahindra Citadel',
    location: 'Pimpri, Pune',
    metric: '+40% Pune Rev',
    delta: 'Portfolio Highlight',
    isSample: false,
    thumb:
      'https://housing-images.n7net.in/4f2250e8/ea9e105899215b48ea50aa657c2fd525/v0/large/mahindra_citadel_phase_1-pimpri-pune-mahindra_lifespaces.jpeg',
    fallback: '/images/mahindra-citadel.jpg',
  },
  {
    rank: 6,
    name: 'Mahindra Alcove',
    location: 'Chandivali, Mumbai',
    metric: '18–20% L2W',
    delta: 'Portfolio Highlight',
    isSample: false,
    thumb:
      'https://img.staticmb.com/mbimages/project/2022/08/22/Project-Photo-7-Mahindra-Alcove-Mumbai-5231981_345_1366.jpg',
    fallback: '/images/mahindra-alcove.jpg',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Godrej Reserve',
    developer: 'Godrej Properties',
    location: 'Kandivali East, Mumbai',
    category: 'Godrej Properties',
    description:
      'High-intent digital launch and sustained luxury demand generation across Google, Meta, and property portals—tracking full-funnel CPL, site walk-ins, and regional booking KPIs.',
    impact: '2,778 leads (sample)',
    tags: ['Luxury Launch', 'Performance Ads', 'MMR'],
    link: '#dashboards',
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-reserve',
    image:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/60b39176-56e2-49f6-b8c0-c0c673b3d7c3.webp',
    fallbackImage: '/images/godrej-launch.jpg',
  },
  {
    title: 'Godrej Horizon',
    developer: 'Godrej Properties',
    location: 'Dadar–Wadala, Mumbai',
    category: 'Godrej Properties',
    description:
      'End-to-end campaign strategy, media budgeting, and reporting for South-Central Mumbai residences with disciplined lead qualification and CRM attribution.',
    impact: '1,524 leads (sample)',
    tags: ['South-Central', 'Media Planning', 'CRM'],
    link: '#dashboards',
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-horizon',
    image:
      'https://housing-images.n7net.in/4f2250e8/71e9bbcfdb6d01763952570e34fd1671/v0/large/godrej_horizon-wadala-mumbai-godrej_properties_ltd.jpeg',
    fallbackImage: '/images/dashboard-skyline.jpg',
  },
  {
    title: 'Godrej City',
    developer: 'Godrej Properties',
    location: 'Panvel, Navi Mumbai',
    category: 'Godrej Properties',
    description:
      'Township-scale performance marketing and funnel optimization across Navi Mumbai—driving efficient CPL and strong walk-in-to-booking momentum.',
    impact: '₹2,359 CPL · 96 bookings',
    tags: ['Township', 'Navi Mumbai', 'Lead-to-Booking'],
    link: '#dashboards',
    officialUrl:
      'https://www.godrejproperties.com/mumbai/residential/godrej-city-panvel',
    image:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/ee17153e-8377-4abb-9549-1f379065d8fd.jpg',
    fallbackImage: '/images/godrej-city.jpg',
  },
  {
    title: 'Godrej MMR Plotted Projects',
    developer: 'Godrej Properties',
    location: 'Karjat · Khalapur · MMR Region',
    category: 'Plotted & MMR',
    description:
      'Regional management across Godrej’s MMR plotted developments (including Woodside Estate & Hillview corridor), scaling investor & second-home demand with unified dashboards.',
    impact: 'Multi-Project MMR Portfolio',
    tags: ['Plotted Dev', 'MMR Region', 'Regional Strategy'],
    link: '#dashboards',
    officialUrl:
      'https://www.godrejproperties.com/mumbai/plotted/godrej-woodside-estate',
    image:
      'https://gplwebsitecdnblob.blob.core.windows.net/godrej-cdn/Images/image-43-cmqgh9g2k0025fsph2vptgwt2.webp',
    fallbackImage: '/images/plotted-mmr.jpg',
  },
  {
    title: 'Mahindra Citadel',
    developer: 'Mahindra Lifespaces',
    location: 'Pimpri, Pune',
    category: 'Mahindra Lifespaces',
    description:
      'Full-funnel digital acquisition, YouTube & social presence, and lead quality optimization for Mahindra Lifespaces in Pune—contributing to 40% digital revenue growth in Pune.',
    impact: '+40% Pune Revenue',
    tags: ['Pune Market', 'Performance', 'YouTube'],
    link: '#experience',
    officialUrl:
      'https://www.mahindralifespaces.com/residential/pune-properties/mahindra-citadel/',
    image:
      'https://housing-images.n7net.in/4f2250e8/ea9e105899215b48ea50aa657c2fd525/v0/large/mahindra_citadel_phase_1-pimpri-pune-mahindra_lifespaces.jpeg',
    fallbackImage: '/images/mahindra-citadel.jpg',
  },
  {
    title: 'Mahindra Alcove',
    developer: 'Mahindra Lifespaces',
    location: 'Chandivali, Mumbai',
    category: 'Mahindra Lifespaces',
    description:
      'Digital performance, brand sustenance, and funnel-ratio improvements for Chandivali residences in Mumbai, pairing high-intent search with targeted social retargeting.',
    impact: '18–20% L2W Benchmark',
    tags: ['Mumbai', 'Sustenance', 'L2W Optimization'],
    link: '#experience',
    image:
      'https://img.staticmb.com/mbimages/project/2022/08/22/Project-Photo-7-Mahindra-Alcove-Mumbai-5231981_345_1366.jpg',
    fallbackImage: '/images/mahindra-alcove.jpg',
  },
  {
    title: 'Antigravity AI & Analytics Suite',
    developer: 'Personal Lab',
    location: 'BI & Automation',
    category: 'AI & SaaS',
    description:
      'Custom AI-assisted marketing prototypes, interactive BI dashboards, and CRM lead-routing pipelines built with Google Antigravity, AI Studio, N8N, and Power BI.',
    impact: 'Agent Workflows · BI',
    tags: ['Antigravity', 'Power BI', 'N8N'],
    link: '#ailab',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: '/images/ai-studio.jpg',
  },
  {
    title: 'Forbinary SaaS Sales & Strategy',
    developer: 'Forbinary Technologies',
    location: 'Mumbai · B2B',
    category: 'AI & SaaS',
    description:
      'Empowered SMEs to launch branded mobile apps on a SaaS platform—driving B2B sales revenue, outreach funnels, and structured customer product feedback.',
    impact: 'B2B Revenue · GTM',
    tags: ['SaaS', 'B2B Sales', 'Strategy'],
    link: '#experience',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    fallbackImage: '/images/saas-strategy.jpg',
  },
];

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

export const SKILLS: SkillCategory[] = [
  {
    title: 'Data Analytics & BI',
    subtitle: 'Dashboards, SQL & Attribution',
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
    icon: 'BarChart',
    accent: 'teal',
  },
  {
    title: 'AI & Antigravity',
    subtitle: 'Agentic Building & Automation',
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
    icon: 'Sparkles',
    accent: 'amber',
  },
  {
    title: 'Ad Platforms',
    subtitle: 'Full-Funnel Acquisition',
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
    icon: 'Megaphone',
    accent: 'ink',
  },
  {
    title: 'Strategy & CRM',
    subtitle: 'Execution & Revenue Ops',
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
    icon: 'TrendingUp',
    accent: 'amber',
  },
];

export const PROFICIENCY_METRICS = [
  {
    name: 'Performance Marketing',
    level: 95,
    colorClass: 'bg-amber-warm',
    label: 'Google, Meta, LinkedIn',
  },
  {
    name: 'Data Analytics & Dashboards',
    level: 90,
    colorClass: 'bg-teal-deep',
    label: 'Power BI, Tableau, GA4, Excel',
  },
  {
    name: 'AI & Antigravity Workflows',
    level: 88,
    colorClass: 'bg-amber-deep',
    label: 'Antigravity, AI Studio, N8N',
  },
  {
    name: 'MarTech & CRM Automation',
    level: 92,
    colorClass: 'bg-teal-deep',
    label: 'Salesforce, LeadSquared, Make',
  },
  {
    name: 'Project & Budget Leadership',
    level: 94,
    colorClass: 'bg-ink',
    label: '10+ threads · ₹6 Cr/qtr',
  },
];