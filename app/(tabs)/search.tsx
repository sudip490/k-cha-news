import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  View,
  type ListRenderItem,
} from 'react-native';
import type { Story } from '@/api/types';
import { AppText } from '@/components/AppText';
import { SearchBar } from '@/components/SearchBar';
import { StoryCard } from '@/components/StoryCard';
import { TAB_BAR_SPACE } from '@/components/TabBar';
import { useAllStories } from '@/hooks/useFeed';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/strings';
import { useTheme } from '@/theme/ThemeContext';
import { filterStories } from '@/utils/search';
import { localizeNumber } from '@/utils/time';

/** Centered message block (hint / no-results). */
function Centered({
  icon,
  title,
  body,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body: string;
}) {
  const theme = useTheme();
  return (
    <View style={styles.centered}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
        <Ionicons name={icon} size={32} color={theme.colors.textFaint} />
      </View>
      <AppText weight="bold" style={[styles.title, { color: theme.colors.text }]}>
        {title}
      </AppText>
      <AppText weight="regular" style={[styles.body, { color: theme.colors.textMuted }]}>
        {body}
      </AppText>
    </View>
  );
}

export default function SearchScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, lang } = useLanguage();
  const { stories, isLoading } = useAllStories();
  const [query, setQuery] = useState('');

  const trimmed = query.trim();
  const results = useMemo(
    () => filterStories(stories, trimmed),
    [stories, trimmed],
  );

  const openStory = useCallback(
    (story: Story) => {
      router.push({ pathname: '/story/[id]', params: { id: story.id } });
    },
    [router],
  );

  const renderItem: ListRenderItem<Story> = useCallback(
    ({ item }) => <StoryCard story={item} onPress={openStory} />,
    [openStory],
  );

  const countLabel = useMemo(() => {
    const word = results.length === 1 ? UI.result_one[lang] : UI.result_other[lang];
    return `${localizeNumber(results.length, lang)} ${word}`;
  }, [results.length, lang]);

  const renderEmpty = () => {
    if (!trimmed) {
      return (
        <Centered icon="search-outline" title={t('tabSearch')} body={t('searchHint')} />
      );
    }
    if (isLoading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator color={theme.colors.brand} />
        </View>
      );
    }
    return (
      <Centered
        icon="file-tray-outline"
        title={t('searchNoResults')}
        body={t('searchNoResultsHint')}
      />
    );
  };

  return (
    <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
      <View style={styles.searchWrap}>
        <SearchBar value={query} onChangeText={setQuery} autoFocus={false} />
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          results.length === 0 && styles.contentEmpty,
        ]}
        ListHeaderComponent={
          trimmed && results.length > 0 ? (
            <AppText weight="semibold" style={[styles.count, { color: theme.colors.textMuted }]}>
              {countLabel}
            </AppText>
          ) : null
        }
        ListEmptyComponent={renderEmpty()}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  searchWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: TAB_BAR_SPACE,
  },
  contentEmpty: {
    flexGrow: 1,
  },
  count: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    gap: 10,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
