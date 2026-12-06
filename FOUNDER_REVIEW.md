# Founder review — open items

Everything below was left open on purpose instead of invented. Items marked
**blocker** must be resolved before public launch. In `npm run dev`, the
matching spots on the site show a dashed red "FOUNDER REVIEW" note; production
builds never show these notes.

## Blockers

1. **Case studies.** Every case slot is reserved and empty: 3 on the homepage, 6 on
   `/keisy`, 2 per service page. Add real projects to `content/cases.ts`; the
   type there documents every field. For each case set the honest `status`
   (`client` / `internal` / `prototype` / `demo`), and set `client.public: true`
   only if the client has given permission to publish their name.
2. **Legal entity for the privacy policy.** Fill `legalEntity` in `lib/site.ts`
   (ФОП/ТОВ name, code, address). The policy currently names "RTP — Routine to Profit".
3. **Privacy policy check.** Confirm the 3-year retention period, the list of
   processors (hosting, Telegram, CRM/webhook), and ideally have a lawyer read
   `app/polityka-konfidentsiinosti/page.tsx`.
4. **Lead delivery.** Production rejects leads (HTTP 503 → the form shows an
   error and a Telegram link) until `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`
   or `LEAD_WEBHOOK_URL` is set.

## Content to confirm

5. **Founder / team block** in "Про студію": set `founder` in `lib/site.ts`
   (name, role, short bio, optional photo in `/public/team/`). It renders automatically.
6. **About copy claims:** "невелика незалежна студія", "не працюємо через
   посередників", "залишаємося поруч після запуску". The three principles were
   adapted from the published RTP website.
7. **Contacts:** the site reuses `t.me/rtp_agency` and `solutions@rtp-agency.com`
   from the international site. Replace them via env if the Ukrainian market gets
   its own channel. A phone number is optional (`NEXT_PUBLIC_CONTACT_PHONE`).
8. **FAQ commitments:**
   - Ownership: "передаємо разом із доступами та документацією; умови щодо прав
     фіксуємо в договорі".
   - Support: "формат погоджуємо окремо".
   - Price: "називаємо вартість до початку робіт".
9. **E-commerce platform list** (`content/services.ts`, `internet-mahazyny.note`):
   Хорошоп, Prom.ua, Rozetka, KeyCRM, SalesDrive, Нова пошта, Укрпошта, Checkbox.
   Keep only the ones you are ready to integrate.
10. **AI models** named on the AI page: OpenAI, Anthropic Claude, Google Gemini.
11. **Tech stack** named on the development page: TypeScript, React, Next.js, Python,
    FastAPI, PostgreSQL, Redis, Docker (taken from the international site's stack).
12. **Make / n8n / Zapier** are mentioned in the automation FAQ. Confirm you
    offer them for simple scenarios.

## Commercial decisions (not stated anywhere yet)

13. **Is the first consultation free?** If so, say it next to the CTA and in the
    FAQ: it usually lifts the conversion rate of cold ad traffic.
14. **Response time.** For example "відповідаємо протягом робочого дня". Add it
    only if you can keep the promise.
15. **Domain** for the Ukrainian site (see DEPLOYMENT.md). Nothing was purchased.

## Brand

16. **Logo.** Redesigned: a disc (time) whose first quarter leaves as a red
    square (value). Approve or request changes; see `brand/README.md` and
    `public/brand/`. Earlier concepts A–C remain in `brand/concepts.html`.
17. **Dark redesign.** FAQ, process and "about" sections were removed from the
    pages by design. The FAQ texts are kept in `content/` and can be brought back.
    The homepage examples per service (`content/services.ts → examples`) need a quick check.
18. **Integrations shown** (`content/integrations.ts`): Telegram, Instagram, Viber,
    WhatsApp, Gmail, Google Таблиці/Диск/Календар, HubSpot, KeyCRM, Notion, Trello,
    Slack, Shopify, WooCommerce, Хорошоп, Prom.ua, Нова пошта, Checkbox, OpenAI,
    Claude, Gemini, n8n, Make. All have public APIs; they're shown as integration
    options with a "not a partnership" note. Remove any you don't want to offer.
19. **Scenarios** (`content/scenarios.ts`) are labelled as illustrations, not client
    projects. Check the step wording.
20. **Calculator defaults**: 5 people, 8 h/week, 200 ₴/h, 4.33 weeks/month.
    The automatable share is not asked directly (visitors can't know it); they
    pick the kind of routine instead: data transfer ≈60 %, mixed ≈40 % (default),
    many judgement calls ≈20 %. Confirm these working assumptions. Adjust in `components/home/Calculator.tsx` if needed.
