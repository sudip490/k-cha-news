import { Image, type ImageStyle } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  uri?: string | null;
  /** Layout style (width/height/position). Compatible with both Image and View. */
  style?: StyleProp<ImageStyle>;
  /** Rounded corner radius applied to the image and the fallback. */
  radius?: number;
}

const BLURHASH = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

/**
 * Image with graceful fallback. The API warns that some publishers block
 * hotlinking from unknown referers, so on load error (or when no image exists)
 * we render a branded placeholder instead of a broken-image box.
 */
export function StoryImage({ uri, style, radius = 0 }: Props) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);

  const showFallback = !uri || failed;

  if (showFallback) {
    return (
      <View
        style={[
          styles.fallback,
          { backgroundColor: theme.colors.surfaceAlt, borderRadius: radius },
          style as StyleProp<ViewStyle>,
        ]}
      >
        <Ionicons
          name="newspaper-outline"
          size={28}
          color={theme.colors.textFaint}
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={[{ borderRadius: radius }, style]}
      contentFit="cover"
      transition={220}
      placeholder={{ blurhash: BLURHASH }}
      cachePolicy="memory-disk"
      onError={() => setFailed(true)}
      recyclingKey={uri}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
