import Image from "next/image";
import { ChatHero } from "@/components/ChatHero";
import { CaseStudyGrid } from "@/components/CaseStudyGrid";
import { SkillsConstellation } from "@/components/SkillsConstellation";
import { LiveStatsStrip } from "@/components/LiveStatsStrip";
import { EmailCapture } from "@/components/EmailCapture";
import { Footer } from "@/components/Footer";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="min-h-screen p-4 md:p-8">
        <header className="max-w-3xl mx-auto mb-20 md:mb-28 mt-14 md:mt-16">
          <Image
            src="/avatar.png"
            alt="Julien Lerosty"
            width={72}
            height={72}
            className="rounded-full ring-1 ring-glass-border mb-4"
            priority
          />
          <div className="text-xs text-fg-muted mb-2 terminal-prompt">julien.lerosty // ai engineer</div>
          <h1 className="text-[clamp(2.75rem,6vw,5.25rem)] font-bold tracking-[-0.035em] leading-[1.02]">
            Wireless engineer building <span className="text-accent-green">production AI agents</span>.
          </h1>
          <p className="text-fg-muted mt-5 max-w-xl md:text-lg">
            The portfolio is the proof. Ask the agent below — it knows my work.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#work"
              className="bg-accent-green text-bg-base text-sm font-bold px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity min-h-[44px] inline-flex items-center"
            >
              View case studies →
            </a>
            <a
              href="/resume/julien-lerosty-ai-engineer.pdf"
              className="border border-glass-border text-sm px-4 py-2.5 rounded-lg hover:border-accent-green hover:text-accent-green transition-colors min-h-[44px] inline-flex items-center"
            >
              Download résumé
            </a>
          </div>
        </header>

        <div id="chat" className="scroll-mt-24 md:scroll-mt-28">
          <ChatHero />
        </div>
        <LiveStatsStrip />
        <CaseStudyGrid />
        <SkillsConstellation />
        <EmailCapture />
        <Footer />
      </main>
    </>
  );
}
