import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { Source } from '@/api/types';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';
import { PublisherAvatar } from './PublisherAvatar';

interface Props {
  sources: Source[];
  /** Total publishers covering the story (source_count). */
  total: number;
  size?: number;
}

/** Overlapping publisher avatars + "Setopati +3" style caption. */
export function SourceAvatars({ sources, total, size = 20 }: Props) {
  const theme = useTheme();
  if (sources.length === 0) return null;

  const shown = sources.slice(0, 3);
  const lead = sources[0]?.publisher ?? '';
  const extra = Math.max(0, total - 1);

  return (
    <View style={styles.root}>
      <View style={styles.stack}>
        {shown.map((s, i) => (
          <View
            key={s.publisher_slug + i}
            style={{ marginLeft: i === 0 ? 0 : -size * 0.42, zIndex: shown.length - i }}
          >
            <PublisherAvatar
              name={s.publisher}
              slug={s.publisher_slug}
              size={size}
              ring={theme.colors.card}
            />
          </View>
        ))}
      </View>
      <AppText
        weight="medium"
        style={[styles.caption, { color: theme.colors.textMuted }]}
        numberOfLines={1}
      >
        {lead}
        {extra > 0 ? ` +${extra}` : ''}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  stack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  caption: {
    fontSize: 12.5,
    flexShrink: 1,
  },
});
