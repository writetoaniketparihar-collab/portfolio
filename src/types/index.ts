export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  bullets: string[];
  type: "startup" | "enterprise" | "founder" | "fractional";
}

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  description: string;
}

export interface AIProductItem {
  name: string;
  description: string;
  stat: string;
  statLabel: string;
  tech: string[];
  link?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  years: string;
  note?: string;
}

export interface PortfolioItem {
  title: string;
  company: string;
  description: string;
  highlights: string[];
  detail: {
    context: string;
    problem: string;
    approach: string;
    impact: string;
  };
}

export interface SiteContent {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  linkedin: string;
  summary: string;
  heroHeadline: string[];
  metrics: MetricItem[];
  experience: ExperienceItem[];
  portfolio: PortfolioItem[];
  aiProducts: AIProductItem[];
  skills: SkillCategory[];
  mentorship: { stat: string; label: string; link?: string }[];
  education: EducationItem[];
}
