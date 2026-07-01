import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Source } from '@/api/types';
import { useTheme } from '@/theme/ThemeContext';
import { hostname } from '@/utils/publisher';
import { AppText } from './AppText';
import { StoryImage } from './StoryImage';

/** A single contributing publisher; opens the original article in-app. */
export function SourceListItem({ source }: { source: Source }) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={() => WebBrowser.openBrowserAsync(source.url)}
      style={({ pressed }) => [
        styles.root,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.lg,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
      accessibilityRole="link"
      accessibilityLabel={source.publisher}
    >
      <StoryImage uri={source.image_url} style={styles.thumb} radius={theme.radius.md} />
      <View style={styles.text}>
        <AppText
          weight="semibold"
          style={[styles.publisher, { color: theme.colors.text }]}
          numberOfLines={1}
        >
          {source.publisher}
        </AppText>
        <AppText
          weight="regular"
          lang="en"
          style={[styles.host, { color: theme.colors.textFaint }]}
          numberOfLines={1}
        >
          {hostname(source.url)}
        </AppText>
      </View>
      <Ionicons name="open-outline" size={20} color={theme.colors.textFaint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  thumb: {
    width: 54,
    height: 54,
  },
  text: {
    flex: 1,
    gap: 3,
  },
  publisher: {
    fontSize: 15,
  },
  host: {
    fontSize: 12.5,
  },
});
