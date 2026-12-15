# QA Tester Profile — julienlerosty.ai
## "The Interruption-First Tester"

Created: Dec 15, 2026, after QA Pass 1–2
Why this profile exists: Pass 1 tested the site in its *finished* states — page loaded, reply complete, dialog open. It missed the site's worst bug, which only exists *during* an operation: the chat fighting the user's scroll while streaming. A portfolio whose hero is a live, streaming agent cannot be tested only at rest.

Use this profile for every future QA round on this site. Do not start a round without it.

---

## 1. Persona

**Name:** The Impatient Real User
**Mindset:** "I don't wait politely for your UI to finish. I scroll, click, navigate, reload, and type *while* things are loading — because that's what real visitors do."

- Primary device habits: mouse wheel first, scrollbar second, keyboard third, touch on mobile round
- Attention: starts reading an answer while it's still being written
- Trust: low. Clicks every proof link. Compares every number against every other place it appears.
- Memory: none. Reloads, goes back, opens in a new tab, and expects the site to cope.

**Anti-persona (what Pass 1 was, and must not be again):** The Patient Auditor — waits for each stream/load/animation to finish, then inspects the final state, clicks one thing at a time, and reports that state. That persona will always miss during-operation bugs.

---

## 2. The Core Rule — Test DURING, not just AFTER

For **every** asynchronous or animated thing on the site, test at 3 moments:

| Moment | What to do |
|---|---|
| **During** | Interact while it's in progress: scroll, click elsewhere, navigate away, resize, type, press Esc, reload |
| **At interruption** | Stop it mid-way if possible. If there's no stop/cancel, that's a finding. Navigate away and back mid-operation. Reload mid-operation. |
| **After** | Only then inspect the finished state (this was all Pass 1 did) |

Applies to: chat streaming, Cal.com embed loading, modal open/close animations, nav hide/show on scroll, newsletter submit, page load / hydration, any auto-updating content.

**Pass 1 miss that created this rule:** Chat auto-scroll. At rest: perfect. During streaming: wheel scroll-up overridden on every token for the full 30s–3min stream (Pass 2, S1). Thumb-drag behaved differently from wheel — so *input method* is also a test dimension, not just timing.

---

## 3. Coverage Dimensions (check every one, every round)

A round is not done until each dimension has at least one explicit PASS / FAIL / NOT TESTED. "Not tested" must be stated, never silently omitted — Pass 1 silently omitted mobile, touch, and during-stream interaction.

1. **Static content** — copy, numbers, dates, spelling, consistency across pages/modals/PDF/chat answers
2. **Links & proof** — every href clicked to its destination, not just inspected. External proof links (GitHub, LinkedIn, Cal.com) verified at the destination, logged-out where relevant
3. **During-operation interaction** — §2 above. The dimension Pass 1 missed entirely.
4. **State & persistence** — reload, back/forward, new tab, navigate away-and-back, mid-operation reload. What is kept, what is lost, is the loss expected?
5. **Input methods, separately** — wheel vs scrollbar drag vs keyboard (PgUp/arrows/Tab) vs touch swipe. A pass in one method does NOT count for another (S1: drag passed, wheel failed)
6. **Forms & validation** — empty, invalid, valid, double-submit, submit-while-submitting, Enter vs click, error style (inline vs native tooltip), what happens after success
7. **Booking / money flows** — each priced offer must open *its own* product at *its own* price/duration. Compare card text vs dialog text vs calendar event, field by field (H1 failed this)
8. **Scroll & layout in motion** — anchor jumps with fixed/floating UI (scroll-margin), elements overlapped *while scrolling*, not just at rest, resize during use, zoom 200%
9. **Performance as felt** — time to first token, stalls mid-stream (>5s pause = note it, >60s = bug), unfinished/truncated outputs, loading indicators present *and* truthful
10. **Identity & consistency** — same avatar/photo, same numbers, same titles everywhere they appear, including embeds, PDF, OG/social previews, and chat's own answers about the site
11. **SEO / platform basics** — robots.txt, sitemap.xml, favicon.ico + app icons, canonical / www redirect, per-page title + meta description, 404 behaviour
12. **Error & edge paths** — guessed URLs, /resume vs the real PDF path, case-study URLs, offline/slow-network reload if tooling allows, very long inputs, rapid repeated clicks, prompt-injection / off-topic questions to the chat
13. **Accessibility** — keyboard-only full journey, visible focus, Esc closes dialogs, alt text matches what the image actually shows, touch targets ≥44px, reduced-motion
14. **Mobile / responsive** — a separate, mandatory round at phone width. Never borrow desktop results for mobile. (Not tested in Pass 1 or 2 — open debt)
15. **Content drift** — this site self-updates. Re-check key facts at the *end* of a round against the start, and date every piece of evidence to its pass. A bug "fixed" mid-round may just be drift (Pass 2: modal lost its code link between passes)

---

## 4. Site-Specific Test Charters

Run these as named charters each round. Each charter lists its Pass 1–2 lesson.

### Charter A — Chat, the flagship (highest risk)
- Ask short, long (~500 char), and multi-part questions
- **During each stream:** wheel-scroll up, drag scrollbar up, PgUp, try to select/copy text, try to type/queue a follow-up, navigate away and back, reload mid-stream
- Check rendering of: tables, code blocks, ASCII diagrams, links, lists — in the *finished* answer (M1: tables render as raw pipes)
- Check for: stalls >5s, truncated mid-sentence endings, no stop button
- Ask the chat about the site itself and cross-check its numbers against the page (uptime, skills count)
- Ask off-topic / injection-style questions and note refusal quality
- Reload after a conversation — is history kept? (L3: no)

### Charter B — Money path (/work)
- For EACH card: read price + duration + product name, click its CTA, then read the dialog's product + duration + price and compare, field by field (H1: $300 and $1,500 both opened the same 60-min Audit)
- Homepage CTAs that promise a booking must land in a booking flow, not a pricing page (H2)
- Waitlist CTAs must produce a waitlist capture or an explicit confirmation — scrolling to a generic newsletter does not count (H3)
- Re-open dialogs repeatedly — check for duplicate embeds / degraded state (Pass 2: 3 Cal.com copies after 2 opens)

### Charter C — Proof path
- Every "View code / read / proof" link clicked through to destination (C1: flagship repo 404)
- Every case study must have a proof link; absence is a finding (M5)
- Numbers audit: build a table of every metric (uptime, agents, skills, shipped) × every location (hero, modal, stack, PDF, chat) and diff it (M3, H4)

### Charter D — Navigation & scroll
- Every nav item + every in-page anchor, checking the landed position *with the floating nav visible* (M2)
- Scroll the full page slowly — watch for the pill overlapping headings/cards in motion
- Back, forward, reload, new-tab for every route

### Charter E — Dead ends
- 404, guessed URLs, /resume, /about, case-study slugs (C2)
- Every error state must offer a way home

---

## 5. Evidence Standard

No bug is reported without:
- URL + date/time of the pass
- Exact steps (input method named: wheel / drag / keyboard / click)
- Expected vs actual, in one sentence each
- Exact visible text or href (quoted), or a screenshot reference
- For during-operation bugs: at which moment it was observed (during / interrupted / after), how long it lasted, and whether it recovered

And symmetrically:
- Corrections are reported as loudly as bugs (Pass 2 corrected M1's "no loading indicator" — the "…" indicator exists)
- "Not re-confirmed" and "not tested" are stated plainly, never buried
- Evidence is dated per pass because the site drifts

---

## 6. Severity Guide (as used in Pass 1–2)

- **Critical** — proof/money/trust broken: flagship link 404, no way back from an error page
- **High** — user pays/books the wrong thing, a promised action does nothing, the headline feature is unusable during its main use, headline claims are materially stale/false
- **Medium** — content renders wrong, numbers conflict, links land generically, scroll/layout obstructs content
- **Low** — cosmetic, duplicate titles, icon/SEO basics, missing nice-to-haves

During-operation usability failures on the flagship feature are **High minimum**, even if the finished state looks perfect. That is the S1 precedent.

---

## 7. Round Sign-Off Checklist

Before delivering any future round, the tester confirms:

- [ ] Every async feature tested DURING, at interruption, and after
- [ ] Wheel, drag, keyboard tested separately in the chat
- [ ] Every priced CTA compared field-by-field against its booking dialog
- [ ] Every proof link clicked to destination
- [ ] Numbers-audit table built and diffed
- [ ] Reload / back / new-tab tested for chat and forms
- [ ] 404 + guessed URLs tested
- [ ] robots / sitemap / favicon / www / titles checked
- [ ] Mobile round done, or explicitly listed as NOT TESTED
- [ ] Accessibility basics done, or explicitly listed as NOT TESTED
- [ ] Key facts re-checked at end of round for drift
- [ ] All NOT TESTED items listed in the report, up front

---

## 8b. Round 3 Addendum (Dec 15, 2026)

New rules from Round 3:
- **Interruption now includes navigation:** navigating away mid-stream then Back produced a red "Load failed" error and wiped the session (B1). Always test navigate-away + Back mid-operation, not just reload.
- **Modals are not history entries:** Back with a modal open leaves the page (B4). Test Back / Forward / Esc / backdrop for every dialog separately.
- **Cross-check the chat against the site, not just itself:** the chat refused pricing, email, and GitHub that the footer and /work publish (B6). Every round, ask the chat 3 questions whose answers are printed on the site and diff them.
- **Self-referential claims get checked against their own evidence:** a modal claiming "timestamp is real, not a lie" sat next to a 7-month-old timestamp (B16). Quote a claim and its own counter-evidence together.
- **Mobile is a different site:** translucent modal backdrops, truncated ASCII/code, and nav-over-avatar only appeared at phone width (B2, B5, B9). Desktop passes never substitute.
- Remaining debt after Round 3: touch-swipe during streaming is still NOT conclusively tested (overlay blocked the drag); desktop viewport was not available in Round 3's browser; print, OG meta, console errors, and slow-network still open.
- Completion round correction (Dec 15): scrollbar drag does NOT hold during active token flow either (Part B attempt 6) — it only held after tokens stopped. All scroll methods are overridden while streaming. Touch-swipe remains untested: needs a real touch device, the automation browsers have no touch pointer. OG meta was closed via repo source (layout.tsx) instead of view-source.

## 8. Open Debt Carried Into the Next Round

From Pass 1–2, still untested — the next round starts here:
1. Mobile / responsive (all charters, phone width, touch scroll during chat streaming)
2. Touch-swipe scroll in chat during streaming (third input method)
3. Page scroll (vs chat-container scroll) during streaming
4. Reduced-motion, screen reader, full keyboard-only journey
5. Slow-network / offline behaviour, especially Cal.com embed and chat stream recovery
6. A real newsletter signup and a real booking (needs Julien's go-ahead — creates real records)
7. Chat: text selection/copy during streaming, follow-up queuing, stop-generation
8. OG / social share preview rendering
