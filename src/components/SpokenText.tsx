import React, { useMemo } from 'react';
import { Text, type StyleProp, type TextStyle } from 'react-native';
import type { Lang } from '@/i18n/strings';
import type { FontWeightName } from '@/theme/fonts';
import { tokenizeWithOffsets } from '@/utils/narration';
import { AppText } from './AppText';

interface Props {
  text: string;
  /** Char offset of this block within the full narration string. */
  base: number;
  /** Active spoken char index (from TTS boundary); -1 when idle. */
  active: number;
  weight?: FontWeightName;
  lang?: Lang;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  highlightColor: string;
}

/**
 * Renders text that highlights the word currently being spoken (karaoke style).
 * The outer AppText fixes the font for the whole block; the active word is a
 * nested Text that only overrides color, so it inherits the same typeface.
 */
export function SpokenText({
  text,
  base,
  active,
  weight,
  lang,
  style,
  numberOfLines,
  highlightColor,
}: Props) {
  const tokens = useMemo(() => tokenizeWithOffsets(text, base), [text, base]);

  return (
    <AppText weight={weight} lang={lang} style={style} numberOfLines={numberOfLines}>
      {tokens.map((tk, i) =>
        tk.isWord && active >= tk.start && active < tk.end ? (
          <Text key={i} style={{ color: highlightColor }}>
            {tk.text}
          </Text>
        ) : (
          tk.text
        ),
      )}
    </AppText>
  );
}
