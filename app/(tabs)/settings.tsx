import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SITE_URL } from '@/api/client';
import { AppText } from '@/components/AppText';
import { TAB_BAR_SPACE } from '@/components/TabBar';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/i18n/strings';
import { useTheme, useThemeMode, type ThemeMode } from '@/theme/ThemeContext';
import { cardShadow } from '@/theme/shadow';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View style={styles.section}>
      <AppText weight="bold" style={[styles.sectionTitle, { color: theme.colors.textMuted }]}>
        {title.toUpperCase()}
      </AppText>
      <View
        style={[
          styles.card,
          cardShadow(theme.colors),
          {
            backgroundColor: theme.colors.card,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.lg,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

function OptionRow({
  label,
  selected,
  onPress,
  divider,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  divider: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        divider && { borderBottomColor: theme.colors.border, borderBottomWidth: StyleSheet.hairlineWidth },
        pressed && { backgroundColor: theme.colors.surfaceAlt },
      ]}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <AppText weight="medium" style={[styles.rowLabel, { color: theme.colors.text }]}>
        {label}
      </AppText>
      {selected && <Ionicons name="checkmark-circle" size={22} color={theme.colors.brand} />}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const theme = useTheme();
  const { t, lang, setLang } = useLanguage();
  const { mode, setMode } = useThemeMode();

  const themeOptions: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: t('themeSystem') },
    { value: 'light', label: t('themeLight') },
    { value: 'dark', label: t('themeDark') },
  ];

  const langOptions: { value: Lang; label: string }[] = [
    { value: 'en', label: t('langEnglish') },
    { value: 'ne', label: t('langNepali') },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Section title={t('appearance')}>
        {themeOptions.map((opt, i) => (
          <OptionRow
            key={opt.value}
            label={opt.label}
            selected={mode === opt.value}
            onPress={() => setMode(opt.value)}
            divider={i < themeOptions.length - 1}
          />
        ))}
      </Section>

      <Section title={t('language')}>
        {langOptions.map((opt, i) => (
          <OptionRow
            key={opt.value}
            label={opt.label}
            selected={lang === opt.value}
            onPress={() => setLang(opt.value)}
            divider={i < langOptions.length - 1}
          />
        ))}
      </Section>

      <Section title={t('about')}>
        <View style={styles.aboutBody}>
          <AppText weight="regular" lang={lang} style={[styles.aboutText, { color: theme.colors.textMuted }]}>
            {t('aboutBody')}
          </AppText>
        </View>
        <Pressable
          onPress={() => WebBrowser.openBrowserAsync(SITE_URL)}
          style={({ pressed }) => [
            styles.row,
            { borderTopColor: theme.colors.border, borderTopWidth: StyleSheet.hairlineWidth },
            pressed && { backgroundColor: theme.colors.surfaceAlt },
          ]}
          accessibilityRole="link"
        >
          <AppText weight="semibold" style={[styles.rowLabel, { color: theme.colors.brand }]}>
            {t('visitWebsite')}
          </AppText>
          <Ionicons name="open-outline" size={18} color={theme.colors.brand} />
        </Pressable>
      </Section>

      <AppText weight="regular" lang={lang} style={[styles.footer, { color: theme.colors.textFaint }]}>
        {t('dataNote')}
      </AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: TAB_BAR_SPACE,
    gap: 22,
  },
  section: {
    gap: 9,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 0.6,
    paddingHorizontal: 4,
  },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowLabel: {
    fontSize: 15.5,
  },
  aboutBody: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
