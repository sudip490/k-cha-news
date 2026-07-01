import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

interface ErrorProps {
  message?: string;
  onRetry: () => void;
}

/** Centered error state with a retry button. */
export function ErrorState({ message, onRetry }: ErrorProps) {
  const theme = useTheme();
  const { t } = useLanguage();

  return (
    <View style={styles.root}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.brandSoft }]}>
        <Ionicons name="cloud-offline-outline" size={34} color={theme.colors.brand} />
      </View>
      <AppText weight="bold" style={[styles.title, { color: theme.colors.text }]}>
        {t('somethingWrong')}
      </AppText>
      <AppText weight="regular" lang={undefined} style={[styles.body, { color: theme.colors.textMuted }]}>
        {message ?? ''}
      </AppText>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.colors.brand, opacity: pressed ? 0.85 : 1 },
        ]}
        accessibilityRole="button"
      >
        <Ionicons name="refresh" size={18} color={theme.colors.onBrand} />
        <AppText weight="bold" style={[styles.buttonText, { color: theme.colors.onBrand }]}>
          {t('retry')}
        </AppText>
      </Pressable>
    </View>
  );
}

/** Centered empty state (feed legitimately returned zero stories). */
export function EmptyState() {
  const theme = useTheme();
  const { t } = useLanguage();

  return (
    <View style={styles.root}>
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceAlt }]}>
        <Ionicons name="newspaper-outline" size={34} color={theme.colors.textFaint} />
      </View>
      <AppText weight="bold" style={[styles.title, { color: theme.colors.text }]}>
        {t('noStories')}
      </AppText>
      <AppText weight="regular" style={[styles.body, { color: theme.colors.textMuted }]}>
        {t('noStoriesHint')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 80,
    gap: 12,
  },
  iconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    textAlign: 'center',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 8,
  },
  buttonText: {
    fontSize: 15,
  },
});
