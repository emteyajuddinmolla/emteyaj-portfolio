import { skillCategories } from "@/content/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillIconMap } from "@/components/ui/icons";

interface SkillsSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function SkillsSection({
  id = "skills",
  eyebrow = "05 — Toolkit",
  title = "The stack behind the work.",
  description = "The technologies I use to design, build, ship and maintain modern web products — from the first component to production.",
}: SkillsSectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="container py-20 md:py-28">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="reveal mt-12 grid gap-4 md:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = skillIconMap[category.icon];
            return (
              <article
                key={category.title}
                className="rounded-2xl border border-line bg-surface p-6 shadow-card md:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-ink">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                      {category.summary}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-[0.8125rem] text-ink-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
          Your project may call for something that isn&apos;t listed here. Tell me what you&apos;re
          working with and I&apos;ll be upfront about whether I&apos;m the right fit.
        </p>
      </div>
    </section>
  );
}
