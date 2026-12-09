import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useApi } from './useApi';

const answer = (status: number, body: unknown) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

beforeEach(() => window.localStorage.clear());

describe('useApi offline cache', () => {
  test('shows the last good answer, with its date, when the server is down', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => answer(200, { payment: 2029 })),
    );
    const first = renderHook(() => useApi('/api/x', { offlineCache: true }));
    await waitFor(() => expect(first.result.current.data).toEqual({ payment: 2029 }));
    expect(first.result.current.cachedAt).toBeNull();
    first.unmount();

    // Next visit: the server doesn't answer at all
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))),
    );
    const second = renderHook(() => useApi('/api/x', { offlineCache: true }));
    await waitFor(() => expect(second.result.current.loading).toBe(false));

    expect(second.result.current.data).toEqual({ payment: 2029 });
    expect(second.result.current.cachedAt).not.toBeNull();
    expect(second.result.current.errorStatus).toBe(0);
  });

  test('a rejected request (4xx) does not fall back to an old answer', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => answer(200, { payment: 2029 })),
    );
    const first = renderHook(() => useApi('/api/x', { offlineCache: true }));
    await waitFor(() => expect(first.result.current.data).not.toBeNull());
    first.unmount();

    vi.stubGlobal(
      'fetch',
      vi.fn(() => answer(400, { error: 'out of range' })),
    );
    const second = renderHook(() => useApi('/api/x', { offlineCache: true }));
    await waitFor(() => expect(second.result.current.loading).toBe(false));

    expect(second.result.current.data).toBeNull();
    expect(second.result.current.errorStatus).toBe(400);
  });

  test('without offlineCache nothing is stored', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => answer(200, { payment: 2029 })),
    );
    const hook = renderHook(() => useApi('/api/x'));
    await waitFor(() => expect(hook.result.current.data).not.toBeNull());

    expect(window.localStorage.length).toBe(0);
  });
});
