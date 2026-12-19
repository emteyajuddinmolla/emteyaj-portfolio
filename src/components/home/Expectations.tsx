import { workingPrinciples } from "@/content/process";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Expectations() {
  return (
    <section id="principles" className="scroll-mt-24 border-t border-line">
      <div className="container py-20 md:py-28">
        <SectionHeading
          eyebrow="06 — Working together"
          title="What you can expect."
          description="Good collaboration is about more than code. Here's what you can count on when we work together."
        />

        <div className="reveal mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {workingPrinciples.map((principle, index) => (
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
  );
}
