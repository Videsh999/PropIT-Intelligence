"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ExternalLink,
  LayoutGrid,
  Search,
  ShieldCheck,
  Table2,
} from "lucide-react";
import { ExportBar } from "@/components/export-bar";
import { TierBadge } from "@/components/badges";
import { useDesk } from "@/components/desk-provider";
import { corridors } from "@/data/corridors";
import { formatFollowers } from "@/lib/brief";
import { isSafeHttpUrl } from "@/lib/urls";
import {
  PLATFORMS,
  SIGNAL_TIERS,
  type CorridorId,
  type Platform,
  type SignalTier,
  type WatchlistAccount,
} from "@/lib/types";

type FollowFilter = "All" | "Followed" | "Additional" | "Archived";
type SortKey = "followed" | "name" | "followers" | "tier";
type ViewMode = "cards" | "table";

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

function FollowedBadge({ followed }: { followed: boolean }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
        followed
          ? "bg-[var(--ok-soft)] text-[var(--ok)]"
          : "bg-mutedbg text-inksoft"
      }`}
    >
      {followed ? "Followed by @propitIndia" : "Additional watchlist"}
    </span>
  );
}

function SafeExternalLink({
  href,
  label,
  note,
}: {
  href: string | null;
  label: string;
  note: string | null;
}) {
  if (!isSafeHttpUrl(href)) {
    return <span className="text-muted">{label}: Not found</span>;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-accent hover:underline"
    >
      {label}
      <ExternalLink className="h-3.5 w-3.5" />
      <span className="text-muted">({note ?? "Login-walled"})</span>
    </a>
  );
}

function sortAccounts(accounts: WatchlistAccount[], sortKey: SortKey) {
  return [...accounts].sort((a, b) => {
    if (sortKey === "name") {
      return a.displayName.localeCompare(b.displayName);
    }
    if (sortKey === "followers") {
      return (b.followers ?? -1) - (a.followers ?? -1);
    }
    if (sortKey === "tier") {
      return a.tier.localeCompare(b.tier);
    }
    if (a.followedByPropIT !== b.followedByPropIT) {
      return a.followedByPropIT ? -1 : 1;
    }
    return a.displayName.localeCompare(b.displayName);
  });
}

export function WatchlistView() {
  const {
    visibleAccounts,
    hiddenAccountIds,
    mutedAccountIds,
    toggleMuteAccount,
    addAccount,
    removeAccount,
    restoreHiddenAccounts,
  } = useDesk();
  const [platform, setPlatform] = useState<Platform>("X");
  const [handle, setHandle] = useState("");
  const [focusCorridor, setFocusCorridor] = useState<CorridorId | "citywide">(
    "citywide",
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [followFilter, setFollowFilter] = useState<FollowFilter>("All");
  const [platformFilter, setPlatformFilter] = useState<Platform | "All">("All");
  const [tierFilter, setTierFilter] = useState<SignalTier | "All">("All");
  const [sortKey, setSortKey] = useState<SortKey>("followed");
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  const activeCount = useMemo(
    () =>
      visibleAccounts.filter(
        (account) =>
          !account.archived && !mutedAccountIds.includes(account.id),
      ).length,
    [visibleAccounts, mutedAccountIds],
  );

  const followedCount = useMemo(
    () =>
      visibleAccounts.filter(
        (account) => account.followedByPropIT && !account.archived,
      ).length,
    [visibleAccounts],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const next = visibleAccounts.filter((account) => {
      if (followFilter === "Followed" && (!account.followedByPropIT || account.archived)) {
        return false;
      }
      if (
        followFilter === "Additional" &&
        (account.followedByPropIT || account.archived)
      ) {
        return false;
      }
      if (followFilter === "Archived" && !account.archived) return false;
      if (followFilter !== "Archived" && followFilter !== "All" && account.archived) {
        return false;
      }
      if (followFilter === "All" && account.archived) return false;
      if (platformFilter !== "All" && account.platform !== platformFilter) {
        return false;
      }
      if (tierFilter !== "All" && account.tier !== tierFilter) return false;
      if (!needle) return true;
      const haystack = [
        account.handle,
        account.displayName,
        account.note,
        account.tier,
        account.platform,
        account.xStatus,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
    return sortAccounts(next, sortKey);
  }, [
    visibleAccounts,
    query,
    followFilter,
    platformFilter,
    tierFilter,
    sortKey,
  ]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = addAccount({ platform, handle, focusCorridor });
    if (!result.ok) {
      setFormError(result.error ?? "Could not add that account.");
      return;
    }
    setFormError(null);
    setHandle("");
  };

  return (
    <div className="space-y-6">
      <section className="desk-grid rounded-3xl border border-line bg-elevated/70 px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            Accounts to Follow & Monitor
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] font-medium text-inksoft">
            <ShieldCheck className="h-3.5 w-3.5" />
            Read-Only Intelligence Desk
          </span>
        </div>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl tracking-tight sm:text-4xl">
          Watchlist sources for Hyderabad market discovery.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-inksoft">
          @propitIndia currently follows {followedCount} live X accounts. The
          desk tracks those follows plus additional sources, and is built to
          scale past 50–200 accounts. {activeCount} accounts currently active.
          Research only — this desk never posts, likes, comments, or messages.
        </p>
      </section>

      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)]"
      >
        <h2 className="font-serif text-xl tracking-tight">Add Account to Watchlist</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <label className="text-sm">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Platform
            </span>
            <select
              value={platform}
              onChange={(event) => setPlatform(event.target.value as Platform)}
              className="h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm"
            >
              {PLATFORMS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm md:col-span-2">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Handle / URL
            </span>
            <input
              value={handle}
              onChange={(event) => setHandle(event.target.value)}
              required
              placeholder="@handle or https://"
              className="h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm outline-none"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Focus corridor
            </span>
            <select
              value={focusCorridor}
              onChange={(event) =>
                setFocusCorridor(event.target.value as CorridorId | "citywide")
              }
              className="h-11 w-full rounded-xl border border-line bg-bg px-3 text-sm"
            >
              <option value="citywide">Citywide</option>
              {corridors.map((corridor) => (
                <option key={corridor.id} value={corridor.id}>
                  {corridor.shortName}
                </option>
              ))}
            </select>
          </label>
        </div>
        {formError ? (
          <p className="mt-3 text-sm text-[var(--breaking)]">{formError}</p>
        ) : null}
        <button
          type="submit"
          className="mt-4 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
        >
          Add Account to Watchlist
        </button>
      </form>

      <section className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search handles, names, tiers, or notes"
              className="h-11 w-full rounded-full border border-line bg-bg pl-10 pr-4 text-sm outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={sortKey}
              onChange={(event) => setSortKey(event.target.value as SortKey)}
              className="h-11 rounded-full border border-line bg-bg px-4 text-sm"
              aria-label="Sort watchlist"
            >
              <option value="followed">Followed first</option>
              <option value="name">Name</option>
              <option value="followers">Followers</option>
              <option value="tier">Tier</option>
            </select>
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "cards" ? "table" : "cards")}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm"
            >
              {viewMode === "cards" ? (
                <Table2 className="h-4 w-4" />
              ) : (
                <LayoutGrid className="h-4 w-4" />
              )}
              {viewMode === "cards" ? "Table view" : "Card view"}
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["All", "Followed", "Additional", "Archived"] as FollowFilter[]).map(
              (item) => (
                <Pill
                  key={item}
                  active={followFilter === item}
                  label={item === "Followed" ? "Followed by @propitIndia" : item}
                  onClick={() => setFollowFilter(item)}
                />
              ),
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Pill
              active={platformFilter === "All"}
              label="All platforms"
              onClick={() => setPlatformFilter("All")}
            />
            {PLATFORMS.map((item) => (
              <Pill
                key={item}
                active={platformFilter === item}
                label={item}
                onClick={() => setPlatformFilter(item)}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Pill
              active={tierFilter === "All"}
              label="All tiers"
              onClick={() => setTierFilter("All")}
            />
            {SIGNAL_TIERS.map((item) => (
              <Pill
                key={item}
                active={tierFilter === item}
                label={item}
                onClick={() => setTierFilter(item)}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted">
          {filtered.length} account{filtered.length === 1 ? "" : "s"}
        </p>
        {hiddenAccountIds.length > 0 ? (
          <button
            type="button"
            onClick={restoreHiddenAccounts}
            className="text-sm font-medium text-accent hover:underline"
          >
            Restore {hiddenAccountIds.length} hidden account
            {hiddenAccountIds.length === 1 ? "" : "s"}
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-elevated px-5 py-10 text-center text-sm text-muted">
          No accounts match the current search or filters.
        </div>
      ) : viewMode === "table" ? (
        <div className="overflow-x-auto rounded-2xl border border-line bg-elevated shadow-[var(--shadow)]">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-[11px] uppercase tracking-[0.14em] text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Account</th>
                <th className="px-4 py-3 font-semibold">Followed</th>
                <th className="px-4 py-3 font-semibold">Tier</th>
                <th className="px-4 py-3 font-semibold">Followers</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((account) => {
                const muted = mutedAccountIds.includes(account.id);
                return (
                  <tr key={account.id} className="border-b border-line/70">
                    <td className="px-4 py-3">
                      <p className="font-medium">{account.displayName}</p>
                      <p className="text-xs text-muted">{account.handle}</p>
                    </td>
                    <td className="px-4 py-3">
                      {account.followedByPropIT ? "Yes" : "No"}
                    </td>
                    <td className="px-4 py-3">{account.tier}</td>
                    <td className="px-4 py-3">
                      {formatFollowers(account.followers, account.followersNote)}
                    </td>
                    <td className="px-4 py-3">{muted ? "Muted" : "Active"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => toggleMuteAccount(account.id)}
                          className="rounded-full border border-line px-3 py-1 text-xs"
                        >
                          {muted ? "Unmute" : "Mute"}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeAccount(account.id)}
                          className="rounded-full border border-line px-3 py-1 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((account) => {
            const muted = mutedAccountIds.includes(account.id);
            const corridorLabel =
              account.focusCorridor === "citywide"
                ? "Citywide"
                : corridors.find((item) => item.id === account.focusCorridor)
                    ?.shortName;
            return (
              <article
                key={account.id}
                className={`rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)] ${
                  muted ? "opacity-60" : ""
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-xl tracking-tight">
                        {account.displayName}
                      </h3>
                      <span className="text-sm text-muted">{account.handle}</span>
                      <TierBadge tier={account.tier} />
                      <FollowedBadge followed={account.followedByPropIT} />
                      {account.custom ? (
                        <span className="rounded-full bg-mutedbg px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-inksoft">
                          Added locally
                        </span>
                      ) : null}
                      {account.archived ? (
                        <span className="rounded-full bg-[var(--breaking-soft)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--breaking)]">
                          Archived
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-6 text-inksoft">{account.note}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMuteAccount(account.id)}
                      className={`h-10 rounded-full px-4 text-sm font-medium ${
                        muted ? "border border-line text-inksoft" : "bg-ink text-bg"
                      }`}
                    >
                      {muted ? "Muted" : "Active"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAccount(account.id)}
                      className="h-10 rounded-full border border-line px-4 text-sm font-medium text-inksoft"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Followers
                    </dt>
                    <dd className="mt-1">
                      {formatFollowers(account.followers, account.followersNote)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Platform access
                    </dt>
                    <dd className="mt-1">
                      {account.platform === "X"
                        ? account.xStatus.includes("Public API") ||
                          account.xStatus.includes("Active") ||
                          account.xStatus.includes("Synced")
                          ? account.xStatus
                          : account.xStatus
                        : "Instagram / LinkedIn Login-Walled"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      X status
                    </dt>
                    <dd className="mt-1">{account.xStatus}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Focus corridor
                    </dt>
                    <dd className="mt-1">{corridorLabel}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-3 text-sm">
                  <SafeExternalLink
                    href={account.instagramUrl}
                    label="Instagram"
                    note={account.instagramNote}
                  />
                  <SafeExternalLink
                    href={account.linkedinUrl}
                    label="LinkedIn"
                    note={account.linkedinNote}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ExportBar compact />
    </div>
  );
}
