import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FinalCta } from "@/components/home/FinalCta";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { serviceIconMap } from "@/components/ui/icons";
import { services } from "@/content/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Full-stack web development services: business websites, web applications, e-commerce, API development and integrations, and website maintenance and optimization.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Web development, end to end."
        description="From a focused business website to a complete web application, I handle the design, build, integration and launch — so you can work with one developer instead of coordinating several."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" arrow>
            Discuss your project
          </Button>
          <Button href="/projects" variant="secondary">
            See my work
          </Button>
        </div>
      </PageHero>

      <div>
        {services.map((service) => {
          const Icon = serviceIconMap[service.icon];
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 border-b border-line last:border-b-0"
            >
              <div className="container py-14 md:py-20">
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink shadow-card">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
                        Service {service.number}
                      </span>
                    </div>
                    <h2 className="mt-5 text-display-sm text-ink md:text-display-md">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-ink-soft">{service.summary}</p>
                    <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <div className="mt-7">
                      <Button href={`/contact?service=${service.slug}`} variant="secondary" arrow>
                        Discuss this service
                      </Button>
                    </div>
                  </div>

                  <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-7">
                      <p className="eyebrow">What&apos;s included</p>
                      <ul className="mt-5 space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-ink-soft"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-accent/15 bg-accent-soft/60 p-6 md:p-7">
                      <p className="eyebrow text-accent-deep/70">Good fit for</p>
                      <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {service.fitFor}
                      </p>
                      {service.projectType ? (
                        <p className="mt-5 border-t border-accent/15 pt-4 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-deep/70">
                          Typical project type: {service.projectType}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ProcessSection
        id="how-it-works"
        eyebrow="How it works"
        title="A clear path from brief to launch."
        description="Every engagement follows the same straightforward process, whether it's a single landing page or a full web application."
        showCta={false}
      />

      <FinalCta />
    </>
  );
}
