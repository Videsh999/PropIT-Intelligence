"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Check, Copy, ExternalLink, X } from "lucide-react";
import {
  CategoryBadge,
  ImpactBadge,
  TrendBadge,
  VerificationBadge,
} from "@/components/badges";
import { formatTopicBrief, hostnameFromUrl } from "@/lib/brief";
import type { IntelligenceTopic } from "@/lib/types";

interface TopicDrawerProps {
  topic: IntelligenceTopic | null;
  followed: boolean;
  onClose: () => void;
  onToggleFollow: () => void;
}

function Field({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
        {index}. {label}
      </p>
      <div className="mt-2 text-sm leading-6 text-inksoft">{children}</div>
    </section>
  );
}

export function TopicDrawer({
  topic,
  followed,
  onClose,
  onToggleFollow,
}: TopicDrawerProps) {
  const [copiedTopicId, setCopiedTopicId] = useState<string | null>(null);
  const copied = Boolean(topic && copiedTopicId === topic.id);

  useEffect(() => {
    if (!topic) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [topic, onClose]);

  if (!topic) return null;

  const copyBrief = async () => {
    await navigator.clipboard.writeText(formatTopicBrief(topic));
    setCopiedTopicId(topic.id);
    window.setTimeout(() => setCopiedTopicId(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
        aria-label="Close topic detail"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-xl flex-col border-l border-line bg-elevated shadow-[var(--shadow)]">
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              PropIT Intelligence Report
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <TrendBadge level={topic.trendLevel} />
              <CategoryBadge label={topic.category} />
              <VerificationBadge value={topic.verification} />
              <ImpactBadge level={topic.impactLevel} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-inksoft"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-8">
          <Field index="1" label="HEADLINE">
            <h2 className="font-serif text-2xl leading-snug tracking-tight text-ink">
              {topic.headline}
            </h2>
          </Field>
          <Field index="2" label="CATEGORY">
            {topic.category}
          </Field>
          <Field index="3" label="LOCATION">
            {topic.location}
          </Field>
          <Field index="4" label="WHAT HAPPENED">
            {topic.whatHappened}
          </Field>
          <Field index="5" label="WHY IT MATTERS">
            {topic.whyItMatters}
          </Field>
          <Field index="6" label="SOURCE LINKS">
            <ul className="space-y-2">
              {topic.sourceLinks.map((link) => (
                <li key={link}>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 break-all text-accent underline-offset-2 hover:underline"
                  >
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {hostnameFromUrl(link)}
                      <span className="mt-0.5 block text-xs text-muted">{link}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Field>
          <Field index="7" label="PUBLISHED / DETECTED (IST, UTC+5:30)">
            {topic.publishedDetected}
          </Field>
          <Field index="8" label="SOURCE COUNT (independent sources)">
            {topic.sourceCount}
          </Field>
          <Field index="9" label="VERIFICATION">
            {topic.verification}
          </Field>
          <Field index="10" label="TREND LEVEL">
            {topic.trendLevel}
          </Field>
          <Field index="11" label="REAL ESTATE IMPACT (level + brief explanation)">
            {topic.realEstateImpact}
          </Field>
        </div>

        <div className="flex gap-2 border-t border-line px-5 py-4">
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Brief copied" : "Copy Brief"}
          </button>
          <button
            type="button"
            onClick={onToggleFollow}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink"
          >
            {followed ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
            {followed ? "Following" : "Follow Topic"}
          </button>
        </div>
      </aside>
    </div>
  );
}
