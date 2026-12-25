import type { Metadata } from "next";
import { ExportBar } from "@/components/export-bar";

export const metadata: Metadata = {
  title: "AI Data Export · PropIT Intelligence",
  description:
    "Download versioned PropIT Intelligence JSON and JSONL training records for agentic AI workflows.",
};

export default function ExportPage() {
  return (
    <div className="space-y-6">
      <section className="desk-grid rounded-3xl border border-line bg-elevated/70 px-5 py-6 sm:px-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Agentic AI Training Data
        </p>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl tracking-tight sm:text-4xl">
          Export verified PropIT Intelligence for training and RAG.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-inksoft">
          JSON includes daily summaries, 11-field intelligence topics with
          platform-tagged sources, corridors, and the live watchlist. JSONL
          writes one training record per daily summary and clustered topic.
        </p>
      </section>
      <ExportBar />
      <section className="rounded-2xl border border-line bg-elevated p-5 text-sm leading-6 text-inksoft shadow-[var(--shadow)]">
        <p>
          Default endpoint: <code>/api/training-data</code>
        </p>
        <p className="mt-2">
          JSONL download: <code>/api/training-data?format=jsonl</code>
        </p>
      </section>
    </div>
  );
}
