"use client";

import { useState } from "react";
import { Check, Copy, Download, FileJson } from "lucide-react";

type Feedback = "json" | "jsonl" | "copy" | null;

async function downloadFromApi(path: string, filename: string) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Export failed with status ${response.status}`);
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function ExportBar({ compact = false }: { compact?: boolean }) {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [error, setError] = useState<string | null>(null);

  const flash = (value: Feedback) => {
    setFeedback(value);
    window.setTimeout(() => setFeedback(null), 1800);
  };

  const onDownloadJson = async () => {
    setError(null);
    try {
      await downloadFromApi(
        "/api/training-data?format=json",
        "propit-hyderabad-intelligence.json",
      );
      flash("json");
    } catch {
      setError("JSON download failed. Retry from /api/training-data.");
    }
  };

  const onDownloadJsonl = async () => {
    setError(null);
    try {
      await downloadFromApi(
        "/api/training-data?format=jsonl",
        "propit-hyderabad-intelligence.jsonl",
      );
      flash("jsonl");
    } catch {
      setError("JSONL download failed. Retry from /api/training-data?format=jsonl.");
    }
  };

  const onCopyEndpoint = async () => {
    setError(null);
    try {
      const endpoint = `${window.location.origin}/api/training-data`;
      await navigator.clipboard.writeText(endpoint);
      flash("copy");
    } catch {
      setError("Could not copy the API endpoint.");
    }
  };

  return (
    <section
      className={`rounded-2xl border border-line bg-elevated shadow-[var(--shadow)] ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            AI Data Export
          </p>
          <h2 className="mt-1 font-serif text-xl tracking-tight">
            Transfer verified PropIT data into agentic training.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-inksoft">
            Download the versioned JSON corpus or JSONL records for fine-tuning
            and RAG. Endpoint: <code>/api/training-data</code>
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onDownloadJson}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
        >
          {feedback === "json" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          {feedback === "json" ? "JSON downloaded" : "Download JSON"}
        </button>
        <button
          type="button"
          onClick={onDownloadJsonl}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2.5 text-sm font-medium text-ink"
        >
          {feedback === "jsonl" ? (
            <Check className="h-4 w-4" />
          ) : (
            <FileJson className="h-4 w-4" />
          )}
          {feedback === "jsonl"
            ? "JSONL downloaded"
            : "Download JSONL (AI Training)"}
        </button>
        <button
          type="button"
          onClick={onCopyEndpoint}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2.5 text-sm font-medium text-ink"
        >
          {feedback === "copy" ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {feedback === "copy" ? "Endpoint copied" : "Copy API Endpoint"}
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-[var(--breaking)]">{error}</p> : null}
    </section>
  );
}
