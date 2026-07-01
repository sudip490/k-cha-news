import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { ApiError } from '@/api/client';
import type { FeedKey, Story } from '@/api/types';
import { useFeed } from '@/hooks/useFeed';
import { useLanguage } from '@/i18n/LanguageContext';
import type { UiKey } from '@/i18n/strings';
import { useTheme } from '@/theme/ThemeContext';
import { formatDate, relativeTime } from '@/utils/time';
import { AppText } from './AppText';
import { FeedSkeleton } from './Skeleton';
import { HeroStoryCard } from './HeroStoryCard';
import { EmptyState, ErrorState } from './StateViews';
import { StoryCard } from './StoryCard';
import { TAB_BAR_SPACE } from './TabBar';

interface Props {
  feed: FeedKey;
  /** i18n key for the big header label (the "briefing" line). */
  briefingKey: UiKey;
  /** Optional intro line under the header (e.g. channel description). */
  subtitle?: string;
}

/**
 * The reusable list rendered by every feed tab. The first story is shown as a
 * hero card; the rest as standard cards. Pull-to-refresh forces a network
 * refetch even within the cache window.
 */
export function FeedView({ feed, briefingKey, subtitle }: Props) {
  const theme = useTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const { data, isLoading, isError, error, refetch } = useFeed(feed);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const openStory = useCallback(
    (story: Story) => {
      router.push({ pathname: '/story/[id]', params: { id: story.id } });
    },
    [router],
  );

  const stories = data?.stories ?? [];
  const [hero, ...rest] = stories;

  const freshness = useMemo(() => {
    if (!data?.generated_at) return '';
    const rel = relativeTime(data.generated_at, lang);
    return rel || t('updatedJustNow');
  }, [data?.generated_at, lang, t]);

  const today = useMemo(() => formatDate(new Date().toISOString(), lang), [lang]);

  const renderItem: ListRenderItem<Story> = useCallback(
    ({ item, index }) => (
      <Animated.View entering={FadeInDown.duration(300).delay(Math.min(index, 6) * 45)}>
        <StoryCard story={item} onPress={openStory} />
      </Animated.View>
    ),
    [openStory],
  );

  // First load — skeletons.
  if (isLoading && !data) {
    return (
      <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
        <FeedSkeleton />
      </View>
    );
  }

  // Hard error with no cached fallback.
  if (isError && !data) {
    const message = error instanceof ApiError ? error.message : t('somethingWrong');
    return (
      <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
        <ErrorState message={message} onRetry={refetch} />
      </View>
    );
  }

  const Header = (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.headerTextCol}>
          <AppText
            weight="medium"
            style={[styles.eyebrow, { color: theme.colors.textFaint }]}
          >
            {today}
          </AppText>
          <AppText
            weight="heavy"
            lang={lang}
            style={[styles.briefing, { color: theme.colors.text }]}
          >
            {t(briefingKey)}
          </AppText>
        </View>
        {!!freshness && (
          <View
            style={[
              styles.freshPill,
              { backgroundColor: theme.colors.surfaceAlt, borderColor: theme.colors.border },
            ]}
          >
            <View style={[styles.liveDot, { backgroundColor: theme.colors.success }]} />
            <AppText
              weight="semibold"
              style={[styles.freshText, { color: theme.colors.textMuted }]}
            >
              {freshness}
            </AppText>
          </View>
        )}
      </View>

      {!!subtitle && (
        <AppText
          weight="regular"
          lang={lang}
          style={[styles.subtitle, { color: theme.colors.textMuted }]}
        >
          {subtitle}
        </AppText>
      )}

      {hero && <HeroStoryCard story={hero} onPress={openStory} label={t('heroLabel')} />}

      {rest.length > 0 && (
        <View style={styles.sectionRow}>
          <AppText
            weight="bold"
            lang={lang}
            style={[styles.sectionTitle, { color: theme.colors.text }]}
          >
            {t('sectionLatest')}
          </AppText>
          <View style={[styles.sectionRule, { backgroundColor: theme.colors.border }]} />
        </View>
      )}
    </View>
  );

  return (
    <Animated.FlatList<Story>
      entering={FadeIn.duration(250)}
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      data={rest}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={stories.length > 0 ? Header : null}
      ListEmptyComponent={<EmptyState />}
      ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.colors.brand}
          colors={[theme.colors.brand]}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: {
    padding: 16,
    paddingBottom: TAB_BAR_SPACE,
    flexGrow: 1,
  },
  header: {
    gap: 11,
    marginBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerTextCol: {
    flex: 1,
    gap: 1,
  },
  eyebrow: {
    fontSize: 11.5,
    letterSpacing: 0.3,
  },
  briefing: {
    fontSize: 20,
    letterSpacing: -0.4,
  },
  freshPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  freshText: {
    fontSize: 11.5,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    marginTop: -6,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    letterSpacing: -0.2,
  },
  sectionRule: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
});
