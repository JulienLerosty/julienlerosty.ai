/*
 * /work — Julien's services page
 *
 * Cal.com handles:
 *   - Strategy Call:     julienlerosty/ai-engineering-audit   (temporarily routed to audit)
 *   - Engineering Audit: julienlerosty/ai-engineering-audit   (live)
 *
 * Payment gating is configured on the Cal.com side (Stripe integration in your Cal.com dashboard).
 * No Stripe integration is required in this codebase.
 *
 * After setting up Cal.com:
 *   1. Update the two slug constants below (CAL_SLUG_STRATEGY, CAL_SLUG_AUDIT)
 *   2. Publish the event types and enable Stripe payment in Cal.com settings
 */

"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { Glass } from "@/components/ui/Glass";
import { Button } from "@/components/ui/Button";
import { EmailCapture } from "@/components/EmailCapture";
import { Footer } from "@/components/Footer";
import { TopNav } from "@/components/TopNav";

const CAL_SLUG_STRATEGY = "julienlerosty/ai-engineering-audit";
const CAL_SLUG_AUDIT = "julienlerosty/ai-engineering-audit";

function useCalEmbed() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "portfolio-work" });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          dark: { "cal-brand": "#00ff88" },
          light: { "cal-brand": "#00ff88" },
        },
        hideEventTypeDetails: false,
      });
    })();
  }, []);
}

const packages = [
  {
    title: "1-hour Strategy Call",
    price: "$300",
    promise: "Tell me what you're building. I'll tell you what's wrong, what to skip, and what to ship first.",
    bullets: [
      "60 min Zoom",
      "Written follow-up doc within 48h",
      "Slack DM access for 2 weeks",
    ],
    ctaLabel: "Book Strategy Call",
    ctaType: "cal" as const,
    calSlug: CAL_SLUG_STRATEGY,
  },
  {
    title: "AI Engineering Audit",
    price: "$1,500",
    badge: "Featured",
    promise:
      "I'll audit your existing AI/agent system or your engineering team's AI workflow and write you a 1-week implementation roadmap.",
    bullets: [
      "Deep-dive (~4hr async + 1hr sync)",
      "Redacted architecture diagram of recommended changes",
      "90-min walkthrough of the roadmap",
    ],
    ctaLabel: "Book Audit",
    ctaType: "cal" as const,
    calSlug: CAL_SLUG_AUDIT,
  },
  {
    title: "AI for Hardware Engineers Cohort",
    price: "$1,800",
    badge: "Waitlist",
    promise:
      "4-week cohort. RF/wireless engineers learn to ship production agents. Real projects, weekly office hours, my full skills library shared.",
    bullets: [
      "4 weeks of structured projects, not slides",
      "Weekly office hours with live code review",
      "Full access to my skills library during the cohort",
    ],
    ctaLabel: "Join Waitlist",
    ctaType: "email" as const,
  },
] as const;

export default function WorkPage() {
  useCalEmbed();

  return (
    <>
      <TopNav />
      <main className="min-h-screen p-4 md:p-8">
      {/* Same top spacing as the homepage: the visible nav pill ends 62 px down at
          390 px, so the first line starts at 72 px (with mt-8 it started at 48). */}
      <header className="max-w-3xl mx-auto mb-20 md:mb-28 mt-14 md:mt-16">
        <div className="text-xs text-fg-muted mb-2 terminal-prompt">work with julien</div>
        <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-0.03em] leading-[1.05]">
          Hardware engineer{" "}
          <span className="text-accent-green">× AI agents.</span>
        </h1>
        <p className="text-fg-muted mt-4 max-w-xl">
          I help RF/wireless/hardware engineers ship production AI systems that touch real
          consequences — not demos.
        </p>
      </header>

      {/* Design mock C: a wider pricing section, larger cards and prices, and the
          Featured Audit card elevated (shadow + scale on wide screens), not only ringed. */}
      <section className="max-w-6xl mx-auto">
        <div className="text-xs text-fg-muted mb-2 terminal-prompt">services &amp; pricing</div>
        <p className="text-sm text-fg-muted mb-8">Transparent, fixed pricing — what&apos;s on the card is what you book.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:items-center">
          {packages.map((pkg) => (
            <Glass
              key={pkg.title}
              variant="strong"
              className={
                pkg.title === "AI Engineering Audit"
                  ? "p-7 md:p-8 flex flex-col gap-5 ring-1 ring-accent-green/60 relative z-10 shadow-[0_28px_72px_-24px_rgba(0,255,136,0.35)] md:scale-[1.04]"
                  : "p-7 md:p-8 flex flex-col gap-5"
              }
            >
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-base font-bold text-fg">{pkg.title}</span>
                  {"badge" in pkg && pkg.badge && (
                    <span
                      className={
                        pkg.badge === "Featured"
                          ? "text-xs text-bg-base bg-accent-green font-bold rounded px-1.5 py-0.5"
                          : "text-xs text-fg-muted border border-glass-border rounded px-1.5 py-0.5"
                      }
                    >
                      {pkg.badge}
                    </span>
                  )}
                </div>
                <div className="text-4xl md:text-5xl font-bold tracking-tight text-accent-green">{pkg.price}</div>
              </div>

              <p className="text-sm text-fg-muted leading-relaxed">{pkg.promise}</p>

              <ul className="space-y-1.5 flex-1">
                {pkg.bullets.map((b) => (
                  <li key={b} className="text-xs text-fg-muted flex gap-2">
                    <span className="text-accent-green shrink-0">–</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {pkg.ctaType === "cal" ? (
                <Button
                  data-cal-namespace="portfolio-work"
                  data-cal-link={pkg.calSlug}
                  data-cal-config='{"layout":"month_view"}'
                  className="w-full justify-center text-center"
                >
                  {pkg.ctaLabel}
                </Button>
              ) : (
                <EmailCaptureInline label={pkg.ctaLabel} />
              )}
            </Glass>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto mt-28 md:mt-40">
        <div className="text-xs text-fg-muted mb-3 terminal-prompt">why work with me</div>
        <Glass className="p-6">
          <p className="text-sm text-fg-muted leading-relaxed">
            I&apos;ve shipped production AI systems that run on real money, real radio, and real
            deadlines — not conference demos. The case studies on this site are the evidence:{" "}
            <a href="/#work" className="text-accent-green hover:underline">
              a multi-bot options trading fleet
            </a>
            ,{" "}
            <a href="/#work" className="text-accent-green hover:underline">
              a 22-agent self-routing workforce
            </a>
            , and{" "}
            <a href="/#work" className="text-accent-green hover:underline">
              a skill library that progressively discloses 21K+ skills
            </a>
            . If you&apos;re a hardware or RF engineer who needs to ship an AI system — not evaluate
            one — that&apos;s the background I bring.
          </p>
        </Glass>
      </section>

      <section className="max-w-3xl mx-auto mt-28 md:mt-40">
        <div className="text-xs text-fg-muted mb-3 terminal-prompt">frequently asked questions</div>
        {/* Design mock C: separated accordion rows; the questions and answers are unchanged. */}
        <div className="space-y-3">
          <details className="glass faq-row group">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 text-sm font-bold">What does the Strategy Call include?<span aria-hidden="true" className="text-accent-green text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span></summary>
            <p className="text-sm text-fg-muted leading-relaxed px-5 pb-5 -mt-1">60 minutes on Zoom. Tell me what you&apos;re building — I&apos;ll tell you what&apos;s wrong, what to skip, and what to ship first. You get a written follow-up doc within 48 hours and Slack DM access for 2 weeks.</p>
          </details>
          <details className="glass faq-row group">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 text-sm font-bold">How does the AI Engineering Audit work?<span aria-hidden="true" className="text-accent-green text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span></summary>
            <p className="text-sm text-fg-muted leading-relaxed px-5 pb-5 -mt-1">A deep-dive into your existing AI/agent system or your team&apos;s AI workflow (~4 hours async plus 1 hour sync), a redacted architecture diagram of the recommended changes, and a 90-minute walkthrough of the 1-week implementation roadmap I write for you.</p>
          </details>
          <details className="glass faq-row group">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 text-sm font-bold">What is the cohort, and what does the waitlist do?<span aria-hidden="true" className="text-accent-green text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span></summary>
            <p className="text-sm text-fg-muted leading-relaxed px-5 pb-5 -mt-1">AI for Hardware Engineers is a 4-week cohort: structured projects (not slides), weekly office hours with live code review, and full access to my skills library during the cohort. It&apos;s currently waitlist-only — joining the newsletter below is how seats are announced.</p>
          </details>
          <details className="glass faq-row group">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 text-sm font-bold">How do I pay?<span aria-hidden="true" className="text-accent-green text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span></summary>
            <p className="text-sm text-fg-muted leading-relaxed px-5 pb-5 -mt-1">Booking and payment are handled by Cal.com (Stripe) when you book — nothing is charged until you pick a time and confirm.</p>
          </details>
        </div>
      </section>

      <EmailCapture />
      <Footer />
    </main>
    </>
  );
}

/* Inline waitlist email capture for the cohort card */
function EmailCaptureInline({ label }: { label: string }) {
  return (
    <Button
      type="button"
      className="w-full justify-center text-center"
      onClick={() => {
        document.querySelector("[data-newsletter]")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {label}
    </Button>
  );
}
