import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { useTheme } from '@/theme/ThemeContext';
import { colorForSlug, initials } from '@/utils/publisher';

interface Props {
  name: string;
  slug: string;
  size?: number;
  /** Color of the ring around the avatar (usually the surface it sits on). */
  ring?: string;
}

/** Colored initials chip used as a publisher mark when no logo is available. */
export function PublisherAvatar({ name, slug, size = 24, ring }: Props) {
  const theme = useTheme();
  const bg = colorForSlug(slug);

  return (
    <View
      style={[
        styles.root,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderColor: ring ?? theme.colors.card,
        },
      ]}
    >
      <AppText
        weight="bold"
        lang="en"
        style={[styles.label, { fontSize: size * 0.4 }]}
      >
        {initials(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  label: {
    color: '#FFFFFF',
    includeFontPadding: false,
  },
});
