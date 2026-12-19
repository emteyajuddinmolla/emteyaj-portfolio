import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ProfileCard } from "@/components/about/ProfileCard";
import { FinalCta } from "@/components/home/FinalCta";
import { SkillsSection } from "@/components/home/SkillsSection";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { philosophyPrinciples, workingPrinciples } from "@/content/process";
import { siteConfig } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Meet Emteyaj Uddin Molla, a full-stack web developer building complete websites and web applications — frontend, backend, databases, APIs and deployment.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="I build complete web products — from first sketch to production."
        description={`I'm ${siteConfig.name}, a full-stack web developer working with businesses, startups and agencies to turn ideas into fast, reliable websites and web applications.`}
      />

      <section className="container py-16 md:py-24">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="eyebrow">The short version</p>
            <h2 className="mt-3 text-display-sm text-ink md:text-display-md">
              One developer across the whole stack.
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                I&apos;m a developer passionate about building useful, reliable and well-designed
                digital experiences. I enjoy working across the entire development stack, from
                designing user interfaces to implementing backend functionality and deploying
                complete applications.
              </p>
              <p>
                That means you can bring me a business website, an online store or a full web
                application and work with one person from the first conversation through to launch.
                I plan the features, design the structure, build the frontend, write the server
                logic, model the database, integrate the services you rely on and configure the
                deployment.
              </p>
              <p>
                I care about the details that clients feel even when they don&apos;t see them:
                pages that load quickly, forms that validate properly, errors that are handled
                gracefully, and code that another developer can pick up later without frustration.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact" arrow>
                Discuss your project
              </Button>
              <Button href="/projects" variant="secondary">
                See my work
              </Button>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="eyebrow">Professional links</p>
              <ContactLinks className="mt-4" />
            </div>
          </div>

          <ProfileCard />
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Development philosophy
            </p>
            <h2 className="mt-4 text-display-md text-ink">How I approach the work.</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-soft">
              Good software is quiet: it does what it promises, it&apos;s easy to change, and it
              doesn&apos;t surprise the people who rely on it. These principles guide how I build.
            </p>
          </div>

          <div className="reveal mt-12 grid gap-10 md:grid-cols-3">
            {philosophyPrinciples.map((principle, index) => (
              <div key={principle.title} className="border-t border-ink/80 pt-6">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SkillsSection
        id="skills"
        eyebrow="Technical skills"
        title="The tools I work with."
        description="A focused stack that covers the full lifecycle of a web product — interface, server, data and deployment."
      />

      <section className="border-t border-line">
        <div className="container py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Working together
            </p>
            <h2 className="mt-4 text-display-md text-ink">What you can expect from me.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {workingPrinciples.map((principle) => (
              <div key={principle.title} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
          >
            Prefer email? Write to {siteConfig.email}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
