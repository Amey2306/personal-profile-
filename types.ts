export interface ProfileInfo {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  headlineTagline: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  linkedinLabel: string;
  location: string;
  availability: string;
  photoUrl?: string;
  resumeUrl?: string;
}

export interface Project {
  title: string;
  developer: string;
  location: string;
  category:
    | 'Godrej Properties'
    | 'Mahindra Lifespaces'
    | 'Plotted & MMR'
    | 'AI & SaaS';
  description: string;
  impact: string;
  tags: string[];
  link: string;
  officialUrl?: string;
  image: string;
  fallbackImage: string;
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

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: string[];
  icon: 'Megaphone' | 'Sparkles' | 'BarChart' | 'TrendingUp';
  accent: 'amber' | 'teal' | 'ink';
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

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
