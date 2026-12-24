"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CorridorCharts, type CorridorChartRow } from "@/components/corridor-charts";
import { corridors } from "@/data/corridors";
import { intelligenceTopics } from "@/data/intelligence";

function statsFor(corridorId: (typeof corridors)[number]["id"]) {
  const topics = intelligenceTopics.filter((topic) =>
    topic.corridorIds.includes(corridorId),
  );
  return {
    topics,
    signals: topics.length,
    breaking: topics.filter((topic) => topic.trendLevel === "Breaking").length,
    high: topics.filter((topic) => topic.trendLevel === "High").length,
    medium: topics.filter((topic) => topic.trendLevel === "Medium").length,
    highImpact: topics.filter((topic) => topic.impactLevel === "High").length,
    mediumImpact: topics.filter((topic) => topic.impactLevel === "Medium").length,
  };
}

export function CorridorsView() {
  const chartData: CorridorChartRow[] = corridors.map((corridor) => {
    const stats = statsFor(corridor.id);
    return {
      name: corridor.shortName,
      signals: stats.signals,
      breaking: stats.breaking,
      high: stats.high,
      medium: stats.medium,
      highImpact: stats.highImpact,
      mediumImpact: stats.mediumImpact,
    };
  });

  return (
    <div className="space-y-6">
      <section className="desk-grid rounded-3xl border border-line bg-elevated/70 px-5 py-6 sm:px-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Corridors & Market Pulse
        </p>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl tracking-tight sm:text-4xl">
          Six growth corridors, one Hyderabad market picture.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-inksoft">
          Signal density, trend levels, and real estate impact across the
          corridors that currently concentrate capital, infrastructure, and
          housing demand.
        </p>
      </section>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {corridors.map((corridor) => {
          const stats = statsFor(corridor.id);
          return (
            <Link
              key={corridor.id}
              href={`/?corridor=${corridor.id}`}
              className="rounded-2xl border border-line bg-elevated p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-linestrong"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {corridor.shortName}
              </p>
              <h2 className="mt-2 font-serif text-xl leading-snug tracking-tight">
                {corridor.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-inksoft">
                {corridor.description}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-mutedbg px-2 py-2">
                  <p className="font-serif text-lg">{stats.signals}</p>
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    Signals
                  </p>
                </div>
                <div className="rounded-xl bg-mutedbg px-2 py-2">
                  <p className="font-serif text-lg">{stats.breaking}</p>
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    Breaking
                  </p>
                </div>
                <div className="rounded-xl bg-mutedbg px-2 py-2">
                  <p className="font-serif text-lg">{stats.highImpact}</p>
                  <p className="text-[10px] uppercase tracking-wide text-muted">
                    High impact
                  </p>
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Filter Hot Topics
                <ArrowRight className="h-4 w-4" />
              </p>
            </Link>
          );
        })}
      </div>

      <CorridorCharts data={chartData} />
    </div>
  );
}
