import { NextResponse, type NextRequest } from "next/server";
import { validateLead } from "@/lib/lead";
import { deliverLead, deliveryConfigured } from "@/lib/server/notify";
import { rateLimited } from "@/lib/server/rate-limit";

const MIN_FILL_MS = 2500;
const MAX_BODY = 16 * 1024;

const json = (status: number, body: object) =>
  NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });

function newId() {
  return "L" + crypto.randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase();
}

export async function POST(req: NextRequest) {
  // Same-origin only: browsers always send Origin on cross-site POSTs.
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    try {
      if (new URL(origin).host !== host) return json(403, { ok: false, error: "forbidden" });
    } catch {
      return json(403, { ok: false, error: "forbidden" });
    }
  }

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json(415, { ok: false, error: "unsupported" });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "rate_limited", message: "Забагато спроб. Спробуйте трохи пізніше або напишіть нам у Telegram." });
  }

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return json(413, { ok: false, error: "too_large" });
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: "bad_json" });
  }

  const result = validateLead(raw);
  if (!result.ok) return json(422, { ok: false, error: "validation", fields: result.errors });

  const id = newId();

  // Bots: filled honeypot or impossibly fast submission. Pretend success so the
  // bot learns nothing, but do not deliver or count it as a conversion.
  const tooFast = !result.startedAt || Date.now() - result.startedAt < MIN_FILL_MS;
  if (result.honeypot || tooFast) {
    console.warn(`[lead] dropped as spam (${result.honeypot ? "honeypot" : "timing"})`);
    return json(200, { ok: true, id, spam: true });
  }

  if (!deliveryConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[lead] ${id} (no delivery configured, dev mode)\n`, result.data);
      return json(200, { ok: true, id, dev: true });
    }
    console.error(`[lead] ${id} NOT DELIVERED: no TELEGRAM_* or LEAD_WEBHOOK_URL configured`);
    return json(503, { ok: false, error: "not_configured" });
  }

  const delivery = await deliverLead(id, result.data);
  if (!delivery.delivered) {
    console.error(`[lead] ${id} delivery failed: ${delivery.errors.join("; ")}`);
    return json(502, { ok: false, error: "delivery_failed" });
  }
  if (delivery.errors.length) console.warn(`[lead] ${id} partial delivery: ${delivery.errors.join("; ")}`);

  return json(200, { ok: true, id });
}
