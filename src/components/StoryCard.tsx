import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { Story } from '@/api/types';
import { pickSummary, pickTopic, useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';
import { cardShadow } from '@/theme/shadow';
import { relativeTime } from '@/utils/time';
import { AppText } from './AppText';
import { SourceAvatars } from './SourceAvatars';
import { SourceCountBadge } from './SourceCountBadge';
import { StoryImage } from './StoryImage';

interface Props {
  story: Story;
  onPress: (story: Story) => void;
}

/** Standard feed card: headline, summary preview, thumbnail, and source row. */
function StoryCardComponent({ story, onPress }: Props) {
  const theme = useTheme();
  const { lang } = useLanguage();

  const title = pickTopic(story, lang);
  const summary = pickSummary(story, lang);
  const cover = story.sources[0]?.image_url ?? null;
  const time = relativeTime(story.first_reported ?? story.updated_at, lang);

  return (
    <Pressable
      onPress={() => onPress(story)}
      style={({ pressed }) => [
        styles.root,
        cardShadow(theme.colors),
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.xl,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.top}>
        <View style={styles.textCol}>
          <AppText
            weight="bold"
            lang={lang}
            style={[styles.title, { color: theme.colors.text }]}
            numberOfLines={3}
          >
            {title}
          </AppText>
          {!!summary && (
            <AppText
              weight="regular"
              lang={lang}
              style={[styles.summary, { color: theme.colors.textMuted }]}
              numberOfLines={2}
            >
              {summary}
            </AppText>
          )}
        </View>
        <StoryImage uri={cover} style={styles.thumb} radius={theme.radius.lg} />
      </View>

      <View style={styles.footer}>
        <SourceAvatars sources={story.sources} total={story.source_count} />
        <View style={styles.footerRight}>
          {story.sources.length === 0 && (
            <SourceCountBadge count={story.source_count} />
          )}
          {!!time && (
            <View style={styles.timeWrap}>
              <Ionicons
                name="ellipse"
                size={3}
                color={theme.colors.textFaint}
                style={styles.dot}
              />
              <AppText
                weight="medium"
                style={[styles.time, { color: theme.colors.textFaint }]}
              >
                {time}
              </AppText>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

export const StoryCard = React.memo(StoryCardComponent);

const styles = StyleSheet.create({
  root: {
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 12,
  },
  top: {
    flexDirection: 'row',
    gap: 14,
  },
  textCol: {
    flex: 1,
    gap: 6,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16.5,
    lineHeight: 23,
    letterSpacing: -0.2,
  },
  summary: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  thumb: {
    width: 104,
    height: 104,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    opacity: 0.6,
  },
  time: {
    fontSize: 12.5,
  },
});
