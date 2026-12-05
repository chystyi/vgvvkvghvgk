# Launch checklist

**Content**
- [ ] Case studies added to `content/cases.ts`, with client permissions confirmed
- [ ] Founder block filled (`lib/site.ts → founder`)
- [ ] Every item in `FOUNDER_REVIEW.md` resolved
- [ ] Final proofreading of the Ukrainian copy on all pages
- [ ] Logo concept approved

**Legal**
- [ ] `legalEntity` set; privacy policy reviewed (retention, processors)

**Infrastructure**
- [ ] Domain purchased and connected; HTTPS active; www/apex redirect works
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain
- [ ] Lead delivery configured; a test lead from production arrives in Telegram
- [ ] Error path checked: the form shows the Telegram fallback when delivery fails

**Tracking (after approval)**
- [ ] GA4 / Meta Pixel / Google Ads IDs set and `NEXT_PUBLIC_ANALYTICS_ENABLED=true`
- [ ] Consent banner appears; nothing loads before "Погодитись"
- [ ] `Lead` visible in Meta Test Events; `generate_lead` visible in GA4 DebugView; Ads conversion "Recording"
- [ ] Meta domain verified

**Go live**
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING=true` on production only, then redeploy
- [ ] `robots.txt` and `sitemap.xml` correct; Google Search Console property added, sitemap submitted
- [ ] OG previews checked (Telegram, Facebook Sharing Debugger)
- [ ] Smoke test on a real phone: menu, form, Telegram link, all four service pages
- [ ] Ad campaigns use the service pages as landing pages with UTM tags (`?utm_source=facebook&utm_medium=paid&utm_campaign=…`)
