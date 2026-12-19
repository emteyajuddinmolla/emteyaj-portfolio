import { z } from "zod";
import {
  BUDGET_RANGES,
  CONTACT_LIMITS,
  PROJECT_TYPES,
  TIMELINES,
} from "@/content/form-options";

/**
 * Shared contact form schema. Used on the server for authoritative validation
 * and (through the same constraints) mirrored in the browser for instant
 * feedback. Keep the field names in sync with ContactForm.tsx.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, "Please enter your full name.")
    .max(CONTACT_LIMITS.nameMax, "Name is too long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(CONTACT_LIMITS.emailMax, "Email address is too long."),
  projectType: z.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: "Please choose a project type." }),
  }),
  budget: z.enum(BUDGET_RANGES, {
    errorMap: () => ({ message: "Please choose a budget range." }),
  }),
  timeline: z.enum(TIMELINES, {
    errorMap: () => ({ message: "Please choose a timeline." }),
  }),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.messageMin,
      `Please describe your project in at least ${CONTACT_LIMITS.messageMin} characters.`,
    )
    .max(
      CONTACT_LIMITS.messageMax,
      `Please keep your message under ${CONTACT_LIMITS.messageMax.toLocaleString()} characters.`,
    ),
  /** Honeypot: real visitors never see or fill this field. */
  website: z.string().max(0, "Submission blocked.").optional().default(""),
  /** Timestamp (ms) when the form was rendered, used as a time trap. */
  startedAt: z.coerce.number().int().positive("Invalid form timestamp."),
});

export type ContactFormPayload = z.input<typeof contactFormSchema>;
export type ContactSubmission = z.output<typeof contactFormSchema>;

export type ContactField = "name" | "email" | "projectType" | "budget" | "timeline" | "message";

export type ContactApiResponse =
  | { ok: true; message: string }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
    };

/** Collapse a Zod error into the first message per user-facing field. */
export function collectFieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const fieldErrors: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (
      typeof key === "string" &&
      ["name", "email", "projectType", "budget", "timeline", "message"].includes(key) &&
      !fieldErrors[key as ContactField]
    ) {
      fieldErrors[key as ContactField] = issue.message;
    }
  }
  return fieldErrors;
}

/** Check the timing trap. Returns a user-facing message when invalid. */
export function checkSubmissionTiming(startedAt: number, now: number = Date.now()): string | null {
  const elapsed = now - startedAt;
  if (elapsed < CONTACT_LIMITS.minFillTimeMs) {
    return "Please take a moment to check your message and try again.";
  }
  if (elapsed > CONTACT_LIMITS.maxFormAgeMs) {
    return "This form has expired. Please reload the page and try again.";
  }
  return null;
}
