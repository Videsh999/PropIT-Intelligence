"use client";

import { Search } from "lucide-react";
import { corridors } from "@/data/corridors";
import type { TopicFilters } from "@/lib/filters";
import {
  CATEGORIES,
  IMPACT_LEVELS,
  TREND_LEVELS,
  VERIFICATIONS,
  type CorridorId,
} from "@/lib/types";

interface FilterBarProps {
  filters: TopicFilters;
  onChange: (next: TopicFilters) => void;
}

function Pill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
        active
          ? "bg-ink text-bg"
          : "border border-line bg-elevated text-inksoft hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}

function Group({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  return (
    <section className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={filters.query}
            onChange={(event) =>
              onChange({ ...filters, query: event.target.value })
            }
            placeholder="Search headlines, locations, sources, or handles"
            className="h-11 w-full rounded-full border border-line bg-bg pl-10 pr-4 text-sm text-ink outline-none ring-accent/30 placeholder:text-muted focus:ring-2"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filters.corridor}
            onChange={(event) =>
              onChange({
                ...filters,
                corridor: event.target.value as CorridorId | "All",
              })
            }
            className="h-11 rounded-full border border-line bg-bg px-4 text-sm text-ink outline-none"
            aria-label="Filter by corridor"
          >
            <option value="All">All corridors</option>
            {corridors.map((corridor) => (
              <option key={corridor.id} value={corridor.id}>
                {corridor.shortName}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() =>
              onChange({ ...filters, followingOnly: !filters.followingOnly })
            }
            className={`h-11 rounded-full px-4 text-sm font-medium ${
              filters.followingOnly
                ? "bg-ink text-bg"
                : "border border-line bg-bg text-inksoft"
            }`}
          >
            Following Only
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Group label="Category">
          <Pill
            active={filters.category === "All"}
            label="All"
            onClick={() => onChange({ ...filters, category: "All" })}
          />
          {CATEGORIES.map((category) => (
            <Pill
              key={category}
              active={filters.category === category}
              label={category}
              onClick={() => onChange({ ...filters, category })}
            />
          ))}
        </Group>
        <Group label="Trend Level">
          <Pill
            active={filters.trendLevel === "All"}
            label="All"
            onClick={() => onChange({ ...filters, trendLevel: "All" })}
          />
          {TREND_LEVELS.map((level) => (
            <Pill
              key={level}
              active={filters.trendLevel === level}
              label={level}
              onClick={() => onChange({ ...filters, trendLevel: level })}
            />
          ))}
        </Group>
        <Group label="Verification">
          <Pill
            active={filters.verification === "All"}
            label="All"
            onClick={() => onChange({ ...filters, verification: "All" })}
          />
          {VERIFICATIONS.map((value) => (
            <Pill
              key={value}
              active={filters.verification === value}
              label={value}
              onClick={() => onChange({ ...filters, verification: value })}
            />
          ))}
        </Group>
        <Group label="Impact">
          <Pill
            active={filters.impact === "All"}
            label="All"
            onClick={() => onChange({ ...filters, impact: "All" })}
          />
          {IMPACT_LEVELS.map((level) => (
            <Pill
              key={level}
              active={filters.impact === level}
              label={level}
              onClick={() => onChange({ ...filters, impact: level })}
            />
          ))}
        </Group>
      </div>
    </section>
  );
}
