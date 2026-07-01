import { useIsFocused } from '@react-navigation/native';
import { useFocusEffect, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  View,
  type ViewToken,
} from 'react-native';
import { ApiError } from '@/api/client';
import type { Story } from '@/api/types';
import { StoryReel } from '@/components/StoryReel';
import { EmptyState, ErrorState } from '@/components/StateViews';
import { useFeed } from '@/hooks/useFeed';
import { useSpeech } from '@/hooks/useSpeech';
import { pickSummary, pickTopic, useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';
import { narrationText } from '@/utils/narration';

/** Reels: full-screen, swipeable, auto-narrated news with karaoke highlight. */
export default function ReelsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const isFocused = useIsFocused();
  const { lang } = useLanguage();
  const { data, isLoading, isError, error, refetch } = useFeed('today');
  const { speakingId, speak, stop } = useSpeech();

  const [pageHeight, setPageHeight] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const stories = data?.stories ?? [];
  const activeStory = stories[currentIndex];
  const activeId = activeStory?.id;

  const textFor = useCallback(
    (s: Story) => narrationText(pickTopic(s, lang), pickSummary(s, lang)),
    [lang],
  );

  // Auto-play the reel that's in view (and re-narrate on language change).
  useEffect(() => {
    if (!isFocused || !activeStory || pageHeight === 0) return;
    speak(activeStory.id, textFor(activeStory), lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, isFocused, lang, pageHeight]);

  // Stop narration when leaving the tab.
  useFocusEffect(useCallback(() => () => stop(), [stop]));

  const togglePlay = useCallback(
    (s: Story) => {
      if (speakingId === s.id) stop();
      else speak(s.id, textFor(s), lang);
    },
    [speakingId, stop, speak, textFor, lang],
  );

  const openFull = useCallback(
    (s: Story) => {
      stop();
      router.push({ pathname: '/story/[id]', params: { id: s.id } });
    },
    [router, stop],
  );

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 80 }).current;
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const first = viewableItems[0];
      if (first?.index != null) setCurrentIndex(first.index);
    },
  ).current;

  const renderItem = useCallback(
    ({ item, index }: { item: Story; index: number }) => (
      <StoryReel
        story={item}
        index={index}
        total={stories.length}
        height={pageHeight}
        speaking={speakingId === item.id}
        lang={lang}
        onTogglePlay={() => togglePlay(item)}
        onOpenFull={openFull}
      />
    ),
    [pageHeight, speakingId, lang, togglePlay, openFull, stories.length],
  );

  return (
    <View
      style={styles.fill}
      onLayout={(e) => setPageHeight(e.nativeEvent.layout.height)}
    >
      <StatusBar style="light" />

      {isLoading && !data ? (
        <View style={[styles.center, { backgroundColor: '#000' }]}>
          <ActivityIndicator color={theme.colors.brand} size="large" />
        </View>
      ) : isError && !data ? (
        <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
          <ErrorState
            message={error instanceof ApiError ? error.message : ''}
            onRetry={refetch}
          />
        </View>
      ) : stories.length === 0 ? (
        <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
          <EmptyState />
        </View>
      ) : pageHeight > 0 ? (
        <FlatList
          data={stories}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          pagingEnabled
          snapToInterval={pageHeight}
          snapToAlignment="start"
          decelerationRate="fast"
          showsVerticalScrollIndicator={false}
          getItemLayout={(_, index) => ({
            length: pageHeight,
            offset: pageHeight * index,
            index,
          })}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          windowSize={3}
          maxToRenderPerBatch={2}
          initialNumToRender={1}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
