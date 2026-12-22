import type { NavItem } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Everything personal lives here. Update this file to change the name, email,
 * social links, availability status or navigation across the whole site.
 *
 * Missing information is intentionally left as an empty string:
 * - `socials.github` and `socials.linkedin` are hidden in the UI until set.
 * - Set `availability.available` to false to hide the availability pill.
 */
export const siteConfig = {
  name: "Emteyaj Uddin Molla",
  shortName: "Emteyaj Molla",
  role: "Full-Stack Web Developer",
  /** Portrait used for avatars, the social card and app icons. */
  portrait: "/portrait.webp",
  email: "emteyajuddinmolla@gmail.com",
  location: "Remote — working with clients worldwide",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://emteyajuddinmolla.freedev.app").replace(
    /\/$/,
    "",
  ),
  availability: {
    available: true,
    label: "Available for new projects",
  },
  socials: {
    // Add your full profile URLs to show these links across the site.
    github: "https://github.com/emteyajuddinmolla",
    linkedin: "https://www.linkedin.com/in/md-emteyaj-uddin-molla/",
  },
  positioning:
    "I build modern, responsive and scalable websites and full-stack web applications, transforming business ideas into functional digital products.",
  hero: {
    eyebrow: "Full-stack web developer",
    headline: "Turning ideas into powerful digital experiences.",
    subheadline:
      "I'm a full-stack web developer building modern websites and complete web applications that help businesses grow.",
    support:
      "From the interface your customers use to the APIs, database and deployment behind it — I handle the complete development process, so you can work with one developer from idea to launch.",
    capabilities: ["Frontend", "Backend", "Databases", "APIs & integrations", "Deployment"],
  },
  seo: {
    title: "Full-Stack Web Developer",
    titleTemplate: "%s — Emteyaj Uddin Molla",
    description:
      "Emteyaj Uddin Molla is a full-stack web developer building modern business websites, e-commerce stores and complete web applications — from frontend interfaces to APIs, databases and deployment.",
    keywords: [
      "full-stack developer",
      "freelance web developer",
      "web application development",
      "Next.js developer",
      "business website development",
      "e-commerce development",
      "API development",
    ],
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerNote:
    "Independent full-stack developer building reliable websites and web applications for businesses, startups and agencies.",
};

export type SiteConfig = typeof siteConfig;
