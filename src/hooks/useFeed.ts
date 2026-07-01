import { useQuery } from '@tanstack/react-query';
import { DEFAULT_LIMIT, fetchFeed } from '@/api/client';
import type { FeedKey, Story, TodayResponse } from '@/api/types';

export const feedKeys = {
  all: ['feed'] as const,
  feed: (feed: FeedKey, limit: number) => ['feed', feed, limit] as const,
};

/** Fetch a feed (today / finance / international) with shared caching policy. */
export function useFeed(feed: FeedKey, limit: number = DEFAULT_LIMIT) {
  return useQuery<TodayResponse>({
    queryKey: feedKeys.feed(feed, limit),
    queryFn: ({ signal }) => fetchFeed(feed, limit, signal),
  });
}

export interface AggregatedStories {
  stories: Story[];
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * Merge today + both channels into a single deduped list (by id), preserving
 * the homepage's ranking first. Used by search, which the v1 API doesn't
 * support server-side — so we filter over everything we've already fetched.
 */
export function useAllStories(): AggregatedStories {
  const today = useFeed('today');
  const finance = useFeed('finance');
  const international = useFeed('international');
  const queries = [today, finance, international];

  const seen = new Set<string>();
  const stories: Story[] = [];
  for (const q of queries) {
    for (const s of q.data?.stories ?? []) {
      if (seen.has(s.id)) continue;
      seen.add(s.id);
      stories.push(s);
    }
  }

  return {
    stories,
    isLoading: stories.length === 0 && queries.some((q) => q.isLoading),
    isError: stories.length === 0 && queries.every((q) => q.isError),
    refetch: () => queries.forEach((q) => q.refetch()),
  };
}

export interface StoryLookup {
  story: Story | undefined;
  /** True while feeds are loading and the story hasn't surfaced yet. */
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}

/**
 * Resolve a single story by id from whatever feeds are cached. The v1 API has
 * no single-story lookup, so the detail screen reuses cluster data already
 * loaded for the lists. On a cold start / deep link the feeds are fetched here
 * and we report loading/error until the story surfaces (or all feeds settle).
 */
export function useStoryById(id: string | undefined): StoryLookup {
  const today = useFeed('today');
  const finance = useFeed('finance');
  const international = useFeed('international');
  const queries = [today, finance, international];

  let story: Story | undefined;
  if (id) {
    for (const q of queries) {
      const found = q.data?.stories.find((s) => s.id === id);
      if (found) {
        story = found;
        break;
      }
    }
  }

  const refetch = () => queries.forEach((q) => q.refetch());

  return {
    story,
    isLoading: !story && queries.some((q) => q.isLoading),
    isError: !story && queries.every((q) => q.isError),
    refetch,
  };
}
