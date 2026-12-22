import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ContactLinks } from "@/components/ui/ContactLinks";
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

export default function ContactPage() {
  // In the static export the form posts to the Vercel-hosted contact API, so
  // delivery is wired through NEXT_PUBLIC_CONTACT_ENDPOINT rather than local
  // Resend environment variables. The regular Next.js build checks Resend here.
  const emailConfigured =
    process.env.NEXT_EXPORT === "1"
      ? Boolean(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT)
      : getContactEmailConfig().configured;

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
            <div className="flex items-center gap-4">
              <Image
                src={siteConfig.portrait}
                alt={`Portrait of ${siteConfig.name}`}
                width={128}
                height={128}
                sizes="56px"
                className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-line"
              />
              <div>
                <p className="font-display text-lg font-semibold tracking-tight text-ink">
                  {siteConfig.name}
                </p>
                <p className="mt-0.5 text-sm text-muted">{siteConfig.role}</p>
              </div>
            </div>

            {siteConfig.availability.available ? (
              <Badge tone="success" dot className="mt-4">
                {siteConfig.availability.label}
              </Badge>
            ) : null}

            <h2 className="mt-5 text-display-sm text-ink">Direct contact</h2>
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
            <Suspense fallback={<ContactForm />}>
              <ContactFormSection emailConfigured={emailConfigured} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
