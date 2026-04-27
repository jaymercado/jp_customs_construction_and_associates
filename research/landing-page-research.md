# JP Customs — Landing Page Research

Source crawled: https://www.facebook.com/JPCustombuilt
Date gathered: 2026-04-27

---

## Identity

| Field | Value |
|---|---|
| Page name (legacy) | **JP Customs Construction & Associates** |
| Recent rebrand (per most recent FB post banner) | **JP Customs Construction and Development Corporation** |
| Established | **2016** (visible on logo) |
| Location | **Lemery, Batangas, Philippines** |
| Facebook URL | https://www.facebook.com/JPCustombuilt |
| Followers / Likes | ~2,493–2,676 (varies between fetches) |
| Check-ins | 5 |

> Recommendation: the rebrand banner is the most recent piece of public communication, so the landing page should likely lead with **"JP Customs Construction and Development Corporation"** but keep `& Associates` in the page copy for SEO continuity (it's still the legal/Facebook name as of crawl date). Confirm with the owner before finalizing copy.

## Tagline / Description (verbatim from FB OG meta)

> "JP Customs offers general construction services and renovations including interior and exterior designs."

## Services (inferred from description)

- General construction
- Renovations
- Interior design
- Exterior design

> The page does NOT appear in the DPWH PCAB licensed contractors list, so they likely focus on **private residential / commercial** work rather than government civil-works projects.

## Brand assets (saved to `/public`)

| File | Notes |
|---|---|
| `public/logo.jpg` | Square 2048×2048, white BG. Bold sans-serif "JP" + italic script "Customs" + "EST. 2016" + spaced sans-serif "CONSTRUCTION & ASSOCIATES" in navy. **Primary logo for the landing page.** |
| `public/rebrand-banner.jpg` | 916×515. Same logo lockup but tagline reads "CONSTRUCTION AND DEVELOPMENT CORPORATION" — extracted from the most recent Facebook post (a video). Use to verify the new brand naming. |

## Brand tokens (extracted from logo)

- **Wordmark colors**: black (`#000000` ish) + navy (`#1a3a5c` approx — eyedrop the logo to lock the exact value)
- **Background**: white
- **Typography**:
  - "JP" — bold geometric sans-serif
  - "Customs" — italic handwritten/script
  - "CONSTRUCTION & ASSOCIATES" — wide-tracked uppercase sans-serif
- **Style cues**: clean, premium, two-tone, minimal

## Contact info — UNKNOWN, action required

Facebook blocks unauthenticated scraping of contact details. The following must be obtained from the owner directly (or from a logged-in browser session) before launch:

- [ ] Phone number(s)
- [ ] Email address
- [ ] Office street address in Lemery
- [ ] Business hours
- [ ] Messenger / WhatsApp / Viber link
- [ ] Other social handles (TikTok `@jp.customs1` surfaced in search but could not be verified — the bare-handle TikTok page returned no profile data)
- [ ] Owner / principal name(s)
- [ ] PCAB license number, if any (none was found in the public DPWH list)

## Visual portfolio — UNKNOWN, action required

Project photos are gated behind Facebook's login wall — bot UAs only return the OG metadata (one image: the most recent post thumbnail). For a strong landing page we need:

- [ ] Hero shot(s) — 1–3 high-resolution finished-project photos (exterior preferred)
- [ ] Project gallery — 8–15 photos covering: residential houses, commercial fit-outs, interior renovations, before/after pairs
- [ ] Process / on-site / team shots (humanizes the brand)
- [ ] Owner or team headshot for an "About" section
- [ ] Client testimonial quotes (5-star reviews on the FB page exist but content not crawlable)

Easiest path: ask the user to either (a) export their FB page media, or (b) drop a folder of project photos into `/public/projects/`.

## Tone / positioning suggestions for the landing page

- **Audience**: Batangas-area homeowners and commercial clients commissioning custom residential builds and renovations. Likely bilingual (English / Filipino) — copy should be English-first but consider a Filipino tagline.
- **Differentiators to highlight** (from what we know):
  - 10 years in business (est. 2016)
  - Full-service: design + build (interior + exterior + general construction + renovation)
  - Local to Lemery, Batangas (proximity = trust for nearby clients)
- **Section ideas**: Hero → Services → Featured Projects → Process → About / Est. 2016 story → Testimonials → Contact / Inquiry form → Service-area map.

## Sources

- [JP Customs Construction & Associates — Facebook](https://www.facebook.com/JPCustombuilt/)
- [DPWH Registered Contractors list (PCAB)](https://www.dpwh.gov.ph/DPWH/business/procurement/civil_works/contractors) — JP Customs not listed
- [TikTok @jp.customs1](https://www.tiktok.com/@jp.customs1) — surfaced in search; not verified to be the same business
