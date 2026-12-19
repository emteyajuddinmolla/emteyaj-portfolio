import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/AboutPreview";
import { Expectations } from "@/components/home/Expectations";
import { FaqSection } from "@/components/home/FaqSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { SkillsSection } from "@/components/home/SkillsSection";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";
import { faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedProjects />
      <AboutPreview />
      <ProcessSection />
      <SkillsSection />
      <Expectations />
      <FaqSection />
      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
