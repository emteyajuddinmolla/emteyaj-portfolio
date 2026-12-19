import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "business-websites",
    number: "01",
    title: "Business Website Development",
    icon: "globe",
    summary: "Fast, polished websites that make your business credible from the first visit.",
    description:
      "Professional business websites, landing pages and corporate sites — designed around your offer, built to load quickly, and structured so visitors can find what they need and get in touch.",
    deliverables: [
      "Marketing websites and landing pages",
      "Responsive, accessible layouts",
      "Clear content structure and navigation",
      "SEO and performance fundamentals",
    ],
    fitFor: "Businesses that need a credible online presence that turns visitors into enquiries.",
    projectType: "Business website",
  },
  {
    slug: "full-stack-development",
    number: "02",
    title: "Full-Stack Web Development",
    icon: "layers",
    summary: "Complete web applications — interface, server logic, database and authentication.",
    description:
      "From customer portals and booking tools to internal dashboards, I design the data model, build the API and deliver a responsive frontend that people can actually use.",
    deliverables: [
      "Frontend applications in React and Next.js",
      "REST APIs and server-side logic",
      "Authentication, roles and user management",
      "Database design and integration",
    ],
    fitFor: "Startups and teams who need a working product, not just a marketing page.",
    projectType: "Full-stack web application",
  },
  {
    slug: "e-commerce",
    number: "03",
    title: "E-commerce Development",
    icon: "shopping-bag",
    summary: "Storefronts built to sell, with smooth product, cart and checkout flows.",
    description:
      "Product catalogues, carts, order management and payment integration — built on modern commerce tooling or tailored closely to how your range and customers actually work.",
    deliverables: [
      "Product catalogue and collections",
      "Cart and checkout with payment integration",
      "Order and inventory management flows",
      "Storefront performance and mobile experience",
    ],
    fitFor: "Product businesses that want a storefront that feels like their brand.",
    projectType: "E-commerce store",
  },
  {
    slug: "api-development",
    number: "04",
    title: "API Development & Integration",
    icon: "plug",
    summary: "Connect your product to the services it depends on.",
    description:
      "Custom APIs and reliable third-party integrations — payments, email, maps, CRMs or your own existing systems — with clear contracts, validation and sensible error handling.",
    deliverables: [
      "REST API design and implementation",
      "Third-party service integrations",
      "Webhooks and background processing",
      "Authentication and rate limiting",
    ],
    fitFor: "Products that need to exchange data reliably with other tools and services.",
    projectType: "API or integration",
  },
  {
    slug: "maintenance",
    number: "05",
    title: "Website Maintenance & Optimization",
    icon: "gauge",
    summary: "Keep an existing site fast, secure and improving.",
    description:
      "Performance audits, bug fixes, accessibility and security updates, new features and ongoing maintenance — without rebuilding everything from scratch each time.",
    deliverables: [
      "Performance and Core Web Vitals fixes",
      "Bug fixes and feature additions",
      "Security and dependency updates",
      "SEO and accessibility improvements",
    ],
    fitFor: "Businesses with an existing site that needs care, speed or new capabilities.",
    projectType: "Website maintenance",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
