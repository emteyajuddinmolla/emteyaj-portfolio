import { describe, expect, it } from "vitest";
import { faqs } from "@/content/faqs";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { skillCategories } from "@/content/skills";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { faqJsonLd, personGraphJsonLd, projectJsonLd } from "@/lib/structured-data";

describe("absoluteUrl", () => {
  it("returns the configured origin for the root path", () => {
    expect(siteConfig.url).not.toMatch(/\/$/);
    expect(absoluteUrl()).toBe(siteConfig.url);
    expect(absoluteUrl("/")).toBe(siteConfig.url);
  });

  it("joins paths with or without a leading slash", () => {
    expect(absoluteUrl("/about")).toBe(`${siteConfig.url}/about`);
    expect(absoluteUrl("projects/ledgerly")).toBe(`${siteConfig.url}/projects/ledgerly`);
  });
});

describe("buildPageMetadata", () => {
  it("builds title, description, canonical, Open Graph and Twitter fields", () => {
    const metadata = buildPageMetadata({
      title: "About",
      description: "Learn about the developer behind the work.",
      path: "/about",
    });

    expect(metadata.title).toEqual({ absolute: "About — Emteyaj Uddin Molla" });
    expect(metadata.description).toBe("Learn about the developer behind the work.");
    expect(metadata.alternates).toEqual({ canonical: "/about" });
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      locale: "en_US",
      url: absoluteUrl("/about"),
      siteName: `${siteConfig.name} — ${siteConfig.seo.title}`,
      title: "About — Emteyaj Uddin Molla",
      description: "Learn about the developer behind the work.",
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.role}`,
        },
      ],
    });
    expect(metadata.twitter).toEqual({
      card: "summary_large_image",
      title: "About — Emteyaj Uddin Molla",
      description: "Learn about the developer behind the work.",
      images: [absoluteUrl("/og.png")],
    });
  });

  it("supports an absolute title without appending the site name", () => {
    const metadata = buildPageMetadata({
      title: "Emteyaj Uddin Molla — Full-Stack Web Developer",
      description: "Home page description.",
      path: "/",
      absoluteTitle: true,
      imageAlt: "Custom alt text",
    });
    expect(metadata.title).toEqual({
      absolute: "Emteyaj Uddin Molla — Full-Stack Web Developer",
    });
    expect(metadata.openGraph?.images).toEqual([
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Custom alt text",
      },
    ]);
  });

  it("supports project images, article type and custom dimensions", () => {
    const metadata = buildPageMetadata({
      title: "Ledgerly",
      description: "Case study description.",
      path: "/projects/ledgerly",
      image: "/images/projects/ledgerly-dashboard.webp",
      imageAlt: "Ledgerly dashboard",
      imageWidth: 1440,
      imageHeight: 900,
      type: "article",
    });
    expect(metadata.openGraph).toMatchObject({
      type: "article",
      url: `${siteConfig.url}/projects/ledgerly`,
      images: [
        {
          url: `${siteConfig.url}/images/projects/ledgerly-dashboard.webp`,
          width: 1440,
          height: 900,
          alt: "Ledgerly dashboard",
        },
      ],
    });
    expect(metadata.twitter?.images).toEqual([
      `${siteConfig.url}/images/projects/ledgerly-dashboard.webp`,
    ]);
  });

  it("leaves already-absolute image URLs untouched", () => {
    const metadata = buildPageMetadata({
      title: "Press",
      description: "Press kit.",
      path: "/press",
      image: "https://cdn.example.com/cover.png",
    });
    expect((metadata.openGraph?.images as Array<{ url: string }>)[0].url).toBe(
      "https://cdn.example.com/cover.png",
    );
  });
});

describe("structured data", () => {
  it("personGraphJsonLd describes the person using only configured facts", () => {
    const graph = personGraphJsonLd();
    expect(graph["@context"]).toBe("https://schema.org");
    const [person, website] = graph["@graph"] as Array<Record<string, unknown>>;

    expect(person["@type"]).toBe("Person");
    expect(person.name).toBe(siteConfig.name);
    expect(person.jobTitle).toBe(siteConfig.role);
    expect(person.email).toBe(`mailto:${siteConfig.email}`);
    expect(person.url).toBe(siteConfig.url);
    expect(person.image).toBe(`${siteConfig.url}${siteConfig.portrait}`);
    expect(person.knowsAbout).toEqual(skillCategories.flatMap((category) => category.items));

    const socials = [siteConfig.socials.github, siteConfig.socials.linkedin].filter(Boolean);
    if (socials.length === 0) {
      expect(person).not.toHaveProperty("sameAs");
    } else {
      expect(person.sameAs).toEqual(socials);
    }

    expect(website["@type"]).toBe("WebSite");
    expect(website.url).toBe(siteConfig.url);
    expect(website.author).toEqual({ "@id": `${siteConfig.url}#person` });
    expect(person["@id"]).toBe(`${siteConfig.url}#person`);
  });

  it("projectJsonLd links each project to its case study and labels concepts as such", () => {
    for (const project of projects) {
      const data = projectJsonLd(project);
      expect(data["@context"]).toBe("https://schema.org");
      expect(data["@type"]).toBe("CreativeWork");
      expect(data.name).toBe(project.name);
      expect(data.headline).toBe(project.tagline);
      expect(data.url).toBe(`${siteConfig.url}/projects/${project.slug}`);
      expect(data.image).toBe(`${siteConfig.url}${project.thumbnail}`);
      expect(data.dateCreated).toBe(project.year);
      expect(data.keywords).toBe(project.tech.join(", "));
      expect(data.creator).toEqual({
        "@type": "Person",
        name: siteConfig.name,
        url: siteConfig.url,
      });
      if (project.status === "Concept project") {
        expect(String(data.disambiguatingDescription)).toMatch(/concept project/i);
      }
    }
  });

  it("faqJsonLd mirrors the FAQ content shown on the page", () => {
    const data = faqJsonLd();
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(faqs.length);
    data.mainEntity.forEach((entry, index) => {
      expect(entry).toEqual({
        "@type": "Question",
        name: faqs[index].question,
        acceptedAnswer: { "@type": "Answer", text: faqs[index].answer },
      });
    });
  });
});
