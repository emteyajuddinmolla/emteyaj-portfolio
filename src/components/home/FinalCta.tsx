import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="container pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-night px-6 py-16 text-white sm:px-12 md:px-16 md:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_20%,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-4 hidden select-none font-display text-[8rem] font-semibold leading-none tracking-[-0.05em] text-white/[0.035] lg:block"
        >
          emteyaj.
        </div>

        <div className="relative max-w-2xl">
          <p className="eyebrow flex items-center gap-2.5 text-white/50">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Have a project in mind?
          </p>
          <h2 className="mt-5 text-display-lg text-white">
            Have an idea? Let&apos;s build something great.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
            Tell me what you&apos;re planning. Let&apos;s discuss your requirements and turn your
            idea into a working digital product.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact" variant="light" size="lg" arrow>
              Discuss Your Project
            </Button>
            <Button href={`mailto:${siteConfig.email}`} variant="outlineLight" size="lg">
              Email me directly
            </Button>
          </div>
          <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/35">
            Frontend · Backend · Databases · APIs · Deployment
          </p>
        </div>
      </div>
    </section>
  );
}
