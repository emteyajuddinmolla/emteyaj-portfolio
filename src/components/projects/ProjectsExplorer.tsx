"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import type { ProjectCardData, ProjectFilter } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({
  projects,
  filters,
}: {
  projects: ProjectCardData[];
  filters: ProjectFilter[];
}) {
  const [active, setActive] = useState<ProjectFilter>("All");

  const counts = useMemo(() => {
    const map = new Map<ProjectFilter, number>();
    for (const filter of filters) {
      map.set(
        filter,
        filter === "All"
          ? projects.length
          : projects.filter((project) => project.category === filter).length,
      );
    }
    return map;
  }, [projects, filters]);

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((project) => project.category === active),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const isActive = filter === active;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "border-ink bg-ink text-white shadow-sm"
                    : "border-line bg-surface text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {filter}
                <span
                  className={cn(
                    "font-mono text-[0.625rem]",
                    isActive ? "text-white/60" : "text-muted",
                  )}
                >
                  {counts.get(filter) ?? 0}
                </span>
              </button>
            );
          })}
        </div>
        <p
          role="status"
          aria-live="polite"
          className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted"
        >
          Showing {visible.length} of {projects.length} projects
        </p>
      </div>

      {visible.length > 0 ? (
        <div key={active} className="mt-8 grid animate-fade-in gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex animate-fade-in flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-muted">
            <SearchX className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink">
            No projects in this category yet
          </h2>
          <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            There aren&apos;t any {active.toLowerCase()} concept projects published right now. Try
            another category or view everything.
          </p>
          <Button variant="secondary" size="sm" className="mt-6" onClick={() => setActive("All")}>
            Show all projects
          </Button>
        </div>
      )}
    </div>
  );
}
