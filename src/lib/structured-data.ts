import { siteConfig } from "@/content/site";
import { faqs } from "@/content/faqs";
import { skillCategories } from "@/content/skills";
import { absoluteUrl } from "@/lib/seo";
import type { Project } from "@/types";

/** Structured data for the site owner and website. No invented claims. */
export function personGraphJsonLd() {
  const sameAs = [siteConfig.socials.github, siteConfig.socials.linkedin].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${absoluteUrl("/")}#person`,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        email: `mailto:${siteConfig.email}`,
        jobTitle: siteConfig.role,
        description: siteConfig.seo.description,
        image: absoluteUrl(siteConfig.portrait),
        knowsAbout: skillCategories.flatMap((category) => category.items),
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: `${siteConfig.name} — ${siteConfig.seo.title}`,
        description: siteConfig.seo.description,
        inLanguage: "en",
        author: { "@id": `${absoluteUrl("/")}#person` },
      },
    ],
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: absoluteUrl(project.thumbnail),
    dateCreated: project.year,
    genre: project.category,
    keywords: project.tech.join(", "),
    creator: {
      "@type": "Person",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    ...(project.status === "Concept project"
      ? { disambiguatingDescription: "Self-directed concept project, not client work." }
      : {}),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
