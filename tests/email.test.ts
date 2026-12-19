import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildContactEmail,
  getContactEmailConfig,
  sendContactEmail,
  singleLine,
  type ContactEmailEnv,
  type ContactEmailInput,
} from "@/lib/email";

const input: ContactEmailInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  projectType: "Business website",
  budget: "$1,500 – $5,000",
  timeline: "2–4 weeks",
  message: "I need a new marketing website for my consulting business.",
};

const env: ContactEmailEnv = {
  RESEND_API_KEY: "re_test_key",
  CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_FROM_EMAIL: "Portfolio <portfolio@example.com>",
};

function jsonResponse(body: unknown, init: { ok?: boolean; status?: number } = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: async () => body,
    text: async () => JSON.stringify(body),
  } as unknown as Response;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getContactEmailConfig", () => {
  it("is not configured when every variable is missing", () => {
    expect(getContactEmailConfig({})).toEqual({
      apiKey: "",
      to: "",
      from: "",
      configured: false,
    });
  });

  it.each(["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"] as const)(
    "is not configured when %s is missing",
    (missingKey) => {
      const partialEnv: ContactEmailEnv = { ...env, [missingKey]: "" };
      expect(getContactEmailConfig(partialEnv).configured).toBe(false);
    },
  );

  it("is configured when all three variables are present and trims values", () => {
    const config = getContactEmailConfig({
      RESEND_API_KEY: "  re_test_key  ",
      CONTACT_TO_EMAIL: " owner@example.com ",
      CONTACT_FROM_EMAIL: " Portfolio <portfolio@example.com> ",
    });
    expect(config).toEqual({
      apiKey: "re_test_key",
      to: "owner@example.com",
      from: "Portfolio <portfolio@example.com>",
      configured: true,
    });
  });
});

describe("singleLine", () => {
  it("removes line breaks and collapses whitespace", () => {
    expect(singleLine("  Ada\r\nLovelace \t  ")).toBe("Ada Lovelace");
    expect(singleLine("Line one\nLine two")).toBe("Line one Line two");
  });
});

describe("buildContactEmail", () => {
  it("builds a single-line subject that resists header injection", () => {
    const { subject } = buildContactEmail({
      ...input,
      name: "Ada\r\nBcc: victim@example.com",
    });
    expect(subject).toBe("New project inquiry from Ada Bcc: victim@example.com — Business website");
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it("includes every field in the plain-text body", () => {
    const { text } = buildContactEmail(input);
    expect(text).toContain("Name: Ada Lovelace");
    expect(text).toContain("Email: ada@example.com");
    expect(text).toContain("Project type: Business website");
    expect(text).toContain("Budget: $1,500 – $5,000");
    expect(text).toContain("Timeline: 2–4 weeks");
    expect(text).toContain("Project description:");
    expect(text).toContain(input.message);
    expect(text).toMatch(/Sent at \d{4}-\d{2}-\d{2}T/);
  });
});

describe("sendContactEmail", () => {
  it("returns not_configured without calling fetch when configuration is missing", async () => {
    const fetchImpl = vi.fn();
    const result = await sendContactEmail(input, { env: {}, fetchImpl: fetchImpl as unknown as typeof fetch });
    expect(result).toEqual({ ok: false, reason: "not_configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("posts the message to Resend and returns the provider id", async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ id: "email_123" }));
    const result = await sendContactEmail(input, {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    expect(result).toEqual({ ok: true, id: "email_123" });
    expect(fetchImpl).toHaveBeenCalledTimes(1);

    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({
      Authorization: "Bearer re_test_key",
      "Content-Type": "application/json",
    });

    const body = JSON.parse(String(init.body));
    expect(body.from).toBe("Portfolio <portfolio@example.com>");
    expect(body.to).toEqual(["owner@example.com"]);
    expect(body.reply_to).toBe("ada@example.com");
    expect(body.subject).toBe("New project inquiry from Ada Lovelace — Business website");
    expect(body.text).toContain(input.message);
    expect(body.html).toBeUndefined();
  });

  it("returns a null id when the provider response has no id", async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({}));
    const result = await sendContactEmail(input, {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result).toEqual({ ok: true, id: null });
  });

  it("treats a malformed provider response body as a successful send with no id", async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      json: async () => {
        throw new Error("invalid json");
      },
    })) as unknown as typeof fetch;
    const result = await sendContactEmail(input, { env, fetchImpl });
    expect(result).toEqual({ ok: true, id: null });
  });

  it("maps a non-ok provider response to provider_error", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = vi.fn(async () =>
      jsonResponse({ message: "Invalid API key" }, { ok: false, status: 401 }),
    );
    const result = await sendContactEmail(input, {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result).toEqual({ ok: false, reason: "provider_error" });
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("401"));
  });

  it("maps a network failure to provider_error without throwing", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = vi.fn(async () => {
      throw new Error("network down");
    });
    const result = await sendContactEmail(input, {
      env,
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result).toEqual({ ok: false, reason: "provider_error" });
    expect(errorSpy).toHaveBeenCalled();
  });
});
