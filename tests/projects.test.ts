import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { categorySlug, projectCategories, projects } from "@/content/projects";
import {
  filterProjects,
  getAdjacentProjects,
  getFeaturedProjects,
  getProjectBySlug,
  projectFilters,
  toProjectCardData,
} from "@/lib/projects";
import type { Project } from "@/types";

const publicDir = path.join(process.cwd(), "public");
const publicFileExists = (publicPath: string) =>
  existsSync(path.join(publicDir, publicPath.replace(/^\//, "")));

describe("project content integrity", () => {
  it("contains four concept projects with unique slugs and names", () => {
    expect(projects).toHaveLength(4);
    const slugs = projects.map((project) => project.slug);
    const names = projects.map((project) => project.name);
    expect(new Set(slugs).size).toBe(projects.length);
    expect(new Set(names).size).toBe(projects.length);
  });

  it("marks every project as a concept project with no unverified links", () => {
    for (const project of projects) {
      expect(project.status).toBe("Concept project");
      expect(project.links.demo ?? "").toBe("");
      expect(project.links.repo ?? "").toBe("");
    }
  });

  it("gives every project a unique SEO title and a concise description", () => {
    const titles = projects.map((project) => project.seo.title);
    expect(new Set(titles).size).toBe(projects.length);
    for (const project of projects) {
      expect(project.seo.title.length).toBeGreaterThan(10);
      expect(project.seo.title.length).toBeLessThanOrEqual(60);
      expect(project.seo.description.length).toBeGreaterThanOrEqual(70);
      expect(project.seo.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("uses valid, unique category slugs that cover the filter list", () => {
    expect(projectFilters).toEqual(["All", ...projectCategories]);
    const slugs = projectFilters.map(categorySlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(categorySlug("All")).toBe("all");
    expect(categorySlug("SaaS Dashboard")).toBe("saas-dashboard");
    expect(new Set(projectCategories)).toEqual(new Set(projects.map((project) => project.category)));
  });

  it("references only local image files that exist in /public", () => {
    for (const project of projects) {
      const paths = [project.thumbnail, ...project.screenshots.map((shot) => shot.src)];
      for (const imagePath of paths) {
        expect(imagePath.startsWith("/images/projects/")).toBe(true);
        expect(publicFileExists(imagePath), `${imagePath} should exist`).toBe(true);
      }
      expect(project.screenshots.length).toBeGreaterThanOrEqual(2);
      expect(project.thumbnailAlt.length).toBeGreaterThan(20);
      for (const shot of project.screenshots) {
        expect(shot.alt.length).toBeGreaterThan(20);
        expect(shot.caption.length).toBeGreaterThan(10);
      }
    }
  });

  it("provides complete case-study content for every project", () => {
    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(project.tagline.length).toBeGreaterThan(20);
      expect(project.summary.length).toBeGreaterThan(40);
      for (const field of [
        project.overview,
        project.problem,
        project.solution,
        project.contribution,
        project.frontend,
        project.backend,
        project.data,
      ]) {
        expect(field.length).toBeGreaterThan(60);
      }
      expect(project.tech.length).toBeGreaterThanOrEqual(3);
      expect(project.features.length).toBeGreaterThanOrEqual(4);
      for (const feature of project.features) {
        expect(feature.title.length).toBeGreaterThan(3);
        expect(feature.description.length).toBeGreaterThan(15);
      }
      expect(project.accent).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(project.year).toMatch(/^\d{4}$/);
    }
  });
});

describe("project helpers", () => {
  const makeProject = (slug: string, category: Project["category"], featured: boolean): Project => ({
    ...projects[0],
    slug,
    name: slug,
    category,
    featured,
    thumbnail: `/images/projects/${slug}.webp`,
    screenshots: [{ src: `/images/projects/${slug}.webp`, alt: `Alt for ${slug}`, caption: "Caption" }],
  });

  const sample = [
    makeProject("alpha", "SaaS Dashboard", true),
    makeProject("beta", "E-commerce", false),
    makeProject("gamma", "E-commerce", true),
    makeProject("delta", "Business Website", true),
  ];

  it("filterProjects returns every project for All", () => {
    expect(filterProjects("All", sample)).toEqual(sample);
    expect(filterProjects("All")).toEqual(projects);
  });

  it("filterProjects narrows by category without mutating the source", () => {
    const snapshot = [...sample];
    const ecommerce = filterProjects("E-commerce", sample);
    expect(ecommerce.map((project) => project.slug)).toEqual(["beta", "gamma"]);
    expect(sample).toEqual(snapshot);
    expect(filterProjects("SaaS Dashboard", sample).map((project) => project.slug)).toEqual(["alpha"]);
    expect(filterProjects("Web Application", sample)).toEqual([]);
  });

  it("filterProjects returns each seeded category from the real content", () => {
    for (const category of projectCategories) {
      const matches = filterProjects(category);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.every((project) => project.category === category)).toBe(true);
    }
  });

  it("getFeaturedProjects returns only featured projects", () => {
    expect(getFeaturedProjects(sample).map((project) => project.slug)).toEqual([
      "alpha",
      "gamma",
      "delta",
    ]);
    const featured = getFeaturedProjects();
    expect(featured.length).toBe(3);
    expect(featured.every((project) => project.featured)).toBe(true);
  });

  it("getProjectBySlug finds known projects and returns undefined otherwise", () => {
    expect(getProjectBySlug("ledgerly")?.name).toBe("Ledgerly");
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();
    expect(getProjectBySlug("beta", sample)?.slug).toBe("beta");
  });

  it("getAdjacentProjects wraps around the list", () => {
    const first = getAdjacentProjects("alpha", sample);
    expect(first?.previous.slug).toBe("delta");
    expect(first?.next.slug).toBe("beta");

    const second = getAdjacentProjects("beta", sample);
    expect(second?.previous.slug).toBe("alpha");
    expect(second?.next.slug).toBe("gamma");

    const last = getAdjacentProjects("delta", sample);
    expect(last?.previous.slug).toBe("gamma");
    expect(last?.next.slug).toBe("alpha");
  });

  it("getAdjacentProjects returns null for unknown slugs or a single project", () => {
    expect(getAdjacentProjects("missing", sample)).toBeNull();
    expect(getAdjacentProjects("alpha", [sample[0]])).toBeNull();
  });

  it("toProjectCardData keeps only the fields needed by cards", () => {
    const card = toProjectCardData(projects[0]);
    expect(card.slug).toBe("ledgerly");
    expect(card.name).toBe("Ledgerly");
    expect(card.tagline).toBe(projects[0].tagline);
    expect(Array.isArray(card.tech)).toBe(true);
    expect(Array.isArray(card.features)).toBe(true);
    expect("screenshots" in card).toBe(false);
    expect("overview" in card).toBe(false);
    expect("links" in card).toBe(false);
    expect("seo" in card).toBe(false);
  });
});
