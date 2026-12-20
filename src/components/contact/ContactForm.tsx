"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";
import {
  BUDGET_RANGES,
  CONTACT_LIMITS,
  PROJECT_TYPES,
  TIMELINES,
} from "@/content/form-options";
import { siteConfig } from "@/content/site";
import {
  checkSubmissionTiming,
  collectFieldErrors,
  contactFormSchema,
  type ContactApiResponse,
  type ContactField,
} from "@/lib/contact-schema";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

const emptyValues: FormValues = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const fieldOrder: ContactField[] = [
  "name",
  "email",
  "projectType",
  "budget",
  "timeline",
  "message",
];

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Same-origin `/api/contact` on the Vercel deployment. The static export hosted
 * on InfinityFree sets NEXT_PUBLIC_CONTACT_ENDPOINT to the Vercel API URL, so
 * both deployments share the same server-side validation and email delivery.
 */
const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";

export function ContactForm({ defaultProjectType }: { defaultProjectType?: string }) {
  const initialProjectType =
    defaultProjectType && (PROJECT_TYPES as readonly string[]).includes(defaultProjectType)
      ? defaultProjectType
      : "";

  const [values, setValues] = useState<FormValues>({
    ...emptyValues,
    projectType: initialProjectType,
  });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Time trap: record when the browser actually rendered the form (not build time).
  const startedAtRef = useRef<number | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  function updateField(field: keyof FormValues, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field as ContactField]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field as ContactField];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerMessage("");
    }
  }

  function focusField(field: ContactField) {
    document.getElementById(`contact-${field}`)?.focus();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const startedAt = startedAtRef.current ?? Date.now();
    const payload = {
      ...values,
      website: honeypotRef.current?.value ?? "",
      startedAt,
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = collectFieldErrors(parsed.error);
      const firstInvalid = fieldOrder.find((field) => fieldErrors[field]);
      setErrors(fieldErrors);
      setStatus("error");
      setServerMessage(
        firstInvalid
          ? "Please check the highlighted fields and try again."
          : "Your message couldn't be submitted. Please try again.",
      );
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    const timingError = checkSubmissionTiming(startedAt);
    if (timingError) {
      setStatus("error");
      setServerMessage(timingError);
      return;
    }

    setStatus("submitting");
    setErrors({});
    setServerMessage("");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (data?.ok) {
        setSuccessMessage(data.message);
        setValues(emptyValues);
        setErrors({});
        setStatus("success");
        startedAtRef.current = Date.now();
        return;
      }

      if (data && !data.ok) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
          const firstInvalid = fieldOrder.find((field) => data.fieldErrors?.[field]);
          if (firstInvalid) focusField(firstInvalid);
        }
        setStatus("error");
        setServerMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("error");
      setServerMessage("Something went wrong while sending your message. Please try again.");
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error — please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-line bg-surface p-6 shadow-window md:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink">Message sent</h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{successMessage}</p>
        <p className="mt-4 text-sm text-muted">
          If you&apos;d like to share more details, you can send another message below.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => {
            setStatus("idle");
            setSuccessMessage("");
            setServerMessage("");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-window md:p-8">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">Project inquiry</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk are</span> required. The more context you share,
        the more useful my first reply will be.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="field-label">
              Full name <span className="text-accent">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={cn("field", errors.name && "field-error")}
              placeholder="Your name"
            />
            {errors.name ? (
              <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-email" className="field-label">
              Email address <span className="text-accent">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={cn("field", errors.email && "field-error")}
              placeholder="you@company.com"
            />
            {errors.email ? (
              <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="contact-projectType" className="field-label">
            Project type <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <select
              id="contact-projectType"
              name="projectType"
              required
              value={values.projectType}
              onChange={(event) => updateField("projectType", event.target.value)}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={errors.projectType ? "contact-projectType-error" : undefined}
              className={cn(
                "field appearance-none pr-10",
                !values.projectType && "text-muted",
                errors.projectType && "field-error",
              )}
            >
              <option value="" disabled>
                Select a project type
              </option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type} className="text-ink">
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
          {errors.projectType ? (
            <p id="contact-projectType-error" className="mt-1.5 text-xs text-red-600">
              {errors.projectType}
            </p>
          ) : null}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-budget" className="field-label">
              Budget range <span className="text-accent">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-budget"
                name="budget"
                required
                value={values.budget}
                onChange={(event) => updateField("budget", event.target.value)}
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? "contact-budget-error" : undefined}
                className={cn(
                  "field appearance-none pr-10",
                  !values.budget && "text-muted",
                  errors.budget && "field-error",
                )}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range} className="text-ink">
                    {range}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
            </div>
            {errors.budget ? (
              <p id="contact-budget-error" className="mt-1.5 text-xs text-red-600">
                {errors.budget}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-timeline" className="field-label">
              Expected timeline <span className="text-accent">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-timeline"
                name="timeline"
                required
                value={values.timeline}
                onChange={(event) => updateField("timeline", event.target.value)}
                aria-invalid={Boolean(errors.timeline)}
                aria-describedby={errors.timeline ? "contact-timeline-error" : undefined}
                className={cn(
                  "field appearance-none pr-10",
                  !values.timeline && "text-muted",
                  errors.timeline && "field-error",
                )}
              >
                <option value="" disabled>
                  Select a timeline
                </option>
                {TIMELINES.map((timeline) => (
                  <option key={timeline} value={timeline} className="text-ink">
                    {timeline}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
            </div>
            {errors.timeline ? (
              <p id="contact-timeline-error" className="mt-1.5 text-xs text-red-600">
                {errors.timeline}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="field-label">
            Project description <span className="text-accent">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.messageMax}
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={cn("contact-message-hint", errors.message && "contact-message-error")}
            className={cn("field resize-y", errors.message && "field-error")}
            placeholder="What are you building? Share the goal, key features, any existing site or systems, and anything else that helps me understand the project."
          />
          <div className="mt-1.5 flex items-start justify-between gap-4">
            {errors.message ? (
              <p id="contact-message-error" className="text-xs text-red-600">
                {errors.message}
              </p>
            ) : (
              <p id="contact-message-hint" className="text-xs text-muted">
                A few sentences is plenty — at least {CONTACT_LIMITS.messageMin} characters.
              </p>
            )}
            <span className="shrink-0 font-mono text-[0.625rem] text-muted" aria-hidden="true">
              {values.message.length}/{CONTACT_LIMITS.messageMax}
            </span>
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
        <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            ref={honeypotRef}
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {status === "error" && serverMessage ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800"
          >
            <p>{serverMessage}</p>
            <p className="mt-1.5">
              You can also email me directly at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            aria-busy={submitting}
            className="w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              "Send message"
            )}
          </Button>
          <p className="text-xs leading-relaxed text-muted">
            Your details are only used to reply to this enquiry.
          </p>
        </div>
      </form>
    </div>
  );
}
