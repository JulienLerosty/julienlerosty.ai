# julienlerosty.ai — QA Evidence Report

Tested: Tue Dec 15, 2026
- Pass 1: 11:36–11:42 AM PT, desktop 1920×959
- Pass 2 (evidence + scroll): 11:45–11:50 AM PT, desktop 1920×959
Site: https://julienlerosty.ai/ and https://julienlerosty.ai/work

Definition of done for this report: every bug from Pass 1 re-checked in Pass 2, with URL, exact visible text / href, and screenshot reference from the test session. Bugs not re-confirmed are marked as such.

---

## NEW — S1. Chat scroll is blocked while streaming (wheel) — CONFIRMED, High

Repro:
1. On https://julienlerosty.ai/ ask a long question (~500 chars, 22-agent workforce / skills / trading bots).
2. While the reply streams, mouse-wheel scroll UP inside the chat panel to re-read earlier text.

Evidence:
- Q1 attempt 1 (screenshot i5): streaming in progress (ASCII diagram visible, "…" loading line, textbox disabled). After 1-page wheel-up, next view showed LATER content (Domain agents, §2), scrollbar thumb still near bottom (y ~390–530 of track 130–555). Scroll-up did not hold.
- Q1 attempt 2 (i6): same gesture, view advanced to §3–4 + raw-pipe table, thumb still near bottom (y ~445–530), "…" still visible.
- Q2 attempt A (i10): streaming ("Coordinator — What It Actually Does", "…" visible, input disabled). Wheel-up 1 page → view ADVANCED to "The Neural Routing Layer / The neural la", thumb near bottom (y ~460–530). Scroll overridden, pinned to newest tokens.
- Q2 attempt B (i11): scroll-up only stuck after streaming had effectively stopped (input re-enabled, no new tokens).
- Scrollbar-thumb drag behaves differently: a thumb interaction held position during streaming in the Q3 pixel test (thumb stayed at y≈351 for ~17s while tokens kept arriving). Dragging the thumb to top after streaming ended (i7) also worked.
- Duration: block lasts the whole stream — Q1 ~30–60s, Q2 ~1–2 min, Q3 still unfinished at 3+ min.
- After streaming ends, scrolling works normally.

Conclusion: wheel scroll-up is overridden by auto-scroll on every token. Fix suggestion: sticky-follow — only auto-scroll if user is already near bottom.

Related new finding: Q3 reply stalled / ended mid-sentence: "memory-manager — Owns the memory system lifecycle:" — still there at 11:49, input re-enabled.

---

## Critical

### C1. Trading-bot-fleet GitHub repo 404 — RE-CONFIRMED
- Evidence (i32): https://github.com/julienlerosty/trading-bot-fleet
- Tab title: "Page not found · GitHub · GitHub"
- Page text: "404 / This is not the web page you are looking for."
- Pass 1: Trading Fleet modal "View code →" linked here. Pass 2: that modal link was gone (see Content Drift) — repo 404 stands regardless.

### C2. Bare default 404 page — RE-CONFIRMED
- Evidence (i33): https://julienlerosty.ai/this-page-does-not-exist-12345
- Title: "404: This page could not be found."
- DOM: 2 elements only — h1 "404", h2 "This page could not be found." No nav, branding, or home link.

## High

### H1. Both /work booking buttons open same Cal.com event — RE-CONFIRMED
- Evidence (i29, i30): "Book a call" ($300 Strategy Call) and "Book the audit" ($1,500 Audit) both open dialog titled "Book a call" containing iframe h1 "AI Engineering Audit", "60 min", "Cal Video", Dec 2026, Tue Dec 15, times 2:00pm / 3:00pm / 4:00pm.
- Extra: each open adds another Cal.com embed copy to DOM (3 copies after 2 opens).

### H2. Homepage "book a 30-min call →" → /work — RE-CONFIRMED
- Evidence (i17/i18, element e49): text "book a 30-min call →", href = /work. No booking flow.

### H3. "Join Waitlist" only scrolls to newsletter — RE-CONFIRMED
- Evidence (i31): after click on /work, URL unchanged https://julienlerosty.ai/work, view at newsletter "AI for hardware engineers — weekly", placeholder "you@example.com". No waitlist form/dialog/confirmation in DOM.

### H4. "Live (auto-updated weekly)" stale — RE-CONFIRMED
- Evidence (i24, clearest): "> live (auto-updated weekly)" / "22 AGENTS / 89 SKILLS / 99.2% BOT UPTIME / 1 SHIPPED THIS WK" / "last updated 2026-05-06"
- Test date 2026-12-15 = 223 days stale. Footer: "last updated by an autonomous agent".

## Medium

### M1. Chat raw markdown tables + slow/stalling stream — RE-CONFIRMED, with correction
- Raw pipes in DOM (v12/v14/v15/v16/v19/v22): "| Tier | Count | Load timing | |------|-------|------------| | Core | 89 | Always loaded at startup | …"
- Stalls: Q2 stalled mid-sentence at "The neural la" for >60s (11:46 → completed ~11:47). Q3 ended mid-sentence (see S1).
- CORRECTION to Pass 1: "no loading indicator" was NOT reproduced — a "…" indicator was visible in every loading phase in Pass 2, textbox disabled.

### M2. Floating nav / anchor offset clips #chat — RE-CONFIRMED
- Evidence (i16): AGENT → https://julienlerosty.ai/#chat, chat box top flush/clipped at viewport top, prompt line at y≈30, ASCII box cut off. Pass 1 manifestation: pill itself covered chat top.
- Evidence (i38): mid-scroll, pill overlaps stats card top edge.

### M3. Inconsistent numbers — RE-CONFIRMED
- Hero: "99.2% BOT UPTIME" (i16/i24/i37)
- Stack 03: ">99% uptime"; Trading Fleet modal Outcomes Pass 2: "Fleet uptime: >99% over the past year" (Pass 1 read "99.9%")
- Skills in SAME 22-Agent modal: Architecture "(89 always-loaded + 21K available on demand)" vs Outcomes "1,400+ installed skills + 21K+ available on demand" (i23)

### M4. /work "why work with me" links all → /#work — RE-CONFIRMED
- Evidence (i26–i28, e88/e89/e90): all three texts — "a multi-bot options trading fleet", "a 22-agent self-routing workforce", "a skill library that progressively discloses 21K+ skills" — href = /#work

### M5. Modal duplication / repetition / no code links — RE-CONFIRMED
- Evidence (i20): Trading Fleet modal h2 (e116) and h1 (e117) both "Multi-Bot Options Trading Fleet", stacked. Same pattern 22-Agent modal (e144/e145).
- Hook = Problem premise repeated. Outcomes include joke "Lines of YAML, never of regret." (i21)
- Pass 2: no code/repo link in Trading Fleet or 22-Agent modals (dialogs end at Lessons).

## Low

### L1. Same page title — RE-CONFIRMED
- / and /work both titled "Julien Lerosty // AI Engineer".

### L2. www / sitemap / favicon / robots — RE-CONFIRMED
- www.julienlerosty.ai loads, no redirect to apex (i37)
- /sitemap.xml bare 404 (i35), /favicon.ico bare 404 (i36), /robots.txt bare 404 (i34) — robots was new in Pass 2.

### L3. Chat history lost on reload — RE-CONFIRMED
- Before reload: prior chat turn in DOM. After reload (11:45): empty chat, only "julien.lerosty is online." + 4 starter chips.

### L4. Avatar inconsistency — RE-CONFIRMED with caveat
- Homepage/nav/hero: green "JL" monogram, alt "Julien Lerosty" (i37, i24). Cal.com photo was captured loaded in Pass 1 only; Pass 2 Cal.com pane was still spinning (i29/i30).

### L5. Newsletter error = native tooltip only — RE-CONFIRMED
- Evidence (i19): input "not-an-email" → native tooltip "Please include an '@' in the email address. 'not-an-email' is missing an '@'." overlapping privacy line "I'll only use your email…". No inline styled error.

---

## Content drift between passes
Site self-edits. Between 11:42 and 11:45: Trading Fleet Outcomes "99.9% uptime" → ">99% over the past year", and its modal lost "View code →" / "Book a call →" footer links. Evidence is dated per pass; underlying defects hold in both.

## Not tested
Mobile/responsive, reduced-motion, screen reader, real newsletter signup, real booking/payment.
