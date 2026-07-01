import { UI } from '@/i18n/strings';
import type { Lang } from '@/i18n/strings';

const NE_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/** Render a number in Devanagari digits for Nepali, plain ASCII otherwise. */
export function localizeNumber(n: number, lang: Lang): string {
  const s = String(n);
  if (lang !== 'ne') return s;
  return s.replace(/[0-9]/g, (d) => NE_DIGITS[Number(d)]);
}

/**
 * Compact relative time ("3h ago" / "३ घण्टा अघि").
 * Returns an empty string for null/unparseable timestamps so callers can hide
 * the element rather than show "Invalid Date".
 */
export function relativeTime(iso: string | null, lang: Lang): string {
  if (!iso) return '';
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return '';

  const diffMs = Date.now() - then;
  const min = Math.floor(diffMs / 60000);

  if (min < 1) return UI.ago_now[lang];
  if (min < 60) return `${localizeNumber(min, lang)}${UI.ago_min[lang]}`;

  const hr = Math.floor(min / 60);
  if (hr < 24) return `${localizeNumber(hr, lang)}${UI.ago_hr[lang]}`;

  const day = Math.floor(hr / 24);
  return `${localizeNumber(day, lang)}${UI.ago_day[lang]}`;
}

/** Absolute date like "May 15, 2026" (English) or a localized numeric date (Nepali). */
export function formatDate(iso: string | null, lang: Lang): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';

  if (lang === 'ne') {
    const day = localizeNumber(d.getDate(), lang);
    const month = localizeNumber(d.getMonth() + 1, lang);
    const year = localizeNumber(d.getFullYear(), lang);
    return `${year}-${month}-${day}`;
  }

  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
