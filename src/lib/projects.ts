import { projects, projectCategories } from "@/content/projects";
import type { Project, ProjectCategory } from "@/types";

export type ProjectFilter = ProjectCategory | "All";

export const projectFilters: ProjectFilter[] = ["All", ...projectCategories];

/** Lightweight project data safe to pass to client components. */
export type ProjectCardData = Pick<
  Project,
  | "slug"
  | "name"
  | "category"
  | "tagline"
  | "year"
  | "status"
  | "thumbnail"
  | "thumbnailAlt"
  | "tech"
  | "features"
>;

export function toProjectCardData(project: Project): ProjectCardData {
  const { slug, name, category, tagline, year, status, thumbnail, thumbnailAlt, tech, features } =
    project;
  return { slug, name, category, tagline, year, status, thumbnail, thumbnailAlt, tech, features };
}

/** Return projects matching a category, or all projects for "All". */
export function filterProjects(category: ProjectFilter, list: Project[] = projects): Project[] {
  if (category === "All") return list;
  return list.filter((project) => project.category === category);
}

export function getFeaturedProjects(list: Project[] = projects): Project[] {
  return list.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string, list: Project[] = projects): Project | undefined {
  return list.find((project) => project.slug === slug);
}

/** Return the next (and previous) project in the list, wrapping around. */
export function getAdjacentProjects(
  slug: string,
  list: Project[] = projects,
): { previous: Project; next: Project } | null {
  const index = list.findIndex((project) => project.slug === slug);
  if (index === -1 || list.length < 2) return null;
  return {
    previous: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}
