import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OPTIONS, POST } from "@/app/api/contact/route.handler";
import type { ContactApiResponse } from "@/lib/contact-schema";

const { sendContactEmailMock } = vi.hoisted(() => ({
  sendContactEmailMock: vi.fn(),
}));

vi.mock("@/lib/email", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/email")>();
  return { ...actual, sendContactEmail: sendContactEmailMock };
});

const validPayload = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  projectType: "Business website",
  budget: "$1,500 – $5,000",
  timeline: "2–4 weeks",
  message: "I need a new marketing website for my consulting business.",
  website: "",
};

let ipCounter = 0;
function nextIp(): string {
  ipCounter += 1;
  return `198.51.100.${ipCounter}`;
}

function freshPayload(overrides: Record<string, unknown> = {}) {
  return { ...validPayload, startedAt: Date.now() - 10_000, ...overrides };
}

function makeRequest(
  body: unknown,
  options: { headers?: Record<string, string | undefined>; rawBody?: string } = {},
) {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    origin: "http://localhost:3000",
    "x-forwarded-host": "localhost:3000",
    "x-forwarded-for": nextIp(),
  };
  for (const [key, value] of Object.entries(options.headers ?? {})) {
    if (value === undefined) delete headers[key];
    else headers[key] = value;
  }
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers,
    body: options.rawBody ?? JSON.stringify(body),
  });
}

async function readBody(response: Response): Promise<ContactApiResponse> {
  return (await response.json()) as ContactApiResponse;
}

let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  sendContactEmailMock.mockReset();
  consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  consoleErrorSpy.mockRestore();
});

describe("POST /api/contact", () => {
  it("sends a valid submission and returns an honest success message", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: true, id: "email_123" });

    const response = await POST(
      makeRequest(
        freshPayload({ name: "  Grace Hopper  ", email: "Grace@Example.COM" }),
      ),
    );
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({
      ok: true,
      message: "Thanks — your message has been sent. I'll get back to you as soon as I can.",
    });
    expect(sendContactEmailMock).toHaveBeenCalledTimes(1);
    expect(sendContactEmailMock).toHaveBeenCalledWith({
      name: "Grace Hopper",
      email: "grace@example.com",
      projectType: validPayload.projectType,
      budget: validPayload.budget,
      timeline: validPayload.timeline,
      message: validPayload.message,
    });
  });

  it("returns 503 without pretending to succeed when email is not configured", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: false, reason: "not_configured" });

    const response = await POST(makeRequest(freshPayload()));
    const body = await readBody(response);

    expect(response.status).toBe(503);
    expect(body).toEqual({
      ok: false,
      error: "Email delivery isn't configured yet, so this form can't send messages right now.",
    });
  });

  it("returns 502 when the email provider fails", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: false, reason: "provider_error" });

    const response = await POST(makeRequest(freshPayload()));
    const body = await readBody(response);

    expect(response.status).toBe(502);
    expect(body).toEqual({
      ok: false,
      error: "I couldn't send your message right now. Please try again in a moment.",
    });
  });

  it("returns 400 with field errors for invalid submissions", async () => {
    const response = await POST(
      makeRequest(
        freshPayload({
          name: "A",
          email: "not-an-email",
          projectType: "Unknown",
          budget: "Unknown",
          timeline: "Unknown",
          message: "Too short",
        }),
      ),
    );
    const body = await readBody(response);

    expect(response.status).toBe(400);
    expect(body.ok).toBe(false);
    if (!body.ok) {
      expect(body.error).toBe("Please check the highlighted fields and try again.");
      expect(body.fieldErrors).toEqual({
        name: "Please enter your full name.",
        email: "Please enter a valid email address.",
        projectType: "Please choose a project type.",
        budget: "Please choose a budget range.",
        timeline: "Please choose a timeline.",
        message: "Please describe your project in at least 20 characters.",
      });
    }
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("returns a generic 400 when only internal fields are invalid", async () => {
    const response = await POST(makeRequest(freshPayload({ website: "https://spam.example" })));
    const body = await readBody(response);

    expect(response.status).toBe(400);
    expect(body).toEqual({
      ok: false,
      error: "Your message couldn't be submitted. Please try again.",
    });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("rejects a submission sent faster than a human could type", async () => {
    const response = await POST(makeRequest(freshPayload({ startedAt: Date.now() - 200 })));
    const body = await readBody(response);

    expect(response.status).toBe(400);
    expect(body).toEqual({
      ok: false,
      error: "Please take a moment to check your message and try again.",
    });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("rejects an expired form submission", async () => {
    const response = await POST(
      makeRequest(freshPayload({ startedAt: Date.now() - 1000 * 60 * 60 * 25 })),
    );
    const body = await readBody(response);

    expect(response.status).toBe(400);
    expect(body).toEqual({
      ok: false,
      error: "This form has expired. Please reload the page and try again.",
    });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("blocks cross-origin browser requests", async () => {
    const response = await POST(
      makeRequest(freshPayload(), { headers: { origin: "https://evil.example" } }),
    );
    expect(response.status).toBe(403);
    expect(await readBody(response)).toEqual({ ok: false, error: "Request blocked." });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("blocks requests whose Origin does not match the forwarded host", async () => {
    const response = await POST(
      makeRequest(freshPayload(), { headers: { "x-forwarded-host": "other.example" } }),
    );
    expect(response.status).toBe(403);
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("blocks malformed Origin headers", async () => {
    const response = await POST(
      makeRequest(freshPayload(), { headers: { origin: "not a url" } }),
    );
    expect(response.status).toBe(403);
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("allows non-browser requests that omit the Origin header", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: true, id: "email_456" });
    const response = await POST(makeRequest(freshPayload(), { headers: { origin: undefined } }));
    expect(response.status).toBe(200);
  });

  it("allows the canonical static site origin cross-origin and returns CORS headers", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: true, id: "email_cors" });
    const origin = "https://emteyajuddinmolla.freedev.app";

    const response = await POST(
      makeRequest(freshPayload(), {
        headers: { origin, "x-forwarded-host": "emteyaj-portfolio.vercel.app" },
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("access-control-allow-origin")).toBe(origin);
    expect(response.headers.get("vary")).toContain("Origin");
    expect(sendContactEmailMock).toHaveBeenCalledTimes(1);
  });

  it("includes CORS headers on error responses for the canonical site origin", async () => {
    const origin = "https://emteyajuddinmolla.freedev.app";

    const response = await POST(
      makeRequest(null, {
        rawBody: JSON.stringify(freshPayload({ email: "not-an-email" })),
        headers: { origin, "x-forwarded-host": "emteyaj-portfolio.vercel.app" },
      }),
    );

    expect(response.status).toBe(400);
    expect(response.headers.get("access-control-allow-origin")).toBe(origin);
  });

  it("rejects unknown origins even when they differ from the API host", async () => {
    const response = await POST(
      makeRequest(freshPayload(), {
        headers: {
          origin: "https://evil.example",
          "x-forwarded-host": "emteyaj-portfolio.vercel.app",
        },
      }),
    );
    expect(response.status).toBe(403);
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("answers CORS preflight requests from the canonical static site origin", async () => {
    const origin = "https://emteyajuddinmolla.freedev.app";
    const response = await OPTIONS(
      new Request("https://emteyaj-portfolio.vercel.app/api/contact", {
        method: "OPTIONS",
        headers: { origin, "x-forwarded-host": "emteyaj-portfolio.vercel.app" },
      }),
    );

    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe(origin);
    expect(response.headers.get("access-control-allow-methods")).toBe("POST, OPTIONS");
    expect(response.headers.get("access-control-allow-headers")).toBe("Content-Type");
    expect(response.headers.get("vary")).toContain("Origin");
  });

  it("rejects CORS preflight requests from unknown origins", async () => {
    const response = await OPTIONS(
      new Request("https://emteyaj-portfolio.vercel.app/api/contact", {
        method: "OPTIONS",
        headers: { origin: "https://evil.example", "x-forwarded-host": "emteyaj-portfolio.vercel.app" },
      }),
    );

    expect(response.status).toBe(403);
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("rejects unsupported content types with 415", async () => {
    const response = await POST(
      makeRequest(freshPayload(), { headers: { "content-type": "text/plain" } }),
    );
    expect(response.status).toBe(415);
    expect(await readBody(response)).toEqual({ ok: false, error: "Unsupported content type." });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("rejects oversized request bodies with 413 before parsing", async () => {
    const response = await POST(
      makeRequest(null, {
        rawBody: JSON.stringify(freshPayload({ message: "x".repeat(21_000) })),
      }),
    );
    expect(response.status).toBe(413);
    expect(await readBody(response)).toEqual({ ok: false, error: "Your message is too long." });
    expect(sendContactEmailMock).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON with 400", async () => {
    const response = await POST(makeRequest(null, { rawBody: "{ not json" }));
    expect(response.status).toBe(400);
    expect(await readBody(response)).toEqual({ ok: false, error: "Invalid request body." });
  });

  it.each([[], "string", 42, null])("rejects non-object JSON payloads (%j)", async (payload) => {
    const response = await POST(makeRequest(null, { rawBody: JSON.stringify(payload) }));
    expect(response.status).toBe(400);
    expect(await readBody(response)).toEqual({ ok: false, error: "Invalid request body." });
  });

  it("rate limits repeated submissions from the same IP with 429 and Retry-After", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: true, id: "email_789" });
    const headers = { "x-forwarded-for": "203.0.113.50" };

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const okResponse = await POST(makeRequest(freshPayload(), { headers }));
      expect(okResponse.status).toBe(200);
    }

    const blocked = await POST(makeRequest(freshPayload(), { headers }));
    const body = await readBody(blocked);
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(body.ok).toBe(false);
    if (!body.ok) expect(body.error).toMatch(/Too many messages/i);
    expect(sendContactEmailMock).toHaveBeenCalledTimes(5);
  });

  it("uses the first address in X-Forwarded-For as the rate-limit key", async () => {
    sendContactEmailMock.mockResolvedValue({ ok: true, id: "email_abc" });

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await POST(
        makeRequest(freshPayload(), { headers: { "x-forwarded-for": "203.0.113.77, 10.0.0.2" } }),
      );
      expect(response.status).toBe(200);
    }

    const blocked = await POST(
      makeRequest(freshPayload(), { headers: { "x-forwarded-for": "203.0.113.77, 10.0.0.9" } }),
    );
    expect(blocked.status).toBe(429);

    const otherClient = await POST(
      makeRequest(freshPayload(), { headers: { "x-forwarded-for": "203.0.113.78" } }),
    );
    expect(otherClient.status).toBe(200);
  });
});
