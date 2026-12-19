export type ServiceIconName = "globe" | "layers" | "shopping-bag" | "plug" | "gauge";

export type ProjectCategory =
  | "SaaS Dashboard"
  | "E-commerce"
  | "Business Website"
  | "Web Application";

export interface Service {
  slug: string;
  number: string;
  title: string;
  icon: ServiceIconName;
  summary: string;
  description: string;
  deliverables: string[];
  fitFor: string;
  projectType?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** Short label shown on cards and metadata. */
  tagline: string;
  summary: string;
  year: string;
  status: "Concept project";
  featured: boolean;
  /** Accent used for subtle card and case-study tints. */
  accent: string;
  thumbnail: string;
  thumbnailAlt: string;
  screenshots: ProjectScreenshot[];
  tech: string[];
  scope: string;
  overview: string;
  problem: string;
  solution: string;
  contribution: string;
  frontend: string;
  backend: string;
  data: string;
  features: ProjectFeature[];
  links: {
    demo?: string;
    repo?: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export interface SkillCategory {
  title: string;
  icon: "layout" | "server" | "database" | "wrench";
  summary: string;
  items: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Principle {
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
