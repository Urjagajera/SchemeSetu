import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import axios, { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios';
import { renderHook } from '@testing-library/react';
import { useDataSource, currentDataSource, wakeTiming, resetDataSourceForTests, WAKE_WINDOW_MS } from './dataSourceStatus';

/**
 * A fake backend: answers with the given outcomes in order ('down' = no answer, a number = that HTTP status,
 * 'ok' = 200 JSON), then keeps repeating the last one.
 */
function fakeBackend(outcomes: Array<'down' | 'ok' | number>) {
  let i = 0;
  const calls: string[] = [];
  const adapter: AxiosAdapter = async (config: InternalAxiosRequestConfig) => {
    const outcome = outcomes[Math.min(i++, outcomes.length - 1)];
    calls.push(`${(config.method ?? 'get').toUpperCase()} ${config.url}`);
    if (outcome === 'ok') return { data: { data: [] }, status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, config };
    if (outcome === 'down') throw new AxiosError('Network Error', 'ERR_NETWORK', config);
    const response = { data: {}, status: outcome, statusText: '', headers: { 'content-type': 'application/json' }, config };
    throw new AxiosError(`Request failed with status code ${outcome}`, 'ERR_BAD_RESPONSE', config, undefined, response);
  };
  return { adapter, calls };
}

let clock = 0;
const states: string[] = [];

beforeEach(() => {
  resetDataSourceForTests();
  clock = 0;
  states.length = 0;
  vi.spyOn(wakeTiming, 'now').mockImplementation(() => clock);
  vi.spyOn(wakeTiming, 'sleep').mockImplementation(async (ms: number) => {
    clock += ms;
  });
  vi.spyOn(console, 'info').mockImplementation(() => undefined);
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});
afterEach(() => vi.restoreAllMocks());

describe('a sleeping backend (Render free plan) is waited for, not shown as down', () => {
  it('retries a GET that gets no answer or a 5xx until the backend wakes, and then shows real data', async () => {
    const { adapter, calls } = fakeBackend(['down', 502, 500, 'ok']);
    const { result } = renderHook(() => useDataSource());
    const res = await axios.get('/api/schemes?limit=1', { adapter });
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(4);
    expect(result.current).toBe('real');
  });

  it('says "waking" while it retries', async () => {
    const { adapter } = fakeBackend(['down', 'down', 'ok']);
    vi.mocked(wakeTiming.sleep).mockImplementation(async (ms: number) => {
      states.push(currentDataSource());
      clock += ms;
    });
    await axios.get('/api/schemes', { adapter });
    expect(states).toEqual(['waking', 'waking']);
    expect(currentDataSource()).toBe('real');
  });

  it(`gives up after ${WAKE_WINDOW_MS / 1000} seconds and only then calls the backend unreachable`, async () => {
    const { adapter, calls } = fakeBackend(['down']);
    const { result } = renderHook(() => useDataSource());
    await expect(axios.get('/api/schemes', { adapter })).rejects.toThrow();
    expect(clock).toBeGreaterThanOrEqual(WAKE_WINDOW_MS);
    expect(calls.length).toBeGreaterThan(5);
    expect(result.current).toBe('backend-unreachable');
  });

  it('never retries a request that changes something (it could be sent twice)', async () => {
    const { adapter, calls } = fakeBackend(['down', 'ok']);
    await expect(axios.post('/api/reports', { reason: 'x' }, { adapter })).rejects.toThrow();
    expect(calls).toEqual(['POST /api/reports']);
  });

  it('does not retry a 4xx: that is the backend answering (a 401 when signed out)', async () => {
    const { adapter, calls } = fakeBackend([401]);
    const { result } = renderHook(() => useDataSource());
    await expect(axios.get('/api/auth/me', { adapter })).rejects.toThrow();
    expect(calls).toHaveLength(1);
    expect(result.current).toBe('real');
  });

  it('leaves requests to other sites alone', async () => {
    const { adapter, calls } = fakeBackend(['down', 'ok']);
    await expect(axios.get('https://example.com/data.json', { adapter })).rejects.toThrow();
    expect(calls).toHaveLength(1);
  });
});
