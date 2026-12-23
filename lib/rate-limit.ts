import "server-only";

const hits = new Map<string, number[]>();

/**
 * Allows `limit` calls per `windowMs` for a key. Memory is per server instance,
 * so this slows down casual abuse only. Inserts made straight to the database
 * API are not covered.
 */
export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  recent.push(now);
  hits.set(key, recent);
  return true;
}
