export const STORAGE_KEYS = {
  theme: "propit-theme",
  followedTopics: "propit-followed-topics",
  followingOnly: "propit-following-only",
  customWatchlist: "propit-custom-watchlist",
  mutedAccounts: "propit-muted-accounts",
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

export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  emitStore();
}

export function readString(key: string): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(key);
}

export function writeString(key: string, value: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, value);
  emitStore();
}
