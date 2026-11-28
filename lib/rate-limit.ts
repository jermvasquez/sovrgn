type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 8;

/** Best-effort limiter. Each serverless instance keeps its own memory. */
export function allowRequest(key: string): boolean {
  const now = Date.now();

  if (buckets.size > 500) {
    for (const [ip, bucket] of buckets) {
      if (bucket.resetAt < now) buckets.delete(ip);
    }
  }

  const current = buckets.get(key);
  if (!current || current.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (current.count >= LIMIT) return false;
  current.count += 1;
  return true;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim();
  return ip || request.headers.get("x-real-ip")?.trim() || "unknown";
}
