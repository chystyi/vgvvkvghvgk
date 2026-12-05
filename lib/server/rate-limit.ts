// Simple fixed-window limiter. In-memory, so it is per server instance: it stops
// bursts from one client but is not a global quota. Combined with the honeypot
// and timing check this is enough for a lead form; add Cloudflare Turnstile if
// spam becomes a problem (see DEPLOYMENT.md).

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

export function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_HITS;
}
