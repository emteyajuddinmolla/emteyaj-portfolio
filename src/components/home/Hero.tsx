import Image from "next/image";
import { Check } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const { availability, hero } = siteConfig;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] rounded-full bg-accent/[0.07] blur-3xl"
      />

      <div className="container relative pb-20 pt-12 md:pb-28 md:pt-20 lg:pb-32 lg:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-16">
          <div className="max-w-2xl">
            <div className="flex animate-rise-in flex-wrap items-center gap-x-4 gap-y-3">
              {availability.available ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/[0.06] py-1.5 pl-1.5 pr-3 text-[0.8125rem] font-medium text-success">
                  <span className="relative flex h-6 w-6 shrink-0" aria-hidden="true">
                    <Image
                      src={siteConfig.portrait}
                      alt=""
                      width={48}
                      height={48}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-paper" />
                  </span>
                  {availability.label}
                </span>
              ) : null}
              <span className="eyebrow">{hero.eyebrow}</span>
            </div>

            <h1 className="mt-7 animate-rise-in text-display-xl text-ink [animation-delay:80ms]">
              Turning ideas into{" "}
              <span className="text-accent">powerful digital experiences.</span>
            </h1>

            <p className="mt-7 max-w-xl animate-rise-in text-lg leading-relaxed text-ink-soft [animation-delay:160ms] md:text-xl">
              {hero.subheadline}
            </p>
            <p className="mt-4 max-w-xl animate-rise-in text-base leading-relaxed text-muted [animation-delay:220ms]">
              {hero.support}
            </p>

            <div className="mt-9 flex animate-rise-in flex-wrap items-center gap-3 [animation-delay:280ms]">
              <Button href="/contact" size="lg" arrow>
                Start a Project
              </Button>
              <Button href="/projects" size="lg" variant="secondary">
                Explore My Work
              </Button>
            </div>

            <ul
              aria-label="Capabilities"
              className="mt-10 flex animate-rise-in flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-line pt-6 [animation-delay:340ms]"
            >
              {hero.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-center gap-2 text-sm text-ink-soft"
                >
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in [animation-delay:200ms]">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
