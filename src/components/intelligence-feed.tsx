"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FilterBar } from "@/components/filter-bar";
import { KpiBar } from "@/components/kpi-bar";
import { TopicCard } from "@/components/topic-card";
import { TopicDrawer } from "@/components/topic-drawer";
import { useDesk } from "@/components/desk-provider";
import { getCorridor } from "@/data/corridors";
import { intelligenceTopics } from "@/data/intelligence";
import {
  defaultFilters,
  filterTopics,
  spotlightTopics,
  type TopicFilters,
} from "@/lib/filters";
import type { CorridorId, IntelligenceTopic } from "@/lib/types";
import { LAST_VERIFIED_SCAN_FULL } from "@/lib/types";
import { TrendBadge } from "@/components/badges";
import { SourceChips } from "@/components/source-chips";

function corridorFromParam(value: string | null): CorridorId | "All" {
  if (!value) return "All";
  return getCorridor(value)?.id ?? "All";
}

export function IntelligenceFeed() {
  const searchParams = useSearchParams();
  return <IntelligenceFeedInner key={searchParams.get("corridor") ?? "all"} />;
}

function IntelligenceFeedInner() {
  const searchParams = useSearchParams();
  const corridorParam = searchParams.get("corridor");
  const { followedTopicIds, followingOnly, setFollowingOnly, toggleFollowTopic } =
    useDesk();
  const [filters, setFilters] = useState<TopicFilters>(() => ({
    ...defaultFilters,
    corridor: corridorFromParam(corridorParam),
  }));
  const [selected, setSelected] = useState<IntelligenceTopic | null>(null);

  const activeFilters = useMemo(
    () => ({ ...filters, followingOnly }),
    [filters, followingOnly],
  );

  const visible = useMemo(
    () => filterTopics(intelligenceTopics, activeFilters, followedTopicIds),
    [activeFilters, followedTopicIds],
  );
  const spotlight = useMemo(() => spotlightTopics(intelligenceTopics), []);
  const activeCorridor =
    activeFilters.corridor === "All" ? null : getCorridor(activeFilters.corridor);

  const updateFilters = (next: TopicFilters) => {
    setFilters({ ...next, followingOnly: false });
    if (next.followingOnly !== followingOnly) {
      setFollowingOnly(next.followingOnly);
    }
  };

  return (
    <div className="space-y-6">
      <section className="desk-grid rounded-3xl border border-line bg-elevated/70 px-5 py-6 sm:px-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Hot Topics & Intelligence Feed
        </p>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          Hyderabad real estate signals, clustered for executive decisions.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-inksoft">
          Read-only desk covering investment, infrastructure, government, and
          market-trend developments across Telangana. Last verified scan{" "}
          {LAST_VERIFIED_SCAN_FULL}.
        </p>
      </section>

      <KpiBar />

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Breaking & High-Impact Spotlight
            </p>
            <h2 className="mt-1 font-serif text-2xl tracking-tight">
              Highest-priority signals
            </h2>
          </div>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {spotlight.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)] transition hover:border-linestrong"
            >
              <button
                type="button"
                onClick={() => setSelected(topic)}
                className="w-full text-left"
              >
                <TrendBadge level={topic.trendLevel} />
                <h3 className="mt-3 font-serif text-lg leading-snug tracking-tight">
                  {topic.headline}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-inksoft">
                  {topic.whyItMatters}
                </p>
              </button>
              <div className="mt-3">
                <SourceChips urls={topic.sourceLinks} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <FilterBar filters={activeFilters} onChange={updateFilters} />

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted">
            {visible.length} topic{visible.length === 1 ? "" : "s"}
            {activeCorridor ? ` · ${activeCorridor.name}` : ""}
            {activeFilters.followingOnly ? " · Following only" : ""}
          </p>
        </div>
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-elevated px-5 py-10 text-center text-sm text-muted">
            No topics match the current filters. Follow a topic or clear filters
            to restore the desk.
          </div>
        ) : (
          <div className="grid gap-3">
            {visible.map((topic) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                followed={followedTopicIds.includes(topic.id)}
                onOpen={() => setSelected(topic)}
                onToggleFollow={() => toggleFollowTopic(topic.id)}
              />
            ))}
          </div>
        )}
      </section>

      <TopicDrawer
        topic={selected}
        followed={selected ? followedTopicIds.includes(selected.id) : false}
        onClose={() => setSelected(null)}
        onToggleFollow={() => {
          if (selected) toggleFollowTopic(selected.id);
        }}
      />
    </div>
  );
}
