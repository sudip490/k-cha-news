import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { UI } from '@/i18n/strings';
import { useTheme } from '@/theme/ThemeContext';
import { localizeNumber } from '@/utils/time';
import { AppText } from './AppText';

interface Props {
  count: number;
  /** "solid" renders light-on-dark for image overlays. */
  variant?: 'soft' | 'solid';
}

/** "4 sources" pill — communicates how widely a story is covered. */
export function SourceCountBadge({ count, variant = 'soft' }: Props) {
  const theme = useTheme();
  const { lang } = useLanguage();

  const label = count === 1 ? UI.source_one[lang] : UI.source_other[lang];

  const solid = variant === 'solid';
  const bg = solid ? 'rgba(255,255,255,0.18)' : theme.colors.brandSoft;
  const fg = solid ? '#FFFFFF' : theme.colors.brand;

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: bg, borderColor: solid ? 'rgba(255,255,255,0.25)' : theme.colors.brandBorder },
      ]}
    >
      <Ionicons name="layers" size={11} color={fg} />
      <AppText weight="semibold" style={[styles.text, { color: fg }]}>
        {localizeNumber(count, lang)} {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  text: {
    fontSize: 11.5,
  },
});
