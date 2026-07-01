/**
 * Types mirror the K cha khabar public API (v1).
 * https://kchakhabar.com/api/v1/today.json
 *
 * The API documents that new optional fields may be added without notice, so
 * every interface here is intentionally permissive — treat unknown keys as
 * additive and never assume a field is non-null unless the docs promise it.
 */

export interface Source {
  publisher: string;
  publisher_slug: string;
  url: string;
  /** Always non-null inside the sources[] array (only image-bearing sources are returned). */
  image_url: string;
}

export interface Story {
  /** Stable opaque id, encoded as a string to avoid JS precision loss. */
  id: string;
  slug: string;
  /** Canonical cluster URL on kchakhabar.com (carries UTM params — keep as-is). */
  url: string;
  topic_en: string;
  topic_ne: string | null;
  summary_en: string | null;
  summary_ne: string | null;
  /** Total backing articles across all publishers; usually > sources.length (capped at 3). */
  source_count: number;
  first_reported: string | null;
  updated_at: string;
  /** Up to 3 image-bearing sources, trusted-first then earliest-published. May be empty. */
  sources: Source[];
}

export interface TodayResponse {
  /** ISO 8601 server render time — good for freshness checks. */
  generated_at: string;
  /** Present only on channel feeds (/today/<channel>.json). */
  channel?: string;
  story_count: number;
  stories: Story[];
}

export type ChannelSlug = 'finance' | 'international';

/** Logical feeds the app can request. `today` is the bare homepage feed. */
export type FeedKey = 'today' | ChannelSlug;
