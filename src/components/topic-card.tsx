"use client";

import { Bookmark, BookmarkCheck, Clock3, Link2, MapPin } from "lucide-react";
import {
  CategoryBadge,
  ImpactBadge,
  TrendBadge,
  VerificationBadge,
} from "@/components/badges";
import { SourceChips } from "@/components/source-chips";
import type { IntelligenceTopic } from "@/lib/types";

interface TopicCardProps {
  topic: IntelligenceTopic;
  followed: boolean;
  onOpen: () => void;
  onToggleFollow: () => void;
}

export function TopicCard({
  topic,
  followed,
  onOpen,
  onToggleFollow,
}: TopicCardProps) {
  return (
    <article className="group rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-linestrong">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={onOpen}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex flex-wrap gap-1.5">
            <TrendBadge level={topic.trendLevel} />
            <CategoryBadge label={topic.category} />
            <VerificationBadge value={topic.verification} />
            <ImpactBadge level={topic.impactLevel} />
          </div>
          <h3 className="mt-3 font-serif text-xl leading-snug tracking-tight text-ink">
            {topic.headline}
          </h3>
        </button>
        <button
          type="button"
          onClick={onToggleFollow}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-inksoft transition hover:text-ink"
          aria-label={followed ? "Unfollow topic" : "Follow topic"}
        >
          {followed ? (
            <BookmarkCheck className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>
      </div>

      <button type="button" onClick={onOpen} className="mt-3 w-full text-left">
        <p className="line-clamp-2 text-sm leading-6 text-inksoft">
          {topic.whatHappened}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {topic.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Link2 className="h-3.5 w-3.5" />
            {topic.sourceCount} independent sources
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" />
            {topic.publishedDetected}
          </span>
        </div>
      </button>

      <div className="mt-4">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          Original sources
        </p>
        <SourceChips urls={topic.sourceLinks} />
      </div>
    </article>
  );
}
