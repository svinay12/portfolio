import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    id: "hanat",
    title: "Hanat",
    tagline: "On-demand service booking marketplace",
    overview:
      "A full-stack marketplace connecting customers with verified service providers — featuring real-time booking, live location tracking, multi-role user management, payment processing, invoice generation, and integrated communication tools.",
    problem:
      "Customers needed a reliable platform to discover, book, and track on-demand services with real-time updates and secure multi-party interactions.",
    solution:
      "Built RESTful APIs for booking and service management with Socket.io for live tracking and chat, JWT-based RBAC across Customer, Provider, Staff, and Admin roles, and integrations with AWS S3, Firebase, Twilio, and WhatsApp.",
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Socket.io",
    ],
    highlights: [
      "Real-time location tracking and in-app chat via Socket.io",
      "Secure JWT authentication with multi-role access control",
      "PostgreSQL query optimization and Redis caching for faster API responses",
      "Third-party integrations: AWS S3, Firebase, Twilio, WhatsApp",
    ],
  },
  {
    id: "sura360",
    title: "Sura360",
    tagline: "Wellness & beauty booking platform",
    overview:
      "An all-in-one platform for booking spa, massage, beauty, and dental services — available at partnered venues or at the customer's preferred location such as home or hotel, with secure payments and certified professionals.",
    problem:
      "Wellness businesses needed a scalable system to manage multi-vendor services, employee scheduling, and seamless client booking across locations.",
    solution:
      "Designed a multi-level role-based architecture (Super Admin → Vendors → Clients → Employees) with vendor-specific modules for localized services, staff management, and availability — backed by a secure Node.js backend.",
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "AWS",
    ],
    highlights: [
      "Multi-level RBAC: Super Admin, Vendors, Clients, Employees",
      "Vendor modules for localized services and employee scheduling",
      "Seamless client booking flows with secure payment integration",
      "PR reviews and backend architecture guidance for the team",
    ],
  },
  {
    id: "hrms",
    title: "HRMS",
    tagline: "Human resource management system",
    overview:
      "A comprehensive HR platform digitalizing end-to-end processes — recruitment, employee management, payroll, attendance, leave management, and performance tracking on a microservices architecture.",
    problem:
      "Organizations required a unified digital platform to replace fragmented HR workflows with role-based access, approval chains, and real-time reporting.",
    solution:
      "Engineered scalable RESTful APIs for core HRMS modules with RBAC, multi-level approval workflows, Joi validation on all endpoints, and real-time notifications with dynamic reporting dashboards.",
    technologies: [
      "Node.js",
      "PostgreSQL",
      "Ruby on Rails",
      "Bootstrap",
      "AWS",
      "Docker",
      "Microservices",
    ],
    highlights: [
      "RESTful APIs for attendance, payroll, leave, and performance modules",
      "Role-based access control with multi-level approval workflows",
      "Joi validation for robust input sanitization across all endpoints",
      "Real-time notifications and dynamic reporting dashboards",
    ],
  },
  {
    id: "selecta-charts",
    title: "Selecta Charts",
    tagline: "Multi award-winning Caribbean music platform",
    overview:
      "The first-of-its-kind music streaming platform for Caribbean artists — drawing thousands of listeners and propelling hundreds of artists to new heights since launch.",
    problem:
      "The platform needed feature enhancements, bug fixes, and a modernized user experience to support growing listener and artist engagement.",
    solution:
      "Contributed as a frontend developer — building reusable components, implementing Dark Mode, developing Follow/Unfollow features with related APIs, and completing a full Homepage redesign with API integration.",
    technologies: ["React.js", "JavaScript", "HTML", "Tailwind CSS"],
    highlights: [
      "Reusable component library and Dark Mode theme implementation",
      "Follow/Unfollow feature with full API development",
      "Complete Homepage redesign with integrated APIs",
      "Bug fixes and feature updates on a live production platform",
    ],
    live: "https://selectacharts.com/",
  },
];
