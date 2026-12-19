import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projects } from "@/content/projects";
import { projectFilters, toProjectCardData } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Concept projects and case studies covering SaaS dashboards, e-commerce, business websites and full-stack web applications — with the frontend, backend and data decisions behind each one.",
  path: "/projects",
});

export default function ProjectsPage() {
  const cards = projects.map(toProjectCardData);

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Concept projects, built end to end."
        description="These are self-directed sample builds — not client work. Each one is a complete product exercise covering interface design, frontend, backend and data, with the technical decisions written up in a case study."
      />

      <section className="container py-14 md:py-20">
        <ProjectsExplorer projects={cards} filters={projectFilters} />
      </section>

      <FinalCta />
    </>
  );
}
