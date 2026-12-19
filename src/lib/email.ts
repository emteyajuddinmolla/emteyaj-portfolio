export interface ContactEmailInput {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
}

export type ContactEmailEnv = Record<string, string | undefined>;

export interface ContactEmailConfig {
  apiKey: string;
  to: string;
  from: string;
  configured: boolean;
}

export type SendContactEmailResult =
  | { ok: true; id: string | null }
  | { ok: false; reason: "not_configured" | "provider_error" };

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Read server-side email configuration from environment variables. */
export function getContactEmailConfig(env: ContactEmailEnv = process.env): ContactEmailConfig {
  const apiKey = env.RESEND_API_KEY?.trim() ?? "";
  const to = env.CONTACT_TO_EMAIL?.trim() ?? "";
  const from = env.CONTACT_FROM_EMAIL?.trim() ?? "";
  return {
    apiKey,
    to,
    from,
    configured: Boolean(apiKey && to && from),
  };
}

/** Strip line breaks so user input cannot inject email headers. */
export function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

export function buildContactEmail(input: ContactEmailInput): {
  subject: string;
  text: string;
} {
  const name = singleLine(input.name);
  const subject = `New project inquiry from ${name} — ${singleLine(input.projectType)}`;
  const text = [
    "New project inquiry from the portfolio contact form",
    "",
    `Name: ${name}`,
    `Email: ${singleLine(input.email)}`,
    `Project type: ${input.projectType}`,
    `Budget: ${input.budget}`,
    `Timeline: ${input.timeline}`,
    "",
    "Project description:",
    input.message,
    "",
    "—",
    `Sent at ${new Date().toISOString()}`,
  ].join("\n");
  return { subject, text };
}

/**
 * Send a contact enquiry via Resend's REST API.
 * Never throws; the caller decides how to surface the failure.
 */
export async function sendContactEmail(
  input: ContactEmailInput,
  options: { env?: ContactEmailEnv; fetchImpl?: typeof fetch } = {},
): Promise<SendContactEmailResult> {
  const config = getContactEmailConfig(options.env);
  if (!config.configured) {
    return { ok: false, reason: "not_configured" };
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const { subject, text } = buildContactEmail(input);

  try {
    const response = await fetchImpl(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: input.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(
        `[contact] Resend responded with ${response.status}: ${detail.slice(0, 300)}`,
      );
      return { ok: false, reason: "provider_error" };
    }

    const data = (await response.json().catch(() => null)) as { id?: string } | null;
    return { ok: true, id: data?.id ?? null };
  } catch (error) {
    console.error("[contact] Failed to reach Resend:", error);
    return { ok: false, reason: "provider_error" };
  }
}
