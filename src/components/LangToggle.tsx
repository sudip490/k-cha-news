import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/i18n/strings';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

const OPTIONS: { value: Lang; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'ne', label: 'ने' },
];

/** Compact two-state language switch for screen headers. */
export function LangToggle() {
  const theme = useTheme();
  const { lang, setLang } = useLanguage();

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: theme.colors.surfaceAlt, borderColor: theme.colors.border },
      ]}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => setLang(opt.value)}
            style={[styles.option, active && { backgroundColor: theme.colors.brand }]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <AppText
              weight="bold"
              style={[
                styles.label,
                { color: active ? theme.colors.onBrand : theme.colors.textMuted },
              ]}
            >
              {opt.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    borderRadius: 999,
    borderWidth: 1,
    padding: 3,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    minWidth: 40,
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
  },
});
