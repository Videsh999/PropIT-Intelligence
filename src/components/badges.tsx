import type {
  ImpactLevel,
  SignalTier,
  TrendLevel,
  Verification,
} from "@/lib/types";

function pill(className: string, label: string) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${className}`}
    >
      {label}
    </span>
  );
}

export function TrendBadge({ level }: { level: TrendLevel }) {
  if (level === "Breaking") {
    return pill("bg-[var(--breaking-soft)] text-[var(--breaking)]", "Breaking");
  }
  if (level === "High") {
    return pill("bg-[var(--high-soft)] text-[var(--high)]", "High");
  }
  return pill("bg-[var(--medium-soft)] text-[var(--medium)]", "Medium");
}

export function VerificationBadge({ value }: { value: Verification }) {
  if (value === "Officially confirmed") {
    return pill("bg-[var(--ok-soft)] text-[var(--ok)]", value);
  }
  if (value === "Credibly reported") {
    return pill("bg-[var(--medium-soft)] text-[var(--medium)]", value);
  }
  return pill("bg-[var(--warn-soft)] text-[var(--warn)]", value);
}

export function ImpactBadge({ level }: { level: ImpactLevel }) {
  if (level === "High") {
    return pill("bg-[var(--high-soft)] text-[var(--high)]", `Impact ${level}`);
  }
  if (level === "Medium") {
    return pill("bg-[var(--medium-soft)] text-[var(--medium)]", `Impact ${level}`);
  }
  return pill("bg-[var(--ok-soft)] text-[var(--ok)]", `Impact ${level}`);
}

export function CategoryBadge({ label }: { label: string }) {
  return pill("bg-mutedbg text-inksoft", label);
}

export function TierBadge({ tier }: { tier: SignalTier }) {
  if (tier === "High-Signal") {
    return pill("bg-[var(--ok-soft)] text-[var(--ok)]", tier);
  }
  if (tier === "Mixed") {
    return pill("bg-[var(--medium-soft)] text-[var(--medium)]", tier);
  }
  if (tier === "Routine Ads") {
    return pill("bg-mutedbg text-inksoft", tier);
  }
  if (tier === "Low Activity") {
    return pill("bg-[var(--warn-soft)] text-[var(--warn)]", tier);
  }
  return pill("bg-[var(--breaking-soft)] text-[var(--breaking)]", tier);
}
