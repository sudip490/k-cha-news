import type { FeedKey, TodayResponse } from './types';

export const API_BASE = 'https://kchakhabar.com/api/v1';
export const SITE_URL = 'https://kchakhabar.com';

/** Default page size requested from the API (the API's own default is 24, max 100). */
export const DEFAULT_LIMIT = 40;
export const MAX_LIMIT = 100;

export class ApiError extends Error {
  readonly status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function feedPath(feed: FeedKey): string {
  return feed === 'today' ? 'today.json' : `today/${feed}.json`;
}

export function feedUrl(feed: FeedKey, limit: number = DEFAULT_LIMIT): string {
  const clamped = Math.max(1, Math.min(MAX_LIMIT, Math.round(limit)));
  return `${API_BASE}/${feedPath(feed)}?limit=${clamped}`;
}

/**
 * Fetch one feed. Accepts an AbortSignal so React Query can cancel in-flight
 * requests when a screen unmounts or a query is re-keyed.
 */
export async function fetchFeed(
  feed: FeedKey,
  limit: number = DEFAULT_LIMIT,
  signal?: AbortSignal,
): Promise<TodayResponse> {
  let res: Response;
  try {
    res = await fetch(feedUrl(feed, limit), {
      headers: { Accept: 'application/json' },
      signal,
    });
  } catch (err) {
    // Network failure, DNS, offline, aborted, etc.
    if ((err as Error)?.name === 'AbortError') throw err;
    throw new ApiError(
      'Could not reach K cha khabar. Check your internet connection and try again.',
    );
  }

  if (!res.ok) {
    throw new ApiError(
      `The feed returned an error (HTTP ${res.status}). Please try again shortly.`,
      res.status,
    );
  }

  let data: TodayResponse;
  try {
    data = (await res.json()) as TodayResponse;
  } catch {
    throw new ApiError('The feed returned a response we could not read.');
  }

  if (!data || !Array.isArray(data.stories)) {
    throw new ApiError('The feed returned an unexpected shape.');
  }

  return data;
}
