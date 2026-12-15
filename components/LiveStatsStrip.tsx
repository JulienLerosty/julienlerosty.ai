import { loadKnowledgeBase } from "@/lib/kb-loader";
import { Glass } from "@/components/ui/Glass";

export function LiveStatsStrip() {
  const { liveStats } = loadKnowledgeBase();
  const stats = liveStats.stats;
  const lastUpdated = String(liveStats.lastUpdated).slice(0, 10);

  const items: { label: string; value: string | number }[] = [
    { label: "agents", value: stats.agentsActive },
    { label: "skills", value: stats.skillsCount },
    { label: "bot uptime", value: `${stats.tradingBotUptimePct}%` },
    { label: "shipped this wk", value: stats.weeklyChangesShipped },
  ];

  return (
    <section className="max-w-5xl mx-auto mt-28 md:mt-40">
      <div className="text-xs text-fg-muted mb-4 terminal-prompt">live (auto-updated weekly)</div>
      {/* Design mock A: four separate glass cards with larger numerals; same values. */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {items.map((it) => (
          <Glass key={it.label} className="p-5 md:p-6">
            <div className="text-4xl md:text-5xl font-bold tracking-tight text-accent-green">{it.value}</div>
            <div className="text-xs text-fg-muted mt-2 uppercase tracking-wider">{it.label}</div>
          </Glass>
        ))}
      </div>
      <div className="text-xs text-fg-subtle mt-2 text-right">last updated {lastUpdated}</div>
    </section>
  );
}
