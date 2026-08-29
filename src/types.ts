export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  nativeTitle?: string;
  category: string;
  tagline: string;
  description: string;
  detailedScope: string[];
  techStack: string[];
  role: string;
  featured?: boolean;
  fullWidth?: boolean;
  statusBadge: string;
  accentColor: string;
  visualType: 'civic' | 'med' | 'business' | 'textile';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  currentNote?: string;
  badge?: string;
}

export interface WritingItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  synopsis: string;
  fullAbstract: string;
  keyThemes: string[];
  hasInfographic?: boolean;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  scope: string;
  type: 'Executive' | 'Design & Brand' | 'Ambassadorship' | 'Civic';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  notes?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
  description: string;
}
