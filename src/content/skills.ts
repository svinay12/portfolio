import type { SkillDomain } from "@/types";

export const skillDomains: SkillDomain[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    description:
      "RESTful APIs, authentication, microservices, and server-side logic built for scale and reliability.",
    technologies: [
      "Node.js",
      "Express.js",
      "NestJS",
      "TypeScript",
      "Microservices",
      "Socket.io",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description:
      "User-facing interfaces with React — reusable components, responsive layouts, and polished UX.",
    technologies: ["React.js", "JavaScript", "HTML", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "database",
    title: "Databases & Caching",
    description:
      "Data modeling, query optimization, and caching strategies for high-performance applications.",
    technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description:
      "Deploying and operating production systems on AWS with containerized workflows.",
    technologies: ["AWS (EC2, S3, Lambda, Amplify)", "Docker", "CI/CD", "Heroku"],
  },
  {
    id: "testing",
    title: "Testing & API Tools",
    description:
      "Reliable APIs through validation, documentation, and automated testing practices.",
    technologies: ["Jest", "Mocha", "Postman", "Swagger", "Joi"],
  },
  {
    id: "tooling",
    title: "Tools & Collaboration",
    description:
      "Version control, code reviews, and cross-functional delivery in agile environments.",
    technologies: ["Git", "GitHub", "Bitbucket", "JWT", "Firebase", "Twilio"],
  },
];
