/**
 * Contact form options. Used by both the browser form and the server-side
 * validation schema, so the two can never drift apart.
 */
export const PROJECT_TYPES = [
  "Business website",
  "Full-stack web application",
  "E-commerce store",
  "API or integration",
  "Website maintenance",
  "Something else",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const BUDGET_RANGES = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export type BudgetRange = (typeof BUDGET_RANGES)[number];

export const TIMELINES = [
  "As soon as possible",
  "2–4 weeks",
  "1–3 months",
  "Flexible / not sure",
] as const;

export type Timeline = (typeof TIMELINES)[number];

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 254,
  messageMin: 20,
  messageMax: 5000,
  /** Milliseconds a visitor must spend on the form before it can be submitted. */
  minFillTimeMs: 3000,
  /** Submissions older than this are treated as stale. */
  maxFormAgeMs: 1000 * 60 * 60 * 24,
  /** Simple per-IP rate limit. */
  rateLimitMax: 5,
  rateLimitWindowMs: 1000 * 60 * 10,
} as const;
