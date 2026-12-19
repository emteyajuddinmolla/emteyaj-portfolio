import { CONTACT_LIMITS } from "@/content/form-options";

interface RateLimitEntry {
  timestamps: number[];
}

const buckets = new Map<string, RateLimitEntry>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Fixed-window in-memory rate limiter.
 *
 * Note: on serverless platforms each instance keeps its own map, so this is a
 * first line of defence rather than a global guarantee. For higher-traffic
 * deployments, back it with a shared store (e.g. Upstash Redis).
 */
export function checkRateLimit(
  key: string,
  options: { max?: number; windowMs?: number; now?: number } = {},
): RateLimitResult {
  const max = options.max ?? CONTACT_LIMITS.rateLimitMax;
  const windowMs = options.windowMs ?? CONTACT_LIMITS.rateLimitWindowMs;
  const now = options.now ?? Date.now();
  const cutoff = now - windowMs;

  const entry = buckets.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((timestamp) => timestamp > cutoff);

  if (recent.length >= max) {
    buckets.set(key, { timestamps: recent });
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 5000) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.timestamps.every((timestamp) => timestamp <= cutoff)) {
        buckets.delete(bucketKey);
      }
    }
  }

  return {
    allowed: true,
    remaining: max - recent.length,
    retryAfterSeconds: 0,
  };
}

/** Test helper: clear all buckets between test cases. */
export function resetRateLimitStore(): void {
  buckets.clear();
}
