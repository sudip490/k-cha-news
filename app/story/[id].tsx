import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/AppText';
import { LinearGradientLike } from '@/components/LinearGradientLike';
import { SourceCountBadge } from '@/components/SourceCountBadge';
import { SourceListItem } from '@/components/SourceListItem';
import { StoryCard } from '@/components/StoryCard';
import { StoryImage } from '@/components/StoryImage';
import { ErrorState } from '@/components/StateViews';
import { useAllStories, useStoryById } from '@/hooks/useFeed';
import { pickSummary, pickTopic, useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/i18n/strings';
import type { Story } from '@/api/types';
import { useTheme } from '@/theme/ThemeContext';
import { formatDate, localizeNumber } from '@/utils/time';

const HERO_HEIGHT = 360;

/** Circular control button that sits on the content surface (near the title). */
function RoundButton({
  name,
  onPress,
  accessibilityLabel,
}: {
  name: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  accessibilityLabel: string;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.roundBtn,
        {
          backgroundColor: theme.colors.surfaceAlt,
          borderColor: theme.colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <Ionicons name={name} size={20} color={theme.colors.text} />
    </Pressable>
  );
}

export default function StoryDetailScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, lang } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { story, isLoading, isError, refetch } = useStoryById(id);
  const { stories: allStories } = useAllStories();

  const goBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, [router]);

  const openStory = useCallback(
    (s: Story) => router.push({ pathname: '/story/[id]', params: { id: s.id } }),
    [router],
  );

  const onShare = useCallback(() => {
    if (!story) return;
    Share.share({
      message: `${pickTopic(story, lang)}\n\n${story.url}`,
      url: story.url,
      title: pickTopic(story, lang),
    }).catch(() => {});
  }, [story, lang]);

  const openCluster = useCallback(() => {
    if (story) WebBrowser.openBrowserAsync(story.url);
  }, [story]);

  // A small floating back button for the loading / error states (no image there).
  const floatingBack = (
    <Pressable
      onPress={goBack}
      hitSlop={8}
      style={[styles.floatingBack, { top: insets.top + 8 }]}
      accessibilityRole="button"
      accessibilityLabel="Back"
    >
      <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
    </Pressable>
  );

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
        {floatingBack}
        <ActivityIndicator color={theme.colors.brand} size="large" />
      </View>
    );
  }

  if (!story) {
    return (
      <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
        {floatingBack}
        <ErrorState
          message={isError ? t('somethingWrong') : t('noStories')}
          onRetry={refetch}
        />
      </View>
    );
  }

  const title = pickTopic(story, lang);
  const summary = pickSummary(story, lang);
  const altLang: Lang = lang === 'en' ? 'ne' : 'en';
  const altTitle = pickTopic(story, altLang);
  const altSummary = pickSummary(story, altLang);
  const hasAlt = !!altSummary && altSummary !== summary;

  const cover = story.sources[0]?.image_url ?? null;
  const recommended = allStories.filter((s) => s.id !== story.id).slice(0, 6);

  return (
    <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Full-bleed hero — extends to the very top, under the status bar. */}
        <View style={styles.hero}>
          <StoryImage uri={cover} style={StyleSheet.absoluteFill} />
          {/* faint top scrim so the status bar stays legible over the image */}
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'transparent']}
            style={[styles.topScrim, { height: insets.top + 60 }]}
            pointerEvents="none"
          />
          <LinearGradientLike />
          <View style={styles.heroBadges}>
            <SourceCountBadge count={story.source_count} variant="solid" />
          </View>
        </View>

        <View style={styles.body}>
          {/* Share sits next to the title; back is handled by the system gesture. */}
          <View style={styles.controls}>
            <RoundButton
              name="share-outline"
              onPress={onShare}
              accessibilityLabel={t('share')}
            />
          </View>

          <AppText weight="heavy" lang={lang} style={[styles.title, { color: theme.colors.text }]}>
            {title}
          </AppText>

          {!!altTitle && altTitle !== title && (
            <AppText
              weight="semibold"
              lang={altLang}
              style={[styles.altTitle, { color: theme.colors.textMuted }]}
            >
              {altTitle}
            </AppText>
          )}

          {/* Meta */}
          <View style={styles.metaRow}>
            {!!story.first_reported && (
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color={theme.colors.textFaint} />
                <AppText weight="medium" style={[styles.metaText, { color: theme.colors.textFaint }]}>
                  {t('firstReported')}: {formatDate(story.first_reported, lang)}
                </AppText>
              </View>
            )}
            <View style={styles.metaItem}>
              <Ionicons name="refresh-outline" size={14} color={theme.colors.textFaint} />
              <AppText weight="medium" style={[styles.metaText, { color: theme.colors.textFaint }]}>
                {t('lastUpdated')}: {formatDate(story.updated_at, lang)}
              </AppText>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />

          {/* Summary */}
          <AppText weight="regular" lang={lang} style={[styles.summary, { color: theme.colors.text }]}>
            {summary ?? t('noSummary')}
          </AppText>

          {hasAlt && (
            <View
              style={[
                styles.altCard,
                { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.lg },
              ]}
            >
              <AppText weight="bold" style={[styles.altLabel, { color: theme.colors.brand }]}>
                {altLang === 'ne' ? 'नेपालीमा' : 'In English'}
              </AppText>
              <AppText
                weight="regular"
                lang={altLang}
                style={[styles.altSummary, { color: theme.colors.textMuted }]}
              >
                {altSummary}
              </AppText>
            </View>
          )}

          {/* Sources — the publishers backing this story */}
          {story.sources.length > 0 && (
            <View style={styles.sourcesSection}>
              <AppText
                weight="bold"
                lang={lang}
                style={[styles.sectionTitle, { color: theme.colors.text }]}
              >
                {t('sources')} · {localizeNumber(story.source_count, lang)}
              </AppText>
              <View style={styles.sourceList}>
                {story.sources.map((s, i) => (
                  <SourceListItem key={s.publisher_slug + i} source={s} />
                ))}
              </View>
            </View>
          )}

          {/* Recommended other stories — open in-app */}
          {recommended.length > 0 && (
            <View style={styles.recSection}>
              <AppText
                weight="bold"
                lang={lang}
                style={[styles.sectionTitle, { color: theme.colors.text }]}
              >
                {t('recommended')}
              </AppText>
              <View style={styles.recList}>
                {recommended.map((s) => (
                  <StoryCard key={s.id} story={s} onPress={openStory} />
                ))}
              </View>
            </View>
          )}

          {/* Attribution */}
          <Pressable onPress={openCluster} style={styles.creditRow}>
            <AppText weight="medium" lang={lang} style={[styles.credit, { color: theme.colors.textFaint }]}>
              {t('poweredBy')}
            </AppText>
            <Ionicons name="open-outline" size={13} color={theme.colors.textFaint} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  floatingBack: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    height: HERO_HEIGHT,
    backgroundColor: '#000',
    justifyContent: 'flex-end',
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  heroBadges: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    flexDirection: 'row',
  },
  body: {
    padding: 20,
    gap: 14,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  roundBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 27,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  altTitle: {
    fontSize: 17,
    lineHeight: 24,
    marginTop: -6,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    rowGap: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 12.5,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 2,
  },
  summary: {
    fontSize: 16.5,
    lineHeight: 27,
  },
  altCard: {
    padding: 15,
    gap: 7,
  },
  altLabel: {
    fontSize: 12,
    letterSpacing: 0.4,
  },
  altSummary: {
    fontSize: 15,
    lineHeight: 24,
  },
  sourcesSection: {
    gap: 12,
    marginTop: 8,
  },
  sourceList: {
    gap: 10,
  },
  recSection: {
    gap: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    letterSpacing: -0.2,
  },
  recList: {
    gap: 14,
  },
  creditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 16,
  },
  credit: {
    fontSize: 12.5,
  },
});
