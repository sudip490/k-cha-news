import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Story } from '@/api/types';
import { pickSummary, pickTopic, useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/i18n/strings';
import { useSpeechHighlight } from '@/hooks/useSpeechHighlight';
import { useTheme } from '@/theme/ThemeContext';
import { relativeTime } from '@/utils/time';
import { narrationText, summaryOffset } from '@/utils/narration';
import { AppText } from './AppText';
import { LangToggle } from './LangToggle';
import { SourceCountBadge } from './SourceCountBadge';
import { SpokenText } from './SpokenText';
import { StoryImage } from './StoryImage';
import { TAB_BAR_SPACE } from './TabBar';

const HIGHLIGHT = '#FFD60A';

interface Props {
  story: Story;
  index: number;
  total: number;
  height: number;
  /** True when this reel's narration is playing. */
  speaking: boolean;
  lang: Lang;
  onTogglePlay: () => void;
  onOpenFull: (story: Story) => void;
}

function StoryReelComponent({
  story,
  index,
  total,
  height,
  speaking,
  lang,
  onTogglePlay,
  onOpenFull,
}: Props) {
  const theme = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  const title = pickTopic(story, lang);
  const summary = pickSummary(story, lang);
  const cover = story.sources[0]?.image_url ?? null;
  const time = relativeTime(story.first_reported ?? story.updated_at, lang);
  const sumBase = summaryOffset(title);

  // Karaoke highlight: advances through the narrated text while speaking.
  const charIndex = useSpeechHighlight(speaking, narrationText(title, summary), lang);

  const onShare = () => {
    Share.share({ message: `${title}\n\n${story.url}`, url: story.url }).catch(() => {});
  };

  return (
    <View style={[styles.root, { height }]}>
      <StoryImage uri={cover} style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'transparent']}
        style={[styles.topScrim, { height: insets.top + 90 }]}
        pointerEvents="none"
      />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0.92)']}
        locations={[0, 0.4, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      {/* Top: progress segments + language */}
      <View style={[styles.top, { paddingTop: insets.top + 10 }]}>
        <View style={styles.segments}>
          {Array.from({ length: Math.min(total, 12) }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.segment,
                { backgroundColor: i <= index ? '#FFFFFF' : 'rgba(255,255,255,0.3)' },
              ]}
            />
          ))}
        </View>
        <View style={styles.topRow}>
          <AppText weight="heavy" style={styles.wordmark}>
            {t('appName')}
          </AppText>
          <LangToggle />
        </View>
      </View>

      {/* Bottom content */}
      <View style={[styles.content, { paddingBottom: TAB_BAR_SPACE + 6 }]}>
        <View style={styles.metaRow}>
          <SourceCountBadge count={story.source_count} variant="solid" />
          {!!time && (
            <AppText weight="semibold" style={styles.time}>
              {time}
            </AppText>
          )}
          {speaking && (
            <View style={styles.liveTag}>
              <Ionicons name="volume-high" size={12} color="#0A0A0A" />
              <AppText weight="bold" lang={lang} style={styles.liveTagText}>
                {t('listen')}
              </AppText>
            </View>
          )}
        </View>

        <SpokenText
          text={title}
          base={0}
          active={speaking ? charIndex : -1}
          weight="heavy"
          lang={lang}
          style={styles.title}
          numberOfLines={4}
          highlightColor={HIGHLIGHT}
        />

        {!!summary && (
          <SpokenText
            text={summary}
            base={sumBase}
            active={speaking ? charIndex : -1}
            weight="regular"
            lang={lang}
            style={styles.summary}
            numberOfLines={5}
            highlightColor={HIGHLIGHT}
          />
        )}

        <View style={styles.actions}>
          <Pressable
            onPress={onTogglePlay}
            style={({ pressed }) => [
              styles.playBtn,
              { backgroundColor: theme.colors.brand, opacity: pressed ? 0.9 : 1 },
            ]}
            accessibilityRole="button"
            accessibilityLabel={speaking ? t('pause') : t('listen')}
          >
            <Ionicons name={speaking ? 'pause' : 'play'} size={22} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() => onOpenFull(story)}
            style={({ pressed }) => [styles.glassBtn, { opacity: pressed ? 0.8 : 1 }]}
            accessibilityRole="button"
            accessibilityLabel={t('fullStory')}
          >
            <Ionicons name="document-text-outline" size={18} color="#FFFFFF" />
            <AppText weight="semibold" lang={lang} style={styles.glassLabel}>
              {t('fullStory')}
            </AppText>
          </Pressable>

          <Pressable
            onPress={onShare}
            style={({ pressed }) => [styles.iconBtn, { opacity: pressed ? 0.8 : 1 }]}
            accessibilityRole="button"
            accessibilityLabel={t('share')}
          >
            <Ionicons name="share-social" size={19} color="#FFFFFF" />
          </Pressable>
        </View>

        {index === 0 && (
          <View style={styles.hint}>
            <Ionicons name="chevron-up" size={14} color="rgba(255,255,255,0.7)" />
            <AppText weight="medium" lang={lang} style={styles.hintText}>
              {t('reelSwipeHint')}
            </AppText>
          </View>
        )}
      </View>
    </View>
  );
}

export const StoryReel = React.memo(StoryReelComponent);

const styles = StyleSheet.create({
  root: {
    width: '100%',
    backgroundColor: '#000',
    justifyContent: 'flex-end',
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  top: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    gap: 12,
  },
  segments: {
    flexDirection: 'row',
    gap: 4,
  },
  segment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: {
    color: '#FFFFFF',
    fontSize: 18,
    letterSpacing: -0.3,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 6,
  },
  content: {
    paddingHorizontal: 18,
    gap: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  time: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: HIGHLIGHT,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  liveTagText: {
    color: '#0A0A0A',
    fontSize: 11,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 32,
    letterSpacing: -0.4,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  summary: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 15.5,
    lineHeight: 23,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  playBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  glassLabel: {
    color: '#FFFFFF',
    fontSize: 14.5,
  },
  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 6,
    opacity: 0.85,
  },
  hintText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12.5,
  },
});
