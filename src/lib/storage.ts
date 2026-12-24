import type { WatchlistAccount } from "@/lib/types";
import { PLATFORMS, SIGNAL_TIERS } from "@/lib/types";
import { sanitizeHttpUrl } from "@/lib/urls";

export const STORAGE_KEYS = {
  theme: "propit-theme",
  followedTopics: "propit-followed-topics",
  followingOnly: "propit-following-only",
  customWatchlist: "propit-custom-watchlist",
  mutedAccounts: "propit-muted-accounts",
  hiddenAccounts: "propit-hidden-accounts",
} as const;

const STORE_EVENT = "propit-store";

export function subscribeStore(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORE_EVENT, onStoreChange);
  };
}

export function emitStore() {
  window.dispatchEvent(new Event(STORE_EVENT));
}

function readRaw(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function readJson<T>(key: string, fallback: T): T {
  const raw = readRaw(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    emitStore();
  } catch {
    // Quota, private mode, or blocked storage should never crash the desk.
  }
}

export function readString(key: string): string | null {
  return readRaw(key);
}

export function writeString(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
    emitStore();
  } catch {
    // Ignore storage write failures.
  }
}

export function readStringArray(key: string): string[] {
  const parsed = readJson<unknown>(key, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === "string");
}

export function readBoolean(key: string, fallback: boolean): boolean {
  const parsed = readJson<unknown>(key, fallback);
  return typeof parsed === "boolean" ? parsed : fallback;
}

function isCorridorFocus(value: unknown): value is WatchlistAccount["focusCorridor"] {
  return (
    value === "citywide" ||
    value === "south-airport" ||
    value === "west-it" ||
    value === "core-ghmc" ||
    value === "north-west" ||
    value === "north-east" ||
    value === "outer-south-west"
  );
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

export function parseWatchlistAccount(value: unknown): WatchlistAccount | null {
  if (!value || typeof value !== "object") return null;
  const account = value as Record<string, unknown>;
  if (typeof account.id !== "string" || typeof account.handle !== "string") {
    return null;
  }
  if (
    typeof account.platform !== "string" ||
    !PLATFORMS.includes(account.platform as WatchlistAccount["platform"])
  ) {
    return null;
  }

  const instagramUrl = sanitizeHttpUrl(asNullableString(account.instagramUrl));
  const linkedinUrl = sanitizeHttpUrl(asNullableString(account.linkedinUrl));
  const handleLooksUnsafe =
    account.handle.includes(":") && !sanitizeHttpUrl(account.handle) &&
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(account.handle.trim());
  if (handleLooksUnsafe) return null;

  const tier =
    typeof account.tier === "string" &&
    SIGNAL_TIERS.includes(account.tier as WatchlistAccount["tier"])
      ? (account.tier as WatchlistAccount["tier"])
      : "Mixed";

  return {
    id: account.id,
    handle: account.handle,
    displayName:
      typeof account.displayName === "string" && account.displayName.trim()
        ? account.displayName
        : account.handle,
    platform: account.platform as WatchlistAccount["platform"],
    followers: typeof account.followers === "number" ? account.followers : null,
    followersNote: asNullableString(account.followersNote),
    tier,
    xStatus:
      typeof account.xStatus === "string"
        ? account.xStatus
        : "Added locally · Public API pending",
    instagramUrl,
    instagramNote: asNullableString(account.instagramNote),
    linkedinUrl,
    linkedinNote: asNullableString(account.linkedinNote),
    note:
      typeof account.note === "string"
        ? account.note
        : "Added from the Watchlist desk. Monitoring is read-only.",
    focusCorridor: isCorridorFocus(account.focusCorridor)
      ? account.focusCorridor
      : "citywide",
    followedByPropIT: account.followedByPropIT === true,
    archived: account.archived === true,
    custom: true,
  };
}

export function readCustomWatchlist(): WatchlistAccount[] {
  const parsed = readJson<unknown>(STORAGE_KEYS.customWatchlist, []);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map(parseWatchlistAccount)
    .filter((account): account is WatchlistAccount => account !== null);
}
