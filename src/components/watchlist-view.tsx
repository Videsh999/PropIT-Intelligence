"use client";

import { FormEvent, useMemo, useState } from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { TierBadge } from "@/components/badges";
import { useDesk } from "@/components/desk-provider";
import { corridors } from "@/data/corridors";
import { formatFollowers } from "@/lib/brief";
import type { CorridorId, Platform } from "@/lib/types";

const PLATFORMS: Platform[] = [
  "X",
  "Instagram",
  "LinkedIn",
  "Official Website",
];

export function WatchlistView() {
  const { allAccounts, mutedAccountIds, toggleMuteAccount, addAccount } =
    useDesk();
  const [platform, setPlatform] = useState<Platform>("X");
  const [handle, setHandle] = useState("");
  const [focusCorridor, setFocusCorridor] = useState<CorridorId | "citywide">(
    "citywide",
  );

  const activeCount = useMemo(
    () => allAccounts.filter((account) => !mutedAccountIds.includes(account.id)).length,
    [allAccounts, mutedAccountIds],
  );

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    addAccount({ platform, handle, focusCorridor });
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
          Research, discovery, verification, and clustering only. This desk never
          posts, likes, comments, or messages. {activeCount} accounts currently
          active.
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
        <button
          type="submit"
          className="mt-4 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg"
        >
          Add Account to Watchlist
        </button>
      </form>

      <div className="grid gap-3">
        {allAccounts.map((account) => {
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
                      {account.handle}
                    </h3>
                    <TierBadge tier={account.tier} />
                    {account.custom ? (
                      <span className="rounded-full bg-mutedbg px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-inksoft">
                        Added locally
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-inksoft">{account.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMuteAccount(account.id)}
                  className={`h-10 shrink-0 rounded-full px-4 text-sm font-medium ${
                    muted
                      ? "border border-line text-inksoft"
                      : "bg-ink text-bg"
                  }`}
                >
                  {muted ? "Muted" : "Active"}
                </button>
              </div>

              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Followers
                  </dt>
                  <dd className="mt-1">{formatFollowers(account.followers)}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    Platform access
                  </dt>
                  <dd className="mt-1">
                    {account.platform === "X"
                      ? account.xStatus.includes("Public API") ||
                        account.xStatus.includes("Active")
                        ? "X Public API"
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
                {account.instagramUrl ? (
                  <a
                    href={account.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    Instagram
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="text-muted">
                      ({account.instagramNote ?? "Login-walled"})
                    </span>
                  </a>
                ) : (
                  <span className="text-muted">Instagram: Not found</span>
                )}
                {account.linkedinUrl ? (
                  <a
                    href={account.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="text-muted">
                      ({account.linkedinNote ?? "Login-walled"})
                    </span>
                  </a>
                ) : (
                  <span className="text-muted">LinkedIn: Not found</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
