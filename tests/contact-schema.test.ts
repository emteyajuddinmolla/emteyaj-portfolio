import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS } from "@/content/form-options";
import {
  checkSubmissionTiming,
  collectFieldErrors,
  contactFormSchema,
} from "@/lib/contact-schema";

const validPayload = {
  name: "Ada Lovelace",
  email: "Ada@Example.com",
  projectType: "Business website",
  budget: "$1,500 – $5,000",
  timeline: "2–4 weeks",
  message: "I need a new marketing website for my consulting business.",
  website: "",
  startedAt: 1_700_000_000_000,
};

describe("contactFormSchema", () => {
  it("accepts a complete, valid payload", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("trims text fields and lowercases the email address", () => {
    const result = contactFormSchema.parse({
      ...validPayload,
      name: "  Ada Lovelace  ",
      email: "  ADA@Example.COM ",
      message: "  I need a new marketing website for my consulting business.  ",
    });
    expect(result.name).toBe("Ada Lovelace");
    expect(result.email).toBe("ada@example.com");
    expect(result.message).toBe("I need a new marketing website for my consulting business.");
  });

  it("defaults the honeypot to an empty string when omitted", () => {
    const withoutHoneypot: Partial<typeof validPayload> = { ...validPayload };
    delete withoutHoneypot.website;
    const result = contactFormSchema.parse(withoutHoneypot);
    expect(result.website).toBe("");
  });

  it("rejects a name that is too short", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, name: "A" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error)).toEqual({
        name: "Please enter your full name.",
      });
    }
  });

  it("rejects a name longer than the limit", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      name: "A".repeat(CONTACT_LIMITS.nameMax + 1),
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error).name).toBe("Name is too long.");
    }
  });

  it.each(["not-an-email", "ada@", "@example.com", "ada example.com", ""])(
    "rejects invalid email %j",
    (email) => {
      const result = contactFormSchema.safeParse({ ...validPayload, email });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(collectFieldErrors(result.error).email).toBe(
          "Please enter a valid email address.",
        );
      }
    },
  );

  it("rejects unknown project types, budgets and timelines", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      projectType: "Something made up",
      budget: "$1,000,000",
      timeline: "Yesterday",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error)).toEqual({
        projectType: "Please choose a project type.",
        budget: "Please choose a budget range.",
        timeline: "Please choose a timeline.",
      });
    }
  });

  it("rejects a message below the minimum length", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, message: "Too short" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error).message).toBe(
        `Please describe your project in at least ${CONTACT_LIMITS.messageMin} characters.`,
      );
    }
  });

  it("rejects a message above the maximum length", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      message: "x".repeat(CONTACT_LIMITS.messageMax + 1),
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error).message).toBe(
        `Please keep your message under ${CONTACT_LIMITS.messageMax.toLocaleString()} characters.`,
      );
    }
  });

  it("rejects a filled honeypot", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      // Honeypot errors are internal and never mapped to a visible field.
      expect(collectFieldErrors(result.error)).toEqual({});
    }
  });

  it.each([undefined, 0, -10, "abc", 12.5])(
    "rejects an invalid startedAt value (%j)",
    (startedAt) => {
      const result = contactFormSchema.safeParse({ ...validPayload, startedAt });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(collectFieldErrors(result.error)).toEqual({});
      }
    },
  );

  it("coerces a numeric timestamp supplied as a string", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      startedAt: String(validPayload.startedAt),
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.startedAt).toBe(validPayload.startedAt);
  });
});

describe("collectFieldErrors", () => {
  it("keeps only the first error for each user-facing field", () => {
    const result = contactFormSchema.safeParse({
      name: "",
      email: "nope",
      projectType: "Nope",
      budget: "Nope",
      timeline: "Nope",
      message: "",
      website: "spam",
      startedAt: 0,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = collectFieldErrors(result.error);
      expect(Object.keys(errors).sort()).toEqual([
        "budget",
        "email",
        "message",
        "name",
        "projectType",
        "timeline",
      ]);
      expect(errors).not.toHaveProperty("website");
      expect(errors).not.toHaveProperty("startedAt");
    }
  });
});

describe("checkSubmissionTiming", () => {
  const now = 1_700_000_100_000;

  it("asks the visitor to slow down when the form was submitted too quickly", () => {
    expect(checkSubmissionTiming(now - 500, now)).toBe(
      "Please take a moment to check your message and try again.",
    );
    expect(checkSubmissionTiming(now - (CONTACT_LIMITS.minFillTimeMs - 1), now)).toBe(
      "Please take a moment to check your message and try again.",
    );
  });

  it("accepts submissions at or after the minimum fill time", () => {
    expect(checkSubmissionTiming(now - CONTACT_LIMITS.minFillTimeMs, now)).toBeNull();
    expect(checkSubmissionTiming(now - 10_000, now)).toBeNull();
  });

  it("accepts a submission exactly at the maximum age", () => {
    expect(checkSubmissionTiming(now - CONTACT_LIMITS.maxFormAgeMs, now)).toBeNull();
  });

  it("rejects a form that has expired", () => {
    expect(checkSubmissionTiming(now - CONTACT_LIMITS.maxFormAgeMs - 1, now)).toBe(
      "This form has expired. Please reload the page and try again.",
    );
  });
});
