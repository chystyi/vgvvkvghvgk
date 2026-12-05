# RTP Ukraine — website

Ukrainian website for **RTP — Routine to Profit**, a studio for business automation and custom software
development. It is a market experiment that runs separately from the international RTP Agency site.

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Geist fonts.
- **Pages:** homepage · 4 service landing pages · case studies (overview + template) · contacts · privacy policy.
- **Leads:** validated form → Telegram and/or webhook; spam protection; UTM capture; Meta Instant Forms webhook.
- **Tracking:** GA4, Google Ads and Meta Pixel. Configured through env variables, off by default, consent-gated.

```bash
npm install
npm run dev
```

| Document | Contents |
| --- | --- |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Hosting, domain, lead delivery, analytics, Meta Instant Forms, adding cases |
| [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) | Short pre-launch checklist |
| [FOUNDER_REVIEW.md](FOUNDER_REVIEW.md) | Information that must come from the founder (not invented) |
| [brand/README.md](brand/README.md) | Logo system, colours, typography; `brand/concepts.html` compares the logo concepts |
| [.env.example](.env.example) | All configuration variables |

Copy lives in `content/` and site settings in `lib/site.ts`, so text changes
don't touch components.
