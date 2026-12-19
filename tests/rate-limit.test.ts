import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CONTACT_LIMITS } from "@/content/form-options";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rate-limit";

const BASE = 1_700_000_000_000;

describe("checkRateLimit", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  afterEach(() => {
    resetRateLimitStore();
  });

  it("allows requests up to the configured maximum", () => {
    const options = { max: 3, windowMs: 10_000, now: BASE };
    expect(checkRateLimit("client-a", options)).toEqual({
      allowed: true,
      remaining: 2,
      retryAfterSeconds: 0,
    });
    expect(checkRateLimit("client-a", { ...options, now: BASE + 1_000 }).remaining).toBe(1);
    expect(checkRateLimit("client-a", { ...options, now: BASE + 2_000 }).remaining).toBe(0);
  });

  it("blocks the request after the maximum is reached and reports a retry delay", () => {
    const options = { max: 3, windowMs: 10_000 };
    checkRateLimit("client-b", { ...options, now: BASE });
    checkRateLimit("client-b", { ...options, now: BASE + 1_000 });
    checkRateLimit("client-b", { ...options, now: BASE + 2_000 });

    const blocked = checkRateLimit("client-b", { ...options, now: BASE + 3_000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    // Oldest request was at BASE, window ends at BASE + 10_000: 7s remaining.
    expect(blocked.retryAfterSeconds).toBe(7);
  });

  it("never reports a retry delay below one second", () => {
    const options = { max: 1, windowMs: 10_000 };
    checkRateLimit("client-c", { ...options, now: BASE });
    const blocked = checkRateLimit("client-c", { ...options, now: BASE + 9_999 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(1);
  });

  it("allows requests again once older entries leave the sliding window", () => {
    const options = { max: 2, windowMs: 10_000 };
    checkRateLimit("client-d", { ...options, now: BASE });
    checkRateLimit("client-d", { ...options, now: BASE + 1_000 });
    expect(checkRateLimit("client-d", { ...options, now: BASE + 5_000 }).allowed).toBe(false);

    // At BASE + 10_001 the first timestamp has left the window, so one slot is free.
    const afterOneExpires = checkRateLimit("client-d", { ...options, now: BASE + 10_001 });
    expect(afterOneExpires).toEqual({ allowed: true, remaining: 0, retryAfterSeconds: 0 });

    // The slot is used again; the second timestamp is still inside the window.
    const blockedAgain = checkRateLimit("client-d", { ...options, now: BASE + 10_002 });
    expect(blockedAgain.allowed).toBe(false);
    expect(blockedAgain.retryAfterSeconds).toBe(1);

    // Once every entry has expired the client is fully reset.
    const fresh = checkRateLimit("client-d", { ...options, now: BASE + 30_000 });
    expect(fresh).toEqual({ allowed: true, remaining: 1, retryAfterSeconds: 0 });
  });

  it("keeps separate buckets for separate keys", () => {
    const options = { max: 1, windowMs: 10_000, now: BASE };
    expect(checkRateLimit("client-e", options).allowed).toBe(true);
    expect(checkRateLimit("client-e", options).allowed).toBe(false);
    expect(checkRateLimit("client-f", options).allowed).toBe(true);
  });

  it("falls back to the contact form defaults when no options are given", () => {
    const now = Date.now();
    for (let i = 0; i < CONTACT_LIMITS.rateLimitMax; i += 1) {
      expect(checkRateLimit("client-defaults", { now }).allowed).toBe(true);
    }
    const blocked = checkRateLimit("client-defaults", { now });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(blocked.retryAfterSeconds).toBeLessThanOrEqual(
      CONTACT_LIMITS.rateLimitWindowMs / 1000,
    );
  });

  it("clears all buckets when the store is reset", () => {
    const options = { max: 1, windowMs: 10_000, now: BASE };
    checkRateLimit("client-g", options);
    expect(checkRateLimit("client-g", options).allowed).toBe(false);
    resetRateLimitStore();
    expect(checkRateLimit("client-g", options).allowed).toBe(true);
  });
});
