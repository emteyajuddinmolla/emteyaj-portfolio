import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/content/services";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceIconMap } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function ServicesPreview() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line">
      <div className="container py-20 md:py-28">
        <SectionHeading
          eyebrow="01 — Services"
          title="Everything you need to launch and grow online."
          description="One developer for the whole build — from the interface your customers see to the APIs, database and deployment behind it."
          action={
            <Button href="/services" variant="secondary" arrow>
              All services
            </Button>
          }
        />

        <div className="reveal mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];
            const isWide = index < 2;
            return (
              <article
                key={service.slug}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-card transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-line-strong hover:shadow-lift md:p-7",
                  isWide ? "lg:col-span-3" : "lg:col-span-2",
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-ink transition-colors duration-300 group-hover:border-accent/20 group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-muted">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                  <Link
                    href={`/services#${service.slug}`}
                    className="after:absolute after:inset-0 focus-visible:outline-offset-4"
                  >
                    {service.title}
                    <span className="sr-only"> — learn more</span>
                  </Link>
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {service.summary}
                </p>

                {isWide ? (
                  <ul className="mt-5 space-y-2">
                    {service.deliverables.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-6 flex items-center gap-1.5 pt-1 text-sm font-medium text-ink">
                  <span className="underline decoration-line-strong underline-offset-4 transition-colors group-hover:decoration-accent">
                    Learn more
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
