import type { AchievementItem, TechStackCategory, GitHubStat } from "@/types";

export const achievements: AchievementItem[] = [
  {
    id: "ach-1",
    title: "3+ Years Production Experience",
    description:
      "Delivered backend systems across HRMS, wellness booking, and on-demand service platforms in agile, cross-functional teams.",
    year: "2025",
  },
  {
    id: "ach-2",
    title: "Selecta Charts — Award-Winning Platform",
    description:
      "Contributed to a multi award-winning Caribbean music streaming platform serving thousands of listeners and hundreds of artists.",
    year: "2024",
  },
  {
    id: "ach-3",
    title: "ITEP Certification",
    description:
      "Completed Information Technology Education Program at InfoBeans Foundation, Indore — intensive industry training.",
    year: "2023",
  },
  {
    id: "ach-4",
    title: "Code Review & Quality Leadership",
    description:
      "Consistently reviewed pull requests and upheld code quality standards while mentoring backend teams on best practices.",
    year: "2024",
  },
];

export const techStackCategories: TechStackCategory[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["JavaScript", "TypeScript"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    items: ["Node.js", "Express.js", "NestJS", "React.js"],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda, Amplify)", "Docker", "CI/CD", "Heroku"],
  },
  {
    id: "tools",
    title: "Testing & Tools",
    items: ["Jest", "Mocha", "Postman", "Swagger", "Git", "GitHub", "Bitbucket"],
  },
];

export const githubStats: GitHubStat[] = [
  { label: "Years Experience", value: "3+" },
  { label: "Production Projects", value: "4+" },
  { label: "Tech Stack", value: "20+" },
  { label: "Domains", value: "3" },
];
