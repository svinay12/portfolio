export const siteConfig = {
  name: "Vinay Sharma",
  role: "Node.js Backend Developer",
  heroLabel: "Backend Node Developer · 3+ Years",
  tagline:
    "Designing scalable RESTful APIs and production-grade backend systems.",
  description:
    "Results-driven Node.js Backend Developer with 3+ years of experience building scalable RESTful APIs and full-stack web applications across HR management, wellness booking, and on-demand services.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinaysharma.dev",
  ogImage: "/og-image.png",
  email: "vinsharex@gmail.com",
  phone: "+91 7987242458",
  location: "Indore, India",
  availability: "Open to opportunities",
  responseTime: "Within 24 hours",
  preferredContact: "Email or LinkedIn",
  links: {
    linkedin: "https://linkedin.com/in/vinay-sharma-9a837b187",
  },
  stats: {
    experience: "3+",
    projects: "4+",
    technologies: "20+",
  },
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2020 — 2023",
    institution: "Devi Ahilya Vishwavidyalaya (DAVV), Indore",
  },
  certification: {
    title: "Information Technology Education Program (ITEP)",
    year: "2023",
    institution: "InfoBeans Foundation, Indore",
  },
} as const;
