import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useSyncExternalStore } from 'react';
import { isMockMode } from '../config/mockMode';

/**
 * Tracks whether the app is showing real backend data or sample (mock) data.
 *
 * The services fall back to local mock data when the backend can't be reached.
 * That used to be invisible, so sample data could pass for real data. This
 * watches every /api response through one axios interceptor and exposes the
 * result to the UI (see DataSourceBanner) without touching each fallback site.
 *
 * "Unreachable" means no response at all, a 5xx, or an HTML page where JSON
 * was expected (Vite's SPA fallback when nothing is proxying /api). A 4xx such
 * as a 401 for a logged-out user is the backend answering, not it being down.
 *
 * Waking up: the deployed backend is on Render's free plan, which sleeps after 15 minutes without visitors and
 * takes about 30-50 seconds to wake (its free database pauses too). The first requests after a quiet spell then
 * fail, and the site used to switch to sample data at once. Now a read-only request (GET) that gets no answer or a
 * 5xx is retried, a little later each time, for up to WAKE_WINDOW_MS, and the banner says the server is waking up.
 * Only if it still fails after that is the backend called unreachable (and the caller falls back). Requests that
 * change something (POST, PUT, DELETE) are never retried, so nothing is sent twice.
 */
export type DataSource = 'real' | 'mock-mode' | 'waking' | 'backend-unreachable';

export const WAKE_WINDOW_MS = 75_000;
/** Waits between retries: short at first, then every 8 seconds. */
export const RETRY_DELAYS_MS = [2_000, 3_000, 5_000, 8_000];

let state: 'ok' | 'waking' | 'unreachable' = 'ok';
const listeners = new Set<() => void>();

function setState(next: typeof state, detail?: string): void {
  if (state === next) return;
  state = next;
  if (next === 'unreachable') {
    console.warn(
      `[dataSource] Backend unreachable${detail ? ` (${detail})` : ''} — the app is falling back to sample data, not real schemes.`,
    );
  } else if (next === 'waking') {
    console.info('[dataSource] Backend not answering yet (probably waking up) — retrying.');
  } else {
    console.info('[dataSource] Backend reachable — showing real data.');
  }
  listeners.forEach((l) => l());
}

function isApiRequest(url: string | undefined): boolean {
  return !!url && url.includes('/api/');
}

type RetryConfig = InternalAxiosRequestConfig & { __wakeStartedAt?: number; __wakeAttempt?: number };

/** Overridable in tests so they don't have to wait real seconds. */
export const wakeTiming = {
  now: () => Date.now(),
  sleep: (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
};

axios.interceptors.response.use(
  (response) => {
    if (isApiRequest(response.config.url)) {
      const contentType = String(response.headers?.['content-type'] ?? '');
      if (contentType.includes('text/html')) setState('unreachable', 'got HTML instead of JSON');
      else setState('ok');
    }
    return response;
  },
  async (error: AxiosError) => {
    const config = error?.config as RetryConfig | undefined;
    if (!config || !isApiRequest(config.url)) return Promise.reject(error);

    const status = error.response?.status;
    const serverDown = status === undefined || status >= 500;
    if (!serverDown) {
      setState('ok'); // a 4xx is the backend answering
      return Promise.reject(error);
    }
    if (axios.isCancel(error)) return Promise.reject(error);

    const method = (config.method ?? 'get').toLowerCase();
    const startedAt = config.__wakeStartedAt ?? wakeTiming.now();
    const attempt = config.__wakeAttempt ?? 0;
    if (method === 'get' && wakeTiming.now() - startedAt < WAKE_WINDOW_MS) {
      setState('waking');
      await wakeTiming.sleep(RETRY_DELAYS_MS[Math.min(attempt, RETRY_DELAYS_MS.length - 1)]);
      config.__wakeStartedAt = startedAt;
      config.__wakeAttempt = attempt + 1;
      return axios.request(config);
    }
    setState('unreachable', status ? `HTTP ${status}` : error.message);
    return Promise.reject(error);
  },
);

function getSnapshot(): DataSource {
  if (isMockMode) return 'mock-mode';
  if (state === 'waking') return 'waking';
  return state === 'unreachable' ? 'backend-unreachable' : 'real';
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useDataSource(): DataSource {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/** The current state, outside React. */
export function currentDataSource(): DataSource {
  return getSnapshot();
}

/** Tests only: back to the starting state. */
export function resetDataSourceForTests(): void {
  state = 'ok';
}
