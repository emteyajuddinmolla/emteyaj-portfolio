import { processSteps } from "@/content/process";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProcessSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  showCta?: boolean;
}

export function ProcessSection({
  id = "process",
  eyebrow = "04 — Process",
  title = "From first conversation to launch day.",
  description = "A clear seven-step process that keeps you informed and keeps scope honest.",
  showCta = true,
}: ProcessSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-y border-line bg-surface">
      <div className="container py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            {showCta ? (
              <div className="mt-8">
                <Button href="/contact" variant="secondary" arrow>
                  Start a project
                </Button>
              </div>
            ) : null}
          </div>

          <ol className="reveal border-t border-line">
            {processSteps.map((step) => (
              <li
                key={step.number}
                className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-6 sm:gap-7 sm:py-7"
              >
                <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper font-mono text-[0.6875rem] text-muted transition-colors duration-300 group-hover:border-accent/25 group-hover:bg-accent-soft group-hover:text-accent">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
