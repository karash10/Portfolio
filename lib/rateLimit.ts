import type { NextRequest } from "next/server";

/*
  Minimal in-memory sliding-window rate limiter.

  Good enough to stop a script hammering the login or contact endpoints from
  one address. Limitation: state lives in the server process, so on a
  serverless host (e.g. Vercel) each warm instance keeps its own counters and
  they reset on cold start. For hard guarantees, back this with Redis/KV
  (e.g. Upstash) — the function signature can stay the same.
*/

const hits = new Map<string, number[]>();
let lastSweep = 0;

export interface RateLimitResult {
  ok: boolean;
  /** Seconds until the caller may try again (0 when ok). */
  retryAfter: number;
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();

  // Periodically drop stale keys so the map can't grow without bound
  if (now - lastSweep > 60_000) {
    lastSweep = now;
    for (const [k, times] of hits) {
      if (times.every((t) => now - t > windowMs)) hits.delete(k);
    }
  }

  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    const retryAfter = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
    return { ok: false, retryAfter };
  }

  recent.push(now);
  hits.set(key, recent);
  return { ok: true, retryAfter: 0 };
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
