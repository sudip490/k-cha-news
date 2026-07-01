import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Story } from '@/api/types';
import { pickTopic, useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';
import { cardShadow } from '@/theme/shadow';
import { relativeTime } from '@/utils/time';
import { AppText } from './AppText';
import { LinearGradientLike } from './LinearGradientLike';
import { SourceCountBadge } from './SourceCountBadge';
import { StoryImage } from './StoryImage';

interface Props {
  story: Story;
  onPress: (story: Story) => void;
  label: string;
}

/** Large lead card with full-bleed image and overlaid headline. */
export function HeroStoryCard({ story, onPress, label }: Props) {
  const theme = useTheme();
  const { lang } = useLanguage();
  const cover = story.sources[0]?.image_url ?? null;
  const time = relativeTime(story.first_reported ?? story.updated_at, lang);

  return (
    <Pressable
      onPress={() => onPress(story)}
      style={({ pressed }) => [
        styles.root,
        cardShadow(theme.colors),
        { borderRadius: theme.radius.xl, transform: [{ scale: pressed ? 0.99 : 1 }] },
      ]}
      accessibilityRole="button"
      accessibilityLabel={pickTopic(story, lang)}
    >
      <StoryImage uri={cover} style={styles.image} radius={theme.radius.xl} />
      <LinearGradientLike radius={theme.radius.xl} />

      <View style={[styles.chip, { backgroundColor: theme.colors.brand }]}>
        <Ionicons name="flame" size={12} color="#FFFFFF" />
        <AppText weight="bold" lang={lang} style={styles.chipText}>
          {label}
        </AppText>
      </View>

      <View style={styles.content}>
        <View style={styles.badges}>
          <SourceCountBadge count={story.source_count} variant="solid" />
          {!!time && (
            <AppText weight="semibold" style={styles.time}>
              {time}
            </AppText>
          )}
        </View>
        <AppText
          weight="heavy"
          lang={lang}
          style={styles.title}
          numberOfLines={3}
        >
          {pickTopic(story, lang)}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    height: 290,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: '#000',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  chip: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  chipText: {
    color: '#FFFFFF',
    fontSize: 11,
    letterSpacing: 0.6,
  },
  content: {
    padding: 18,
    gap: 11,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  time: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 12.5,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 23,
    lineHeight: 30,
    letterSpacing: -0.3,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
});
