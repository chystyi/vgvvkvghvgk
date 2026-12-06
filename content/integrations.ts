/*
 * Tools RTP can connect through their public APIs. Shown as integration
 * options only — not partnerships, endorsements or completed client projects.
 * Logos: Simple Icons (CC0) / official brand marks, rendered monochrome.
 * Tools without a logo file are shown as text.
 */
export type Tool = { id: string; name: string; logo?: string };

const toolList = {
  telegram: { id: "telegram", name: "Telegram", logo: "/logos/telegram.svg" },
  instagram: { id: "instagram", name: "Instagram", logo: "/logos/instagram.svg" },
  whatsapp: { id: "whatsapp", name: "WhatsApp", logo: "/logos/whatsapp.svg" },
  viber: { id: "viber", name: "Viber", logo: "/logos/viber.svg" },
  gmail: { id: "gmail", name: "Gmail", logo: "/logos/gmail.svg" },
  site: { id: "site", name: "Форма на сайті" },
  sheets: { id: "sheets", name: "Google Таблиці", logo: "/logos/googlesheets.svg" },
  drive: { id: "drive", name: "Google Диск", logo: "/logos/googledrive.svg" },
  calendar: { id: "calendar", name: "Google Календар", logo: "/logos/googlecalendar.svg" },
  hubspot: { id: "hubspot", name: "HubSpot", logo: "/logos/hubspot.svg" },
  keycrm: { id: "keycrm", name: "KeyCRM" },
  notion: { id: "notion", name: "Notion", logo: "/logos/notion.svg" },
  trello: { id: "trello", name: "Trello", logo: "/logos/trello.svg" },
  slack: { id: "slack", name: "Slack", logo: "/logos/slack.svg" },
  shopify: { id: "shopify", name: "Shopify", logo: "/logos/shopify.svg" },
  woocommerce: { id: "woocommerce", name: "WooCommerce", logo: "/logos/woocommerce.svg" },
  horoshop: { id: "horoshop", name: "Хорошоп" },
  prom: { id: "prom", name: "Prom.ua" },
  novaposhta: { id: "novaposhta", name: "Нова пошта" },
  checkbox: { id: "checkbox", name: "Checkbox" },
  openai: { id: "openai", name: "OpenAI", logo: "/logos/openai.svg" },
  claude: { id: "claude", name: "Claude", logo: "/logos/claude.svg" },
  gemini: { id: "gemini", name: "Gemini", logo: "/logos/googlegemini.svg" },
  n8n: { id: "n8n", name: "n8n", logo: "/logos/n8n.svg" },
  make: { id: "make", name: "Make", logo: "/logos/make.svg" },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof toolList;
export const tools: Record<ToolId, Tool> = toolList;
