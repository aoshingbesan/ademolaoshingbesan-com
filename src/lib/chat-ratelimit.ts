import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Per-visitor limits for the site chat: 10 messages per 10 minutes and 30 a
// day, keyed on IP. Stored in Upstash Redis (Vercel Marketplace) so limits
// hold across serverless instances. The IP is only used as a hashed key here
// and is never logged anywhere else.
//
// Without Upstash env vars (local dev, or before the integration is added)
// it falls back to an in-memory limiter: fine locally, per-instance only on
// Vercel.

const hasRedis = Boolean(
  (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) &&
    (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN),
);

const redis = hasRedis ? Redis.fromEnv() : null;

function limiter(redis: Redis, prefix: string, tokens: number, window: `${number} ${"m" | "d"}`) {
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(tokens, window),
    prefix: `chat:${prefix}`,
    analytics: false,
  });
}

const burst = redis ? limiter(redis, "10m", 10, "10 m") : null;
const daily = redis ? limiter(redis, "1d", 30, "1 d") : null;

// In-memory fallback: timestamps per key.
const hits = new Map<string, number[]>();
function memoryLimit(key: string): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < 86_400_000);
  const recent = list.filter((t) => now - t < 600_000).length;
  if (recent >= 10 || list.length >= 30) return false;
  list.push(now);
  hits.set(key, list);
  return true;
}

export async function allowChat(ip: string): Promise<boolean> {
  if (!burst || !daily) return memoryLimit(ip);
  try {
    const [a, b] = await Promise.all([burst.limit(ip), daily.limit(ip)]);
    return a.success && b.success;
  } catch {
    // Redis down: don't take the chat down with it.
    return memoryLimit(ip);
  }
}
