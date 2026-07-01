import { QueryClient } from '@tanstack/react-query';

/**
 * The API is CDN-cached for 5 minutes (max-age=300) with a 10-minute
 * stale-while-revalidate window, and the docs ask clients not to poll faster
 * than once per minute. We mirror that contract here:
 *
 *  - staleTime 5m   → React Query won't refetch within the freshness window.
 *  - gcTime 30m     → keep feeds warm so tab switches are instant.
 *  - no refetchInterval → we refetch on focus / pull-to-refresh, not on a timer.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 2,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
  },
});
