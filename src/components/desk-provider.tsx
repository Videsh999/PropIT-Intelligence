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
  readBoolean,
  readCustomWatchlist,
  readStringArray,
  subscribeStore,
  writeJson,
} from "@/lib/storage";
import { sanitizeHttpUrl, validateSubmittedHandle } from "@/lib/urls";

interface CustomAccountInput {
  platform: Platform;
  handle: string;
  focusCorridor: CorridorId | "citywide";
}

interface AddAccountResult {
  ok: boolean;
  error?: string;
}

interface DeskSnapshot {
  followedTopicIds: string[];
  followingOnly: boolean;
  mutedAccountIds: string[];
  hiddenAccountIds: string[];
  customAccounts: WatchlistAccount[];
}

interface DeskContextValue extends DeskSnapshot {
  hydrated: boolean;
  allAccounts: WatchlistAccount[];
  visibleAccounts: WatchlistAccount[];
  toggleFollowTopic: (id: string) => void;
  setFollowingOnly: (value: boolean) => void;
  toggleMuteAccount: (id: string) => void;
  addAccount: (input: CustomAccountInput) => AddAccountResult;
  removeAccount: (id: string) => void;
  restoreHiddenAccounts: () => void;
}

const DeskContext = createContext<DeskContextValue | null>(null);

const SERVER_SNAPSHOT: DeskSnapshot = {
  followedTopicIds: [],
  followingOnly: false,
  mutedAccountIds: [],
  hiddenAccountIds: [],
  customAccounts: [],
};

let cachedSnapshot: DeskSnapshot = SERVER_SNAPSHOT;
let cachedKey = "";

function readSnapshot(): DeskSnapshot {
  const next: DeskSnapshot = {
    followedTopicIds: readStringArray(STORAGE_KEYS.followedTopics),
    followingOnly: readBoolean(STORAGE_KEYS.followingOnly, false),
    mutedAccountIds: readStringArray(STORAGE_KEYS.mutedAccounts),
    hiddenAccountIds: readStringArray(STORAGE_KEYS.hiddenAccounts),
    customAccounts: readCustomWatchlist(),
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

  const addAccount = useCallback((input: CustomAccountInput): AddAccountResult => {
    const validated = validateSubmittedHandle(input.handle);
    if (!validated.ok) return validated;

    const handle = validated.value;
    const safeUrl = sanitizeHttpUrl(handle);
    if (input.platform === "Official Website" && !safeUrl) {
      return {
        ok: false,
        error: "Official Website entries must be an http:// or https:// URL.",
      };
    }

    const account: WatchlistAccount = {
      id: `custom-${input.platform}-${handle}`.toLowerCase().replace(/\s+/g, "-"),
      handle,
      displayName: handle,
      platform: input.platform,
      followers: null,
      followersNote: "Pending first scan",
      tier: "Mixed",
      xStatus:
        input.platform === "X"
          ? "Added locally · Public API pending"
          : "Not an X account",
      instagramUrl: input.platform === "Instagram" ? safeUrl : null,
      instagramNote:
        input.platform === "Instagram"
          ? safeUrl
            ? "Login-walled"
            : "Handle added locally"
          : "Not found",
      linkedinUrl: input.platform === "LinkedIn" ? safeUrl : null,
      linkedinNote:
        input.platform === "LinkedIn"
          ? safeUrl
            ? "Login-walled"
            : "Handle added locally"
          : "Not found",
      note: "Added from the Watchlist desk. Monitoring is read-only.",
      focusCorridor: input.focusCorridor,
      followedByPropIT: false,
      custom: true,
    };
    const current = readSnapshot().customAccounts;
    if (current.some((item) => item.id === account.id)) {
      return { ok: false, error: "That account is already on the watchlist." };
    }
    writeJson(STORAGE_KEYS.customWatchlist, [account, ...current]);
    return { ok: true };
  }, []);

  const removeAccount = useCallback((id: string) => {
    const snapshotNow = readSnapshot();
    const custom = snapshotNow.customAccounts.find((item) => item.id === id);
    if (custom) {
      writeJson(
        STORAGE_KEYS.customWatchlist,
        snapshotNow.customAccounts.filter((item) => item.id !== id),
      );
    } else if (!snapshotNow.hiddenAccountIds.includes(id)) {
      writeJson(STORAGE_KEYS.hiddenAccounts, [
        id,
        ...snapshotNow.hiddenAccountIds,
      ]);
    }
    if (snapshotNow.mutedAccountIds.includes(id)) {
      writeJson(
        STORAGE_KEYS.mutedAccounts,
        snapshotNow.mutedAccountIds.filter((item) => item !== id),
      );
    }
  }, []);

  const restoreHiddenAccounts = useCallback(() => {
    writeJson(STORAGE_KEYS.hiddenAccounts, []);
  }, []);

  const allAccounts = useMemo(
    () => [...snapshot.customAccounts, ...watchlistAccounts],
    [snapshot.customAccounts],
  );

  const visibleAccounts = useMemo(
    () =>
      allAccounts.filter(
        (account) => !snapshot.hiddenAccountIds.includes(account.id),
      ),
    [allAccounts, snapshot.hiddenAccountIds],
  );

  const value = useMemo(
    () => ({
      ...snapshot,
      hydrated,
      allAccounts,
      visibleAccounts,
      toggleFollowTopic,
      setFollowingOnly,
      toggleMuteAccount,
      addAccount,
      removeAccount,
      restoreHiddenAccounts,
    }),
    [
      snapshot,
      hydrated,
      allAccounts,
      visibleAccounts,
      toggleFollowTopic,
      setFollowingOnly,
      toggleMuteAccount,
      addAccount,
      removeAccount,
      restoreHiddenAccounts,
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
