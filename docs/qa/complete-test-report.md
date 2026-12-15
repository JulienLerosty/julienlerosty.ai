# julienlerosty.ai — Complete Test (merged Rounds 1–3 + Completion Parts A/B)

Date: Dec 15, 2026. Desktop 1920×959, mobile ~402 CSS px (Round 3).
No real signup, booking, or payment was ever submitted.

## Verdict
Site works at rest, fails in motion. Flagship chat is unusable for re-reading while it streams (wheel + scrollbar overridden while tokens flow, holds only when tokens stop), streams stall mid-sentence, and navigation mid-stream destroys the session. Money path books the wrong product. Proof path 404s.

## Scroll bug — final, conclusive form (desktop)
- Wheel over chat during streaming: does NOT scroll the chat — it scrolls the whole page away (Part A), and in Pass 2 the chat view advanced to newer content on wheel-up.
- Scrollbar-thumb drag during ACTIVE token flow (Part B attempt 6): did NOT stay up — view advanced to newer content within seconds.
- Scrollbar drag when token flow STOPPED (attempts 5, 8): worked and stayed up.
- Text selection during streaming: impractical — auto-scroll moves target lines out of view (3 failed attempts, Part A). After streaming: works.
- Conclusion: auto-scroll to latest token overrides ALL user scroll methods while tokens flow. Earlier Pass 2 impression that "drag works during streaming" is corrected: drag only held once streaming had finished/stalled.
- Mobile touch-swipe: STILL NOT TESTED conclusively. Round 3 device attempt was blocked by an overlay; Part B ran at desktop width (1920px, mouse drags, which select text instead of scrolling). Needs a real touch device at 360–430px. This is a tool limit, not a result.

## New in completion round
- N1. Repo GitHub About link points to portfolio-cyan-alpha-63.vercel.app (Vercel preview), not julienlerosty.ai. No repo link on homepage or in case-study modals; GitHub profile's pinned repos are old Python tutorials.
- N2. Closed booking dialog's Cal.com content remains in the accessibility tree.
- N3. Both completion-round streams stalled mid-sentence 60+s with Send disabled ("Part 2 — 22 >", "If it weren't >") — user cannot send, stop, or recover except reload, which wipes history. Strengthens M1/B13.
- N4. Metadata, from repo app/layout.tsx (browser view-source blocked; source is authoritative for what the code declares):
  - lang="en" ✓; meta description present ✓ ("Wireless engineer building production AI agents. The portfolio is the proof — try the chat.")
  - OG title/description same as page; OG image = /avatar.png (the JL monogram, square, not a 1200×630 social card)
  - Twitter card = "summary" (small thumbnail, not summary_large_image); no twitter title/description (falls back to OG)
  - No canonical declared (metadataBase set only); single global title/description for all pages (explains L1)
  - icons.icon = /icon.png — explains why tab icon works while /favicon.ico 404s

## Passed in completion round
Desktop layout no overflow; PDF internal links clickable + correct (LinkedIn/site/mailto), text selectable, logical order; keyboard-only journey with visible focus; ~200% zoom reflow, no horizontal overflow; external footer links open new tabs; images all decoded, no visible broken assets.

## Still NOT TESTED (tool limits, stated plainly)
- True mobile touch-swipe during streaming — needs a real touch device
- Print preview (Ctrl+P no-op in test browser)
- Console error text (DevTools unavailable); indirect evidence clean
- Resize mid-use (no viewport control in cloud browser; Round 3 mobile covered narrow layout separately)
- Reduced-motion (no OS setting exposed)
- Slow-network throttling (no control); normal loads were fast
- rel=noopener on external links (target/rel not inspectable; new-tab behaviour observed)

## Full bug index (all rounds)
Critical: C1 flagship repo 404, C2 bare 404
High: S1 scroll-during-stream, B1 navigate-mid-stream wipes session + Load failed, H1 same Cal.com event for $300/$1,500, H2 book-call → /work, H3 Join Waitlist = scroll to newsletter, H4 stale live stats 2026-05-06, B2 translucent modal backdrops (mobile)
Medium: M1 raw tables + stalls/truncation, M2 anchor clipping, M3 numbers conflicts (99.2 vs >99; 89 vs 1,400+ skills), M4 generic /#work links, M5 modal duplication/repetition/no code links, B3 titles 3×, B4 Back leaves modal, B5 mobile ASCII/code truncation, B6 chat refuses site-published pricing/email/GitHub, B7 newsletter silent no-op, B11 30-min vs 60-min, B13 no Stop/queue, B16 self-update claim falsified by own timestamp, N2 booking dialog in a11y tree after close, N3 stalled stream locks Send
Low: L1 same titles, L2 www/sitemap/favicon/robots, L3 chat not persisted, L4 monogram vs photo, L5 native-only email error, B8 "99 . 2%", B9 nav overlaps avatar/breadcrumb (mobile), B10 multi-turn count refusal, B12 iOS 17+ vs 26, B14 single-line long input, B15 Christmas Day bookable / no price in Cal.com, N1 repo About → Vercel preview URL, N4 twitter summary card + OG monogram image
