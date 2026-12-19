import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCardData } from "@/lib/projects";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  variant = "default",
}: {
  project: ProjectCardData;
  variant?: "default" | "featured";
}) {
  const featured = variant === "featured";

  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-lift",
        featured && "lg:grid lg:grid-cols-[1.12fr_0.88fr]",
      )}
    >
      <div className={cn("p-3", featured && "lg:self-center")}>
        <BrowserFrame url={`emteyaj.dev/preview/${project.slug}`} className="bg-paper">
          <div className="relative aspect-[16/10] overflow-hidden bg-paper">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              fill
              sizes={
                featured
                  ? "(min-width: 1024px) 620px, (min-width: 768px) 90vw, 100vw"
                  : "(min-width: 1024px) 560px, (min-width: 768px) 45vw, 100vw"
              }
              className="object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.025]"
            />
          </div>
        </BrowserFrame>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col p-6 pt-3 md:p-7 md:pt-4",
          featured && "lg:justify-center lg:p-9 lg:pl-4",
        )}
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            {project.category}
          </span>
          <span className="text-muted/60" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
            {project.year}
          </span>
          <span className="ml-auto inline-flex items-center rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-muted">
            {project.status}
          </span>
        </div>

        <h3
          className={cn(
            "mt-4 font-semibold tracking-tight text-ink",
            featured ? "text-3xl md:text-[2rem]" : "text-2xl",
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-offset-4"
          >
            {project.name}
            <span className="sr-only"> — view case study</span>
          </Link>
        </h3>
        <p className="mt-2.5 max-w-lg text-[0.9375rem] leading-relaxed text-ink-soft">
          {project.tagline}
        </p>

        {featured ? (
          <ul className="mt-5 space-y-2">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature.title} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <span
                  className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {feature.title}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, featured ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted"
            >
              {tech}
            </span>
          ))}
          {!featured && project.tech.length > 4 ? (
            <span className="rounded-md px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.06em] text-muted">
              +{project.tech.length - 4}
            </span>
          ) : null}
        </div>

        <div
          className={cn(
            "mt-6 flex items-center gap-1.5 text-sm font-medium text-ink",
            featured && "mt-7",
          )}
        >
          <span className="underline decoration-line-strong underline-offset-4 transition-colors group-hover:decoration-accent">
            View Details
          </span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}
