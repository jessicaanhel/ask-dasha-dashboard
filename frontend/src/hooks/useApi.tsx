import { useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';
import { DataSource } from '../utils/dataSource';
import { readCached, saveCached } from '../utils/offlineCache';

interface UseApiOptions {
  enabled?: boolean;
  // Keep the last good answer in the browser and show it when the server doesn't answer
  offlineCache?: boolean;
}

export const useApi = <T = any,>(endpoint: string, options: UseApiOptions = {}) => {
  const { enabled = true, offlineCache = false } = options;
  const [data, setData] = useState<T | null>(null);
  const [source, setSource] = useState<DataSource | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<string | null>(null);
  // HTTP status of the failed request, or 0 when the server didn't answer at all
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  // Set when `data` is an older answer from the browser's cache: when that answer was fetched
  const [cachedAt, setCachedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const fetchData = async () => {
      setLoading(true);
      let status = 0;
      try {
        const res = await apiFetch(endpoint);
        status = res.status;
        if (!res.ok) throw new Error('Network response was not ok');
        const json = await res.json();
        setData(json);
        setSource((res.headers.get('X-Data-Source') as DataSource | null) ?? null);
        setError(null);
        setErrorStatus(null);
        setCachedAt(null);
        if (offlineCache) saveCached(endpoint, json);
      } catch (err) {
        setError('Failed to load data');
        setErrorStatus(status);

        // A 4xx means the request itself was wrong (e.g. a value out of range), so an old answer
        // wouldn't fit. Only fall back when the server is down or failing (no answer, 5xx).
        const serverUnavailable = status === 0 || status >= 500;
        const cached = offlineCache && serverUnavailable ? readCached<T>(endpoint) : null;
        if (cached) {
          setData(cached.data);
          setCachedAt(cached.fetchedAt);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, enabled, offlineCache]);

  return { data, source, loading, error, errorStatus, cachedAt };
};
