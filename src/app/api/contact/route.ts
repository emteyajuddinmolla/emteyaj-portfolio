import { NextResponse } from "next/server";
import { CONTACT_LIMITS } from "@/content/form-options";
import {
  checkSubmissionTiming,
  collectFieldErrors,
  contactFormSchema,
  type ContactApiResponse,
} from "@/lib/contact-schema";
import { sendContactEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 20_000;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Reject cross-site browser requests. Requests without an Origin header
 * (e.g. curl) are allowed through to validation and rate limiting.
 */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const requestHost = forwardedHost || request.headers.get("host");
    return Boolean(requestHost && originHost === requestHost);
  } catch {
    return false;
  }
}

function reply(body: ContactApiResponse, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return reply({ ok: false, error: "Request blocked." }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return reply({ ok: false, error: "Unsupported content type." }, 415);
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return reply({ ok: false, error: "Could not read the request body." }, 400);
  }
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return reply({ ok: false, error: "Your message is too long." }, 413);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "Invalid request body." }, 400);
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return reply({ ok: false, error: "Invalid request body." }, 400);
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(ip, {
    max: CONTACT_LIMITS.rateLimitMax,
    windowMs: CONTACT_LIMITS.rateLimitWindowMs,
  });
  if (!limit.allowed) {
    return reply(
      {
        ok: false,
        error: "Too many messages have been sent from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const parsed = contactFormSchema.safeParse(data);
  if (!parsed.success) {
    const fieldErrors = collectFieldErrors(parsed.error);
    const hasFieldErrors = Object.keys(fieldErrors).length > 0;
    return reply(
      {
        ok: false,
        error: hasFieldErrors
          ? "Please check the highlighted fields and try again."
          : "Your message couldn't be submitted. Please try again.",
        ...(hasFieldErrors ? { fieldErrors } : {}),
      },
      400,
    );
  }

  const submission = parsed.data;

  // Honeypot: a filled hidden field means a bot (the schema already rejects it).
  if (submission.website) {
    return reply({ ok: false, error: "Your message couldn't be submitted." }, 400);
  }

  const timingError = checkSubmissionTiming(submission.startedAt);
  if (timingError) {
    return reply({ ok: false, error: timingError }, 400);
  }

  const result = await sendContactEmail({
    name: submission.name,
    email: submission.email,
    projectType: submission.projectType,
    budget: submission.budget,
    timeline: submission.timeline,
    message: submission.message,
  });

  if (!result.ok) {
    if (result.reason === "not_configured") {
      console.error("[contact] RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.");
      return reply(
        {
          ok: false,
          error: "Email delivery isn't configured yet, so this form can't send messages right now.",
        },
        503,
      );
    }
    return reply(
      {
        ok: false,
        error: "I couldn't send your message right now. Please try again in a moment.",
      },
      502,
    );
  }

  return reply(
    {
      ok: true,
      message: "Thanks — your message has been sent. I'll get back to you as soon as I can.",
    },
    200,
  );
}
