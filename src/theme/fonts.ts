/**
 * Bilingual typography. Latin text renders in Inter; Devanagari renders in
 * Noto Sans Devanagari — two families chosen to harmonize so English and
 * Nepali feel like one typeface. AppText picks the right family per string.
 *
 * Android does NOT synthesize weights from `fontWeight` for custom fonts, so we
 * map each logical weight to its own family name.
 */

export type FontWeightName = 'regular' | 'medium' | 'semibold' | 'bold' | 'heavy';

const LATIN: Record<FontWeightName, string> = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  heavy: 'Inter_800ExtraBold',
};

const DEVA: Record<FontWeightName, string> = {
  regular: 'NotoSansDevanagari_400Regular',
  medium: 'NotoSansDevanagari_500Medium',
  semibold: 'NotoSansDevanagari_600SemiBold',
  bold: 'NotoSansDevanagari_700Bold',
  // Noto Sans Devanagari tops out lighter visually; reuse bold for "heavy".
  heavy: 'NotoSansDevanagari_700Bold',
};

const DEVANAGARI_RE = /[ऀ-ॿ]/;

export function hasDevanagari(s: string): boolean {
  return DEVANAGARI_RE.test(s);
}

/**
 * Resolve a font family for a piece of text. If `lang` is given it wins;
 * otherwise we sniff the string for Devanagari characters.
 */
export function fontFamilyFor(
  text: string | undefined,
  weight: FontWeightName,
  lang?: 'en' | 'ne',
): string {
  const deva =
    lang === 'ne' || (lang === undefined && !!text && hasDevanagari(text));
  return (deva ? DEVA : LATIN)[weight];
}

/** Font assets to register with expo-font (passed to useFonts). */
export { LATIN, DEVA };
