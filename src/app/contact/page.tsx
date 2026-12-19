import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { getServiceBySlug } from "@/content/services";
import { siteConfig } from "@/content/site";
import { getContactEmailConfig } from "@/lib/email";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Start a conversation about your website or web application project. Share your project type, budget and timeline and get a clear response from a full-stack web developer.",
  path: "/contact",
});

const nextSteps = [
  {
    title: "I read your message",
    description:
      "I'll reply personally, usually with a few questions to make sure I understand the goal and scope.",
  },
  {
    title: "We clarify the details",
    description:
      "A short email thread or call to agree on features, timeline, budget and any technical constraints.",
  },
  {
    title: "You receive a clear proposal",
    description:
      "A written outline of scope, milestones, deliverables and cost — no obligation until you're happy with it.",
  },
];

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const serviceSlug = typeof params.service === "string" ? params.service : undefined;
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const emailConfigured = getContactEmailConfig().configured;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you're building."
        description="Tell me a little about your project and I'll get back to you. If the form isn't for you, email works just as well."
      />

      <section className="container py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            {siteConfig.availability.available ? (
              <Badge tone="success" dot>
                {siteConfig.availability.label}
              </Badge>
            ) : null}

            <h2 className="mt-6 text-display-sm text-ink">Direct contact</h2>
            <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">
              Prefer to skip the form? Email me with a few lines about your project, timeline and
              budget and I&apos;ll reply from there.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-2 text-base font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <ContactLinks showEmail={false} className="mt-5" />

            <div className="mt-10 rounded-2xl border border-line bg-surface p-6 shadow-card">
              <p className="eyebrow">What happens next</p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper font-mono text-[0.625rem] text-muted">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              No spam, no mailing list. Your details are only used to respond to your enquiry.
            </p>
          </div>

          <div>
            {service ? (
              <p className="mb-4 text-sm leading-relaxed text-ink-soft">
                Enquiring about <span className="font-medium text-ink">{service.title}</span> — the
                project type is pre-selected below.
              </p>
            ) : null}

            {!emailConfigured ? (
              <div
                role="note"
                className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900"
              >
                <strong className="font-medium">Heads up:</strong> email delivery for this form
                hasn&apos;t been configured yet, so submissions will fail until the Resend
                environment variables are set. You can email me directly in the meantime.
              </div>
            ) : null}

            <ContactForm defaultProjectType={service?.projectType} />
          </div>
        </div>
      </section>
    </>
  );
}
