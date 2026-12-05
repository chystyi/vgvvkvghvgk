// Server-only lead delivery. Secrets are read from process.env at request time
// and never reach the browser (no NEXT_PUBLIC_ prefix).

import type { LeadData } from "../lead";

const serviceLabel: Record<LeadData["service"], string> = {
  automation: "Автоматизація бізнес-процесів",
  ai: "AI-асистенти та чат-боти",
  ecommerce: "Автоматизація інтернет-магазинів",
  development: "Індивідуальна розробка",
  unsure: "Ще не знає",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type DeliveryResult = { delivered: boolean; channels: string[]; errors: string[] };

export function deliveryConfigured() {
  return Boolean((process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) || process.env.LEAD_WEBHOOK_URL);
}

export async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("telegram not configured");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      link_preview_options: { is_disabled: true },
      ...(process.env.TELEGRAM_THREAD_ID ? { message_thread_id: Number(process.env.TELEGRAM_THREAD_ID) } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`telegram ${res.status}`);
}

function contactLink(contact: string) {
  const tg = contact.match(/^@([a-zA-Z0-9_]+)$/) ?? contact.match(/t\.me\/([a-zA-Z0-9_]+)/);
  if (tg) return `<a href="https://t.me/${tg[1]}">@${esc(tg[1])}</a>`;
  return esc(contact);
}

export function formatLead(id: string, lead: LeadData) {
  const a = lead.attribution ?? {};
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    .filter((k) => a[k as keyof typeof a])
    .map((k) => `${k.replace("utm_", "")}: ${esc(String(a[k as keyof typeof a]))}`);
  const lines = [
    `<b>Нова заявка з сайту</b> · <code>${id}</code>`,
    "",
    `<b>Ім’я:</b> ${esc(lead.name)}`,
    `<b>Контакт:</b> ${contactLink(lead.contact)}`,
    lead.company ? `<b>Компанія:</b> ${esc(lead.company)}` : null,
    `<b>Напрям:</b> ${serviceLabel[lead.service]}`,
    "",
    `<b>Задача:</b>\n${esc(lead.message)}`,
    "",
    lead.page ? `Сторінка: ${esc(lead.page)}` : null,
    a.landing && a.landing !== lead.page ? `Вхід: ${esc(String(a.landing))}` : null,
    utm.length ? `UTM — ${utm.join(" · ")}` : null,
    a.fbclid ? "Клік з Meta (fbclid)" : null,
    a.gclid ? "Клік з Google Ads (gclid)" : null,
    a.referrer ? `Реферер: ${esc(String(a.referrer))}` : null,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export async function deliverLead(id: string, lead: LeadData): Promise<DeliveryResult> {
  const result: DeliveryResult = { delivered: false, channels: [], errors: [] };
  const jobs: Promise<void>[] = [];

  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    jobs.push(
      sendTelegram(formatLead(id, lead))
        .then(() => void result.channels.push("telegram"))
        .catch((e: Error) => void result.errors.push(e.message)),
    );
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    jobs.push(
      fetch(webhook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
        },
        body: JSON.stringify({ id, receivedAt: new Date().toISOString(), source: "site_form", ...lead }),
        signal: AbortSignal.timeout(8000),
      })
        .then((r) => {
          if (!r.ok) throw new Error(`webhook ${r.status}`);
          result.channels.push("webhook");
        })
        .catch((e: Error) => void result.errors.push(e.message)),
    );
  }

  await Promise.all(jobs);
  result.delivered = result.channels.length > 0;
  return result;
}
