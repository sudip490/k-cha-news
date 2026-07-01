import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useLanguage } from '@/i18n/LanguageContext';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  autoFocus?: boolean;
}

/** Rounded search input with a leading icon and a clear button. */
export function SearchBar({ value, onChangeText, autoFocus }: Props) {
  const theme = useTheme();
  const { t, lang } = useLanguage();

  const inputFont =
    lang === 'ne' ? 'NotoSansDevanagari_400Regular' : 'Inter_400Regular';

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: theme.colors.surfaceAlt, borderColor: theme.colors.border },
      ]}
    >
      <Ionicons name="search" size={18} color={theme.colors.textFaint} />
      <TextInput
        style={[styles.input, { color: theme.colors.text, fontFamily: inputFont }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={t('searchPlaceholder')}
        placeholderTextColor={theme.colors.textFaint}
        autoFocus={autoFocus}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        clearButtonMode="never"
        accessibilityLabel={t('searchPlaceholder')}
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={t('searchClear')}
        >
          <Ionicons name="close-circle" size={18} color={theme.colors.textFaint} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 15.5,
    padding: 0,
    includeFontPadding: false,
  },
});
