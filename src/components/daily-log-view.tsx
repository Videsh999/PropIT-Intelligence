"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, ShieldCheck } from "lucide-react";
import { ExportBar } from "@/components/export-bar";
import { dailySummaries } from "@/data/dailySummaries";
import { FOLLOWING_SYNCED_AT_FULL, LAST_VERIFIED_SCAN_FULL } from "@/lib/types";

export function DailyLogView() {
  const [selectedIso, setSelectedIso] = useState(dailySummaries[0]?.dateIso ?? "");
  const selected = useMemo(
    () =>
      dailySummaries.find((entry) => entry.dateIso === selectedIso) ??
      dailySummaries[0] ??
      null,
    [selectedIso],
  );

  if (!selected) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-elevated px-5 py-10 text-center text-sm text-muted">
        No daily summaries have been recorded yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="desk-grid rounded-3xl border border-line bg-elevated/70 px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            Daily Log
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-inksoft">
            <ShieldCheck className="h-3.5 w-3.5" />
            Day-to-day intelligence operations
          </span>
        </div>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl tracking-tight sm:text-4xl">
          What moved in Hyderabad, and what the desk verified.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-inksoft">
          Each daily run appends one summary object. Intelligence scan{" "}
          {LAST_VERIFIED_SCAN_FULL}. Following list synced {FOLLOWING_SYNCED_AT_FULL}.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        {dailySummaries.map((entry) => (
          <button
            key={entry.dateIso}
            type="button"
            onClick={() => setSelectedIso(entry.dateIso)}
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm ${
              entry.dateIso === selected.dateIso
                ? "bg-ink text-bg"
                : "border border-line bg-elevated text-inksoft"
            }`}
          >
            <CalendarDays className="h-4 w-4" />
            {entry.date}
          </button>
        ))}
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { label: "Clustered topics", value: String(selected.topicsCount) },
          { label: "Breaking signals", value: String(selected.breakingCount) },
          { label: "High-impact items", value: String(selected.highImpactCount) },
          {
            label: "@propitIndia follows",
            value: String(selected.accountsFollowedCount),
          },
          {
            label: "Tracked X accounts",
            value: String(selected.trackedAccountsCount),
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-line bg-elevated px-4 py-3 shadow-[var(--shadow)]"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              {item.label}
            </p>
            <p className="mt-2 font-serif text-xl tracking-tight">{item.value}</p>
          </article>
        ))}
      </section>

      <article className="rounded-2xl border border-line bg-elevated p-5 shadow-[var(--shadow)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          Executive summary · {selected.scanTimeIST}
        </p>
        <p className="mt-3 text-sm leading-7 text-inksoft">
          {selected.executiveSummary}
        </p>
      </article>

      <section className="grid gap-3 lg:grid-cols-2">
        <article className="rounded-2xl border border-line bg-elevated p-5 shadow-[var(--shadow)]">
          <h2 className="font-serif text-xl tracking-tight">Key movements</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-inksoft">
            {selected.keyMovements.map((item) => (
              <li key={item} className="rounded-xl bg-mutedbg px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-line bg-elevated p-5 shadow-[var(--shadow)]">
          <h2 className="font-serif text-xl tracking-tight">
            Action takeaways
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-inksoft">
            {selected.actionTakeaways.map((item) => (
              <li key={item} className="rounded-xl bg-mutedbg px-3 py-2">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl tracking-tight">Corridor highlights</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {selected.corridorHighlights.map((item) => (
            <Link
              key={item.corridorId}
              href={`/?corridor=${item.corridorId}`}
              className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)] transition hover:border-linestrong"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {item.corridorName}
              </p>
              <p className="mt-2 text-sm leading-6 text-inksoft">{item.highlight}</p>
            </Link>
          ))}
        </div>
      </section>

      <article className="rounded-2xl border border-line bg-elevated p-5 shadow-[var(--shadow)]">
        <h2 className="font-serif text-xl tracking-tight">Verification notes</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-inksoft">
          {selected.verificationNotes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <ExportBar compact />
    </div>
  );
}
