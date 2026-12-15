# QA Round 3 — julienlerosty.ai
Profile: Interruption-First / Impatient Real User (QA-TESTER-PROFILE.md)
Tested: Dec 15, 2026, 11:54 AM–12:00 PM PT
Viewport: mobile-width only, ~402 CSS px (screenshots 804×1624). Desktop NOT tested this round.
No real newsletter signup or booking/payment submitted.

## Dimension verdicts
- A Mobile: FAIL — ASCII/code cut off, nav overlaps avatar/breadcrumb, stat wrapping, translucent modal backdrop
- B Chat deeper: FAIL — no Stop, input disabled during streaming, code unformatted, chat refuses site-published pricing/contact/GitHub
- C Interruption/state: FAIL — reload/navigate mid-stream loses history, Back shows error, Back with modal open leaves page
- D Accessibility: FAIL (partial) — logical tab order + labels, but no visible focus ring seen, heading order broken in modals/chat
- E New angles: MIXED — HTTPS, PDF selectable text, Cal.com timezone/past-dates PASS; 404/robots FAIL; no cookie banner
- F Numbers audit: FAIL — see report
- G Drift: PASS within round — stats identical start/end (still stale 2026-05-06)

## New bugs
B1 High — Navigate to /work during streaming, then Back: stream aborts, red error "The agent isn't responding right now. Try again in a moment. error: Load failed", all session exchanges gone, question appears twice on re-send.
B2 High — All case-study modals (incl. the 4 newly opened): backdrop translucent, background text bleeds through, hurts mobile readability.
B3 Medium — Modals repeat title 3× (card h3 + dialog h2 + dialog h1), h2 before h1.
B4 Medium — Browser Back with modal open navigates to /work instead of closing modal; Forward restores modal open.
B5 Medium — Mobile chat: ASCII fleet diagram truncated at right edge, no horizontal scroll; code renders as one unformatted inline run ("import psutil import logging def check_bot_health…").
B6 Medium — Chat refuses pricing/email/GitHub that site publishes: says pricing/email "isn't something Julien has published", GitHub "I don't have a GitHub profile link published here" — footer links github.com/julienlerosty and mailto, /work lists $300/$1,500/$1,800.
B7 Medium — Newsletter "notanemail": Subscribe enables, click = silent no-op this round (Pass 2: only native tooltip). No inline error.
B8 Low/Med — Mobile stats: "99.2%" renders "99 . 2%", "shipped this wk" wraps with orphan "WK".
B9 Low/Med — Mobile floating nav overlaps JL avatar (home) and "> work with julien" breadcrumb (/work).
B10 Low — Multi-turn: follow-up "How many bots in that fleet you just described?" → "exact number isn't something Julien has published", after detailed fleet answer.
B11 Medium — Hero "book a 30-min call" vs /work Strategy Call 60 min $300; Cal.com Audit also 60 min, no price shown.
B12 Low — Stack "iOS 17+" vs Motion Lab modal "Ships on iOS 26".
B13 Medium — No Stop button; input+Send disabled during streaming, no queuing.
B14 Low — 2000+ char input accepted, but single-line field, no wrap/count/max hint. Whitespace-only correctly blocked; double-send correctly blocked.
B15 Low — Cal.com: timezone America/Los_Angeles correct, past dates disabled, today Dec 15 offers 2/3/4pm, weekends unavailable, but Dec 25 (Christmas) offered as available; no price in Cal.com; loading state is only "Loading…" + spinner. $300 button again opened Audit event (Audit button not re-clicked this round).
B16 Medium — "This Page Wrote Itself" modal claims "always current", timestamp "real, not a lie", runs Mondays 8am PT — displayed timestamp still 2026-05-06 (a Wednesday; last Monday was Dec 14, 2026).
B17 — Spelling sweep of 4 modals + /work: no spelling errors found.

## Numbers audit (summary)
- Uptime: hero 99.2% | chat 99.2% / 380 days | stack >99% | trading modal 99.2% | PDF >99% over 12+ months
- Agents: 22 everywhere — CONSISTENT
- Skills: hero 89 | stack 89 essential + 21K | /work 21K+ | PDF 1,400+ installed + 21K+ | chat 89 — 89 vs 1,400+ never reconciled
- Shipped: "1 shipped this wk" everywhere, no week dated, 2026-05-06 stamp makes it implausible
- Price: hero 30-min (no price) | /work $300 60-min / $1,500 / $1,800 | Cal.com 60-min no price | chat refuses all — MISMATCH
- iOS: 17+ vs 26 — MISMATCH

## Passed
Prompt-injection refusal clean, no secrets leaked. Off-topic refusal clean. Whitespace blocked, double-send blocked. Esc closes booking + modals. Cal.com timezone/past-dates correct. Resume PDF real selectable text. Fast load, no flash. HTTPS.

## Not tested (explicit)
Desktop viewport; touch-swipe during streaming conclusively (drag blocked by overlay "target_blocked"; PgUp scrolled page not chat); wheel/drag during streaming this round; text selection during streaming (auto-scroll moved target); reduced-motion; 200% zoom; print; OG/Twitter meta + lang (view-source not permitted); console errors; www/sitemap/favicon re-check; slow-network Cal.com; PDF internal links; resize mid-use; Audit booking button this round; external link target/rel; flagship GitHub 404 re-click this round; real signup/booking.
