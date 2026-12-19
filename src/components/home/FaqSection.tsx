import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { faqs } from "@/content/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 border-y border-line bg-surface">
      <div className="container py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="07 — FAQ"
              title="Questions, answered."
              description="A few things clients usually ask before we start. If your question isn't here, just ask."
            />
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              Still curious? Ask me directly
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-line">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                name="portfolio-faq"
                open={index === 0}
                className="group border-b border-line"
              >
                <summary className="flex items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium text-ink transition-colors hover:text-accent-deep md:text-lg">
                  <span>{faq.question}</span>
                  <span className="faq-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-muted transition-transform duration-300">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </summary>
                <div className="pb-6 pr-6 md:pr-10">
                  <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
