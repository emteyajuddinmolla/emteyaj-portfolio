import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

/**
 * Build an absolute URL from a site-relative path using the configured site
 * URL. Used for canonical links, Open Graph metadata, sitemap and JSON-LD.
 */
export function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetadataOptions {
  /** Page title without the site name. */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/about". */
  path: string;
  /** Optional absolute or root-relative social image. Defaults to /og.png. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /** Set to true to use `title` verbatim instead of appending the site name. */
  absoluteTitle?: boolean;
  imageWidth?: number;
  imageHeight?: number;
}

/** Consistent per-page metadata: title, description, canonical and social cards. */
export function buildPageMetadata({
  title,
  description,
  path,
  image = "/og.png",
  imageAlt,
  type = "website",
  absoluteTitle = false,
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${siteConfig.name}`;
  const url = absoluteUrl(path);
  const imageUrl = image.startsWith("http") ? image : absoluteUrl(image);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: `${siteConfig.name} — ${siteConfig.seo.title}`,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt ?? `${siteConfig.name} — ${siteConfig.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
