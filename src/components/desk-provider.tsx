"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { watchlistAccounts } from "@/data/watchlist";
import type { CorridorId, Platform, WatchlistAccount } from "@/lib/types";
import {
  STORAGE_KEYS,
  readJson,
  subscribeStore,
  writeJson,
} from "@/lib/storage";

interface CustomAccountInput {
  platform: Platform;
  handle: string;
  focusCorridor: CorridorId | "citywide";
}

interface DeskSnapshot {
  followedTopicIds: string[];
  followingOnly: boolean;
  mutedAccountIds: string[];
  customAccounts: WatchlistAccount[];
}

interface DeskContextValue extends DeskSnapshot {
  hydrated: boolean;
  allAccounts: WatchlistAccount[];
  toggleFollowTopic: (id: string) => void;
  setFollowingOnly: (value: boolean) => void;
  toggleMuteAccount: (id: string) => void;
  addAccount: (input: CustomAccountInput) => void;
}

const DeskContext = createContext<DeskContextValue | null>(null);

const SERVER_SNAPSHOT: DeskSnapshot = {
  followedTopicIds: [],
  followingOnly: false,
  mutedAccountIds: [],
  customAccounts: [],
};

let cachedSnapshot: DeskSnapshot = SERVER_SNAPSHOT;
let cachedKey = "";

function readSnapshot(): DeskSnapshot {
  const next: DeskSnapshot = {
    followedTopicIds: readJson<string[]>(STORAGE_KEYS.followedTopics, []),
    followingOnly: readJson<boolean>(STORAGE_KEYS.followingOnly, false),
    mutedAccountIds: readJson<string[]>(STORAGE_KEYS.mutedAccounts, []),
    customAccounts: readJson<WatchlistAccount[]>(STORAGE_KEYS.customWatchlist, []),
  };
  const key = JSON.stringify(next);
  if (key === cachedKey) return cachedSnapshot;
  cachedKey = key;
  cachedSnapshot = next;
  return cachedSnapshot;
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

export function DeskProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeStore,
    readSnapshot,
    getServerSnapshot,
  );
  const hydrated = useSyncExternalStore(
    subscribeStore,
    () => true,
    () => false,
  );

  const toggleFollowTopic = useCallback((id: string) => {
    const current = readSnapshot().followedTopicIds;
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeJson(STORAGE_KEYS.followedTopics, next);
  }, []);

  const setFollowingOnly = useCallback((value: boolean) => {
    writeJson(STORAGE_KEYS.followingOnly, value);
  }, []);

  const toggleMuteAccount = useCallback((id: string) => {
    const current = readSnapshot().mutedAccountIds;
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeJson(STORAGE_KEYS.mutedAccounts, next);
  }, []);

  const addAccount = useCallback((input: CustomAccountInput) => {
    const handle = input.handle.trim();
    if (!handle) return;
    const account: WatchlistAccount = {
      id: `custom-${input.platform}-${handle}`.toLowerCase().replace(/\s+/g, "-"),
      handle,
      platform: input.platform,
      followers: null,
      tier: "Mixed",
      xStatus:
        input.platform === "X"
          ? "Added locally · Public API pending"
          : "Not an X account",
      instagramUrl: input.platform === "Instagram" ? handle : null,
      instagramNote:
        input.platform === "Instagram" ? "Login-walled" : "Not found",
      linkedinUrl: input.platform === "LinkedIn" ? handle : null,
      linkedinNote: input.platform === "LinkedIn" ? "Login-walled" : "Not found",
      note: "Added from the Watchlist desk. Monitoring is read-only.",
      focusCorridor: input.focusCorridor,
      custom: true,
    };
    const current = readSnapshot().customAccounts;
    if (current.some((item) => item.id === account.id)) return;
    writeJson(STORAGE_KEYS.customWatchlist, [account, ...current]);
  }, []);

  const allAccounts = useMemo(
    () => [...snapshot.customAccounts, ...watchlistAccounts],
    [snapshot.customAccounts],
  );

  const value = useMemo(
    () => ({
      ...snapshot,
      hydrated,
      allAccounts,
      toggleFollowTopic,
      setFollowingOnly,
      toggleMuteAccount,
      addAccount,
    }),
    [
      snapshot,
      hydrated,
      allAccounts,
      toggleFollowTopic,
      setFollowingOnly,
      toggleMuteAccount,
      addAccount,
    ],
  );

  return <DeskContext.Provider value={value}>{children}</DeskContext.Provider>;
}

export function useDesk() {
  const context = useContext(DeskContext);
  if (!context) {
    throw new Error("useDesk must be used within DeskProvider");
  }
  return context;
}
