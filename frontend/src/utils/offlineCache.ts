/*
 * The last good answers from our API, kept in the visitor's browser, so the page can still show
 * numbers (with their date) when the server doesn't answer. Only calculation results and bank
 * rates go in here: no addresses, no chat messages. They never leave the device.
 *
 * Storage can be blocked or full (private mode, strict settings); then nothing is cached and the
 * page simply behaves as before.
 */

const STORAGE_KEY = 'vraagdasha-offline-cache';

// Every slider position is its own answer, so keep only the most recent ones
const MAX_ENTRIES = 40;

export interface CachedAnswer<T> {
  data: T;
  // When it was fetched, as an ISO date string
  fetchedAt: string;
}

type Store = Record<string, CachedAnswer<unknown>>;

const readStore = (): Store => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
};

export const readCached = <T>(endpoint: string): CachedAnswer<T> | null =>
  (readStore()[endpoint] as CachedAnswer<T> | undefined) ?? null;

export const saveCached = <T>(endpoint: string, data: T) => {
  const store = readStore();
  store[endpoint] = { data, fetchedAt: new Date().toISOString() };

  // Oldest first, so the ones over the limit are dropped
  const newestLast = Object.entries(store).sort(([, a], [, b]) =>
    a.fetchedAt.localeCompare(b.fetchedAt),
  );
  const kept = Object.fromEntries(newestLast.slice(-MAX_ENTRIES));

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(kept));
  } catch {
    // Full or blocked: skip caching, the page still works online
  }
};
