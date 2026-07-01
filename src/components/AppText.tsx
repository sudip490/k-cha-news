import React from 'react';
import { Text, type TextProps } from 'react-native';
import { fontFamilyFor, type FontWeightName } from '@/theme/fonts';

interface Props extends TextProps {
  /** Logical weight → maps to the correct weighted font family per script. */
  weight?: FontWeightName;
  /** Force a script's font; otherwise it's auto-detected from the text. */
  lang?: 'en' | 'ne';
}

function extractText(children: React.ReactNode): string | undefined {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) {
    const s = children.filter((c) => typeof c === 'string').join('');
    return s || undefined;
  }
  return undefined;
}

/**
 * Drop-in Text replacement that applies the project's bilingual typography.
 * Use `weight` instead of fontWeight; the family is chosen by script so Nepali
 * and English both render in their ideal face.
 */
export function AppText({ weight = 'regular', lang, style, children, ...rest }: Props) {
  const fontFamily = fontFamilyFor(extractText(children), weight, lang);
  return (
    <Text {...rest} style={[{ fontFamily }, style]}>
      {children}
    </Text>
  );
}
