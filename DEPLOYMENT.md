# Deployment

The site is a standard Next.js 16 app (App Router, TypeScript, Tailwind CSS 4).
All pages are prerendered static HTML; only `/api/lead` and
`/api/meta/leadgen` run on the server. It is fully independent of the
international RTP website (separate repo/project, separate domain).

## 1. Local run

```bash
npm install
cp .env.example .env.local   # optional for local dev
npm run dev                  # http://localhost:3000
npm run build && npm start   # production mode locally
```

In development, a lead is accepted without any delivery channel and printed to
the terminal.

## 2. Hosting (recommended: Vercel)

1. Push this folder to a **new** Git repository. Do not reuse the international
   site's repository.
2. In Vercel, choose New Project → import the repo. The framework is detected
   automatically; no build settings need changing.
3. Add environment variables from `.env.example` (Production and, separately,
   Preview). At minimum:
   - `NEXT_PUBLIC_SITE_URL=https://<your-domain>`
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (or `LEAD_WEBHOOK_URL`)
   - leave `NEXT_PUBLIC_ALLOW_INDEXING=false` until launch is approved
4. Deploy, open the preview URL and submit a test lead.

Any other Node.js 20.9+ host works too: run `npm ci && npm run build && npm start`
behind HTTPS.

> `NEXT_PUBLIC_*` variables are inlined at build time. **Redeploy** after
> changing them.

## 3. Domain

Nothing has been purchased. After the founder chooses and buys the domain
(e.g. a `.com.ua` / `.ua` name from a Ukrainian registrar):

1. In Vercel, go to Project → Settings → Domains and add `example.com.ua` and
   `www.example.com.ua`. Set one as primary; the other redirects to it.
2. At the registrar, create the DNS records Vercel shows. Usually these are:
   - apex `@` → **A** `76.76.21.21`
   - `www` → **CNAME** `cname.vercel-dns.com`

   Always use the exact values on the Vercel Domains screen, which may be
   project-specific.
3. Wait for DNS to propagate and for Vercel to issue the TLS certificate (automatic).
4. Set `NEXT_PUBLIC_SITE_URL` to the primary domain and redeploy.
5. If Meta ads will be used, verify the domain in Meta Business Settings →
   Brand Safety → Domains (DNS TXT record).

## 4. Lead delivery

**Telegram (recommended).**

1. Create a bot with @BotFather and copy the token to `TELEGRAM_BOT_TOKEN`.
2. Add the bot to the private leads group and send any message there.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id`
   (negative for groups) to `TELEGRAM_CHAT_ID`. For a forum topic, also set
   `TELEGRAM_THREAD_ID`.

Each lead arrives as one message with the name, contact, service (taken from the page the form is on; "unsure" elsewhere),
message, page, UTM tags and click IDs.

**Webhook (optional, CRM / Make / n8n).** Set `LEAD_WEBHOOK_URL` (and
optionally `LEAD_WEBHOOK_SECRET`, sent as a Bearer token). The webhook receives
JSON: `{ id, receivedAt, source, name, contact, company, service, message, page, attribution }`.

If both channels are configured, both receive the lead. The form shows success
if at least one delivery worked.

**Spam protection:** a hidden honeypot field, a minimum fill time, a same-origin
check, a body size limit and a per-IP rate limit (5 per 10 minutes, kept in
memory per server instance). If spam gets through anyway, add Cloudflare
Turnstile to `LeadForm` and verify its token in `app/api/lead/route.ts`.

## 5. Analytics & ad tracking

Tracking has three gates, and nothing loads unless all three pass:

1. `NEXT_PUBLIC_ANALYTICS_ENABLED=true` (approval switch);
2. at least one ID set: `NEXT_PUBLIC_GA_MEASUREMENT_ID`,
   `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID` (+ `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`);
3. the visitor clicks "Погодитись" in the cookie banner. Visitors can change
   their choice later via "Налаштування cookie" in the footer.

Events sent:

| Event | GA4 | Google Ads | Meta Pixel |
| --- | --- | --- | --- |
| Page view (incl. client navigation) | `page_view` | — | `PageView` |
| Successful inquiry | `generate_lead` (`service`, `lead_id`) | `conversion` (`send_to`, `transaction_id` = lead id) | `Lead` (`eventID` = lead id) |
| Telegram / email / phone click | `contact_click` (`method`, `placement`) | — | `Contact` |
| "Обговорити проєкт" click | `cta_click` (`placement`) | — | — |

Duplicates are prevented in three ways: the submit button locks while sending,
each lead ID is tracked once per session, and the shared ID lets Google Ads and
Meta deduplicate (including a future Conversions API integration). Bot
submissions caught by the spam checks are not tracked.

**Setup:**

- GA4: mark `generate_lead` as a key event.
- Google Ads: create a "Submit lead form" conversion action and copy its
  conversion ID/label.
- Meta: in Events Manager, select the Pixel and check that `Lead` arrives (use
  the Test Events tab).

UTM parameters, `fbclid` and `gclid` are captured on landing (sessionStorage,
no cookies) and attached to every lead. That gives source attribution even
without analytics consent.

## 6. Meta Instant Forms (alternative acquisition path)

Use this when an ad collects the lead inside Facebook/Instagram instead of
sending people to the site.

1. Set the form's privacy policy URL to `https://<domain>/polityka-konfidentsiinosti`.
2. Optional, to get those leads into Telegram automatically:
   1. In a Meta app (developers.facebook.com), add the Webhooks product → Page →
      subscribe to `leadgen`.
   2. Callback URL: `https://<domain>/api/meta/leadgen`. Set the verify token to
      the same value as `META_WEBHOOK_VERIFY_TOKEN`.
   3. Set `META_APP_SECRET` (signatures are verified) and, so the answers are
      included, `META_PAGE_ACCESS_TOKEN` (with `leads_retrieval`).
   4. Subscribe the Page to the app and test with Meta's Lead Ads Testing Tool.

   Without a page token, Telegram still gets a notification with the lead ID.
   Check that `META_GRAPH_VERSION` is a currently supported Graph API version.
3. Alternatively, connect Instant Forms to a CRM directly in Meta (no code needed).

## 7. Adding case studies

Add objects to `content/cases.ts`, and put images or video in `public/cases/<slug>/`.
Cards, the `/keisy` page, service pages, `/keisy/<slug>` and the sitemap update
automatically. The page template is `components/cases/CaseStudyView.tsx`.

## 8. Project map

```
app/                      routes (clean Ukrainian URLs)
  page.tsx                homepage
  avtomatyzatsiia/        service landing pages (+ per-page OG images)
  ai-asystenty/
  internet-mahazyny/
  rozrobka/
  keisy/, keisy/[slug]/   case overview + case template
  kontakty/               contact page
  polityka-konfidentsiinosti/
  api/lead/               inquiry endpoint
  api/meta/leadgen/       Meta Lead Ads webhook
content/                  all copy & data (services, FAQ, cases)
components/               UI (layout, home, service, cases, graphics, forms, analytics)
lib/                      config, SEO, analytics, attribution, validation, server delivery
brand/                    logo concepts + brand guide
public/brand, public/logos  logo files; third-party integration logos
```
