import Link from "next/link";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";

// QA C2: previously every bad URL rendered the bare Next.js default 404
// ("404 | This page could not be found.") with no branding, nav, or way home.
export default function NotFound() {
  return (
    <>
      <TopNav />
      <main className="min-h-screen p-4 md:p-8">
        <header className="max-w-3xl mx-auto mt-24 md:mt-32 text-center">
          <div className="text-xs text-fg-muted mb-2 terminal-prompt">404</div>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-0.03em] leading-[1.05]">
            This page could <span className="text-accent-green">not be found</span>.
          </h1>
          <p className="text-fg-muted mt-4 max-w-xl mx-auto">
            The link may be broken, or the page may have moved. The portfolio is still here —
            the agent on the homepage knows my work.
          </p>
          <div className="mt-8 flex gap-4 justify-center text-sm">
            <Link href="/" className="text-accent-green hover:underline">
              ← back home
            </Link>
            <Link href="/work" className="text-accent-green hover:underline">
              work with me →
            </Link>
          </div>
        </header>
        <Footer />
      </main>
    </>
  );
}
