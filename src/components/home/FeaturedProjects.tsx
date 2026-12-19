import { getFeaturedProjects } from "@/lib/projects";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  const [lead, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 border-y border-line bg-surface">
      <div className="container py-20 md:py-28">
        <SectionHeading
          eyebrow="02 — Selected work"
          title="Recent concepts, built end to end."
          description="Self-directed projects that show how I approach interface design, backend logic and the details in between. Every sample project is clearly labelled as a concept."
          action={
            <Button href="/projects" variant="secondary" arrow>
              View all projects
            </Button>
          }
        />

        <div className="mt-12 space-y-6">
          {lead ? (
            <div className="reveal min-w-0">
              <ProjectCard project={lead} variant="featured" />
            </div>
          ) : null}
          {rest.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {rest.map((project) => (
                <div key={project.slug} className="reveal min-w-0">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
