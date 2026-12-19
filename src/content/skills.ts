import type { SkillCategory } from "@/types";

/**
 * EDIT THIS LIST to match your actual stack before publishing.
 * Every technology named here is either part of the stack this site is built
 * with or a core full-stack capability requested for the portfolio. Remove
 * anything you would not be comfortable discussing in an interview.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "layout",
    summary: "Responsive, accessible interfaces built with modern component architecture.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES2022+)",
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "Tailwind CSS",
      "Accessible, responsive UI",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    summary: "Server-side logic, APIs and authentication that keep applications secure.",
    items: [
      "Node.js",
      "REST API design",
      "Next.js route handlers & server actions",
      "Authentication & sessions (Auth.js)",
      "Server-side validation (Zod)",
      "Email & third-party integrations",
    ],
  },
  {
    title: "Databases",
    icon: "database",
    summary: "Data modelling and queries that stay consistent as an application grows.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "Relational data modelling",
      "Migrations & schema design",
    ],
  },
  {
    title: "Tools & Infrastructure",
    icon: "wrench",
    summary: "The workflow from first commit to a configured production deployment.",
    items: [
      "Git & GitHub",
      "Vercel",
      "Linux",
      "npm & pnpm",
      "Environment-based configuration",
      "Core Web Vitals & performance audits",
    ],
  },
];
