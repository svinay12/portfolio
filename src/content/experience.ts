import type { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "brain-inventory",
    company: "Brain Inventory",
    role: "Backend Developer",
    period: "Jun 2025 — Present",
    summary:
      "Building scalable backend systems for on-demand service booking and HR management platforms — RESTful APIs, real-time features, and cloud integrations.",
    challenges: [
      "Real-time booking flows with live location tracking and in-app communication",
      "Multi-role access control across customers, providers, staff, and admins",
      "Performance optimization for high-traffic API endpoints",
    ],
    contributions: [
      "Hanat: Developed RESTful APIs for booking, user, and service management with Socket.io for live tracking and chat",
      "Hanat: Built JWT authentication with role-based access control and integrated AWS S3, Firebase, Twilio, and WhatsApp",
      "Hanat: Optimized PostgreSQL queries and implemented Redis caching to improve API response times",
      "HRMS: Developing RESTful APIs for payroll, attendance, and performance modules on microservices architecture",
      "HRMS: Implementing role-based access control and multi-level approval workflows",
      "Conducting code reviews and providing architectural guidance to frontend and backend teams",
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Socket.io",
      "Docker",
    ],
    impact:
      "Delivering production-ready modules across two enterprise platforms while maintaining code quality through rigorous PR reviews.",
  },
  {
    id: "throughout-technology",
    company: "Throughout Technology",
    role: "Backend Developer",
    period: "Apr 2023 — Jun 2025",
    summary:
      "Engineered backend systems for HR management and wellness booking platforms — scalable APIs, validation layers, and cross-team collaboration.",
    challenges: [
      "Multi-level role-based architecture for Super Admin, Vendors, Clients, and Employees",
      "End-to-end HRMS modules with approval workflows and real-time notifications",
      "Maintaining code quality and meeting sprint deadlines across concurrent projects",
    ],
    contributions: [
      "HRMS: Engineered scalable RESTful APIs for attendance, payroll, leave, and performance tracking",
      "HRMS: Applied Joi validation across all API endpoints for robust input sanitization",
      "HRMS: Integrated real-time notifications and dynamic reporting dashboards",
      "Sura360: Designed multi-level RBAC architecture for wellness and beauty booking platform",
      "Sura360: Built vendor modules for localized services, staff scheduling, and availability management",
      "Reviewed pull requests and provided backend architecture suggestions to the team",
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "Ruby on Rails",
      "AWS",
      "Docker",
      "Microservices",
    ],
    impact:
      "Shipped core HRMS and Sura360 modules on schedule with consistent code review standards across agile sprints.",
  },
];
