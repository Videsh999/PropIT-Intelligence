import { intelligenceTopics } from "@/data/intelligence";
import { WATCHLIST_KPI } from "@/data/watchlist";
import { LAST_VERIFIED_SCAN } from "@/lib/types";

export function KpiBar() {
  const breaking = intelligenceTopics.filter(
    (topic) => topic.trendLevel === "Breaking",
  ).length;
  const highImpact = intelligenceTopics.filter(
    (topic) => topic.impactLevel === "High",
  ).length;

  const items = [
    { label: "Active Clustered Topics", value: String(intelligenceTopics.length) },
    { label: "Breaking Signals", value: String(breaking) },
    { label: "High-Impact Developments", value: String(highImpact) },
    {
      label: "Monitored Watchlist Accounts",
      value: `${WATCHLIST_KPI.followedByPropIT} followed · ${WATCHLIST_KPI.x} X · ${WATCHLIST_KPI.instagram} IG links · ${WATCHLIST_KPI.linkedin} LI links`,
    },
    { label: "Last Verified Scan", value: LAST_VERIFIED_SCAN },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {items.map((item) => (
        <article
          key={item.label}
          className="rounded-2xl border border-line bg-elevated px-4 py-3 shadow-[var(--shadow)]"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {item.label}
          </p>
          <p className="mt-2 font-serif text-xl leading-tight tracking-tight text-ink">
            {item.value}
          </p>
        </article>
      ))}
    </section>
  );
}
