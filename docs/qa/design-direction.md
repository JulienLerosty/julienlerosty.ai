# Design direction — Mock A (homepage) + Mock C layout (/work)

Chosen by Julien, Dec 15, 2026 ("Go with your rec"), from three mocks
generated the same day (kept outside the repo; generator placeholder
names/photos in them are filler, not copy).

## Homepage — Mock A "Refined Glass"
Evolution, not a break: dark glass + neon-green identity, floating pill nav.
Implemented in this PR:
- Hero CTAs under the subline: "View case studies →" (#work) and "Download résumé" (the real PDF path)
- Chat panel: when the user scrolls up during a stream, an explicit "↓ scroll to latest" button appears (companion to the sticky-follow scroll fix) — the button in the mock, made functional
- Already matching the mock: stats as one glass panel with 4 large numbers, case-study cards with tag chips

Not implemented (needs structured data that doesn't exist yet):
- Outcome chips on case-study cards ("Latency ↓63%") — case studies have no structured outcome metric in the KB; add an `outcome` field per case study first

## /work — Mock C layout, real content only
Implemented in this PR:
- Distinct CTA labels per card: "Book Strategy Call" / "Book Audit" (makes the H1 same-event bug visually obvious until the Cal.com slug is fixed)
- Audit card featured: "Featured" badge + accent ring
- "Services & pricing — transparent, fixed pricing" intro above the grid
- FAQ accordion built only from the real package bullets (Strategy Call, Audit, Cohort/waitlist, payment via Cal.com/Stripe)

Deliberately NOT copied from the mock:
- The mock's testimonial and "trusted by" logo row were generator inventions. No testimonial or logo section ships until there is a real one to quote.
