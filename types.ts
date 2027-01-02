export interface ProfileInfo {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  headlineTagline: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  linkedin: string;
  linkedinLabel: string;
  location: string;
  availability: string;
  photoUrl?: string;
  resumeUrl?: string;
}

export interface HeroHighlight {
  value: string;
  label: string;
  sublabel: string;
}

export type SkillPillarId = 'performance' | 'analytics' | 'ai' | 'martech';

export interface OrbitSkill {
  id: string;
  label: string;
  pillar: SkillPillarId;
  pillarLabel: string;
  angle: number;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  indexLabel: string;
  title: string;
  developer: string;
  location: string;
  category: 'Godrej Properties' | 'Mahindra Lifespaces' | 'Plotted & MMR';
  role: string;
  timeline: string;
  summary: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  isSample: boolean;
  sampleNote?: string;
  metrics: ProjectMetric[];
  goals: string[];
  achievements: string[];
  tags: string[];
  officialUrl?: string;
  image: string;
  fallbackImage: string;
  imagePosition?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface SkillPillar {
  id: SkillPillarId;
  title: string;
  subtitle: string;
  description: string;
  icon: 'Megaphone' | 'BarChart3' | 'Sparkles' | 'Layers';
  skills: string[];
}

export interface ProficiencyMetric {
  name: string;
  level: number;
  label: string;
  barClass: string;
}

export interface AIWorkflowModule {
  id: string;
  title: string;
  category: 'Antigravity' | 'Google AI Studio' | 'Automation';
  stack: string[];
  summary: string;
  workflowSteps: string[];
  outcome: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface DashboardKpi {
  id: string;
  label: string;
  value: string;
  explanation: string;
  note: string;
  data: { v: number }[];
  type: 'area' | 'bar';
  color: string;
}

export interface TrendPoint {
  month: string;
  search: number;
  meta: number;
  portals: number;
}

export interface ChannelMixItem {
  name: string;
  value: number;
  leads: string;
  color: string;
}

export interface FunnelStage {
  label: string;
  detail: string;
  value: number;
  pct: number;
  color: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
