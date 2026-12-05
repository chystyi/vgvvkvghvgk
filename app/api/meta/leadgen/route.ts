import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { sendTelegram } from "@/lib/server/notify";

/*
 * Meta Lead Ads (Instant Forms) webhook — alternative acquisition path.
 * Inactive until META_WEBHOOK_VERIFY_TOKEN and META_APP_SECRET are set.
 * Setup steps: DEPLOYMENT.md → "Meta Instant Forms".
 *
 * GET  — subscription verification handshake.
 * POST — `leadgen` change notifications. Signature-verified. If a page access
 *        token is configured, the lead's answers are fetched from the Graph API;
 *        either way the lead is forwarded to the Telegram lead chat.
 */

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const expected = process.env.META_WEBHOOK_VERIFY_TOKEN;
  if (expected && p.get("hub.mode") === "subscribe" && p.get("hub.verify_token") === expected) {
    return new NextResponse(p.get("hub.challenge") ?? "", { status: 200, headers: { "content-type": "text/plain" } });
  }
  return new NextResponse("forbidden", { status: 403 });
}

function validSignature(body: string, header: string | null) {
  const secret = process.env.META_APP_SECRET;
  if (!secret || !header?.startsWith("sha256=")) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(body).digest("hex"));
  const given = Buffer.from(header.slice(7));
  return expected.length === given.length && timingSafeEqual(expected, given);
}

type LeadgenValue = { leadgen_id?: string; form_id?: string; page_id?: string; ad_id?: string; created_time?: number };

async function fetchLeadFields(leadId: string): Promise<string[] | null> {
  const token = process.env.META_PAGE_ACCESS_TOKEN;
  if (!token) return null;
  const version = process.env.META_GRAPH_VERSION || "v23.0";
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(leadId)}?fields=field_data,ad_name,campaign_name`, {
      headers: { authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      field_data?: { name: string; values: string[] }[];
      ad_name?: string;
      campaign_name?: string;
    };
    const lines = (data.field_data ?? []).map((f) => `<b>${esc(f.name)}:</b> ${esc(f.values.join(", "))}`);
    if (data.campaign_name) lines.push(`Кампанія: ${esc(data.campaign_name)}`);
    if (data.ad_name) lines.push(`Оголошення: ${esc(data.ad_name)}`);
    return lines;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  if (!validSignature(body, req.headers.get("x-hub-signature-256"))) {
    return new NextResponse("invalid signature", { status: 401 });
  }

  let payload: { object?: string; entry?: { changes?: { field?: string; value?: LeadgenValue }[] }[] };
  try {
    payload = JSON.parse(body);
  } catch {
    return new NextResponse("bad request", { status: 400 });
  }

  const leads = (payload.entry ?? [])
    .flatMap((e) => e.changes ?? [])
    .filter((c) => c.field === "leadgen" && c.value?.leadgen_id)
    .map((c) => c.value!);

  for (const lead of leads) {
    const fields = await fetchLeadFields(lead.leadgen_id!);
    const text = [
      `<b>Нова заявка з Meta Instant Form</b> · <code>${esc(lead.leadgen_id!)}</code>`,
      "",
      ...(fields ?? ["Дані форми: відкрийте Meta Business Suite → Ліди (токен сторінки не налаштовано)."]),
      "",
      lead.form_id ? `Форма: ${esc(lead.form_id)}` : null,
      lead.ad_id ? `Оголошення ID: ${esc(lead.ad_id)}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    try {
      await sendTelegram(text);
    } catch (e) {
      console.error(`[meta-lead] ${lead.leadgen_id} not forwarded: ${(e as Error).message}`);
    }
  }

  // Always acknowledge quickly so Meta does not retry indefinitely.
  return NextResponse.json({ ok: true, received: leads.length });
}
