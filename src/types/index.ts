export interface PhilosophyPrinciple {
  id: string;
  title: string;
  description: string;
}

export interface AboutChapter {
  id: string;
  title: string;
  content: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  challenges: string[];
  contributions: string[];
  technologies: string[];
  impact: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  github?: string;
  live?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  year: string;
}

export interface TechStackCategory {
  id: string;
  title: string;
  items: string[];
}

export interface GitHubStat {
  label: string;
  value: string;
}
