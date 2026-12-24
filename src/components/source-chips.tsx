"use client";

import type { MouseEvent } from "react";
import { classifySources, type SourceRef } from "@/lib/sources";

function chipClass(platform: SourceRef["platform"]) {
  if (platform === "X") {
    return "border-line bg-ink text-bg";
  }
  if (platform === "LinkedIn") {
    return "border-transparent bg-[var(--medium-soft)] text-[var(--medium)]";
  }
  if (platform === "Instagram") {
    return "border-transparent bg-[var(--high-soft)] text-[var(--high)]";
  }
  if (platform === "Official") {
    return "border-transparent bg-[var(--ok-soft)] text-[var(--ok)]";
  }
  return "border-line bg-mutedbg text-inksoft";
}

function chipText(source: SourceRef) {
  if (source.platform === "X") {
    return source.label.replace(/^X · /, "");
  }
  if (source.platform === "LinkedIn" || source.platform === "Instagram") {
    return null;
  }
  return source.label;
}

function stopCardToggle(event: MouseEvent<HTMLAnchorElement>) {
  event.stopPropagation();
}

export function SourceChips({
  urls,
  sources,
}: {
  urls?: string[];
  sources?: SourceRef[];
}) {
  const items = sources ?? classifySources(urls ?? []);
  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((source) => {
        const detail = chipText(source);
        return (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={stopCardToggle}
            className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${chipClass(source.platform)}`}
          >
            <span className="uppercase">{source.platform}</span>
            {detail ? (
              <span className="truncate font-medium normal-case tracking-normal">
                {detail}
              </span>
            ) : null}
          </a>
        );
      })}
    </div>
  );
}
