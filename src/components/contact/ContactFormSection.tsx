"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/contact/ContactForm";
import { getServiceBySlug } from "@/content/services";

/**
 * Client wrapper for the contact form. Reading `?service=` on the client keeps
 * /contact statically renderable (required for the static export hosted on
 * InfinityFree) while preserving the pre-selected project type when a visitor
 * arrives from a service page.
 */
export function ContactFormSection({ emailConfigured }: { emailConfigured: boolean }) {
  const searchParams = useSearchParams();
  const serviceSlug = searchParams.get("service") ?? undefined;
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;

  return (
    <>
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
          hasn&apos;t been configured yet, so submissions will fail until the Resend environment
          variables are set. You can email me directly in the meantime.
        </div>
      ) : null}

      <ContactForm
        key={service?.projectType ?? "default"}
        defaultProjectType={service?.projectType}
      />
    </>
  );
}
