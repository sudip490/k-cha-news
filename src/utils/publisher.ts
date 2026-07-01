/** Small helpers for rendering publishers without any backend support. */

/** Deterministic accent color for a publisher chip/avatar from its slug. */
const CHIP_COLORS = [
  '#C8102E',
  '#1A7F4B',
  '#2563EB',
  '#B7791F',
  '#7C3AED',
  '#0E7490',
  '#BE185D',
  '#4D7C0F',
];

export function colorForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return CHIP_COLORS[hash % CHIP_COLORS.length];
}

/** Two-letter initials from a display name ("OnlineKhabar" -> "ON"). */
export function initials(name: string): string {
  const cleaned = name.replace(/\(.*?\)/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/** Bare hostname for display ("https://www.setopati.com/x" -> "setopati.com"). */
export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
