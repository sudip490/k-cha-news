import React, { useEffect } from 'react';
import { StyleSheet, View, type DimensionValue } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeContext';

interface BoxProps {
  width?: DimensionValue;
  height?: number;
  radius?: number;
  style?: object;
}

/** Single shimmering placeholder block. */
export function SkeletonBox({ width = '100%', height = 16, radius = 8, style }: BoxProps) {
  const theme = useTheme();
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, [opacity]);

  const animated = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width, height, borderRadius: radius, backgroundColor: theme.colors.skeleton },
        animated,
        style,
      ]}
    />
  );
}

/** One placeholder card matching StoryCard's layout. */
function SkeletonCard() {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.lg,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.col}>
          <SkeletonBox height={18} width="92%" />
          <SkeletonBox height={18} width="70%" />
          <SkeletonBox height={13} width="100%" style={{ marginTop: 6 }} />
          <SkeletonBox height={13} width="60%" />
        </View>
        <SkeletonBox width={92} height={92} radius={theme.radius.md} />
      </View>
      <SkeletonBox height={22} width="55%" radius={999} style={{ marginTop: 12 }} />
    </View>
  );
}

/** Full-screen loading state shown on first load. */
export function FeedSkeleton() {
  const theme = useTheme();
  return (
    <View style={styles.list}>
      <SkeletonBox height={260} radius={theme.radius.xl} />
      {[0, 1, 2, 3].map((i) => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 14,
  },
  card: {
    borderWidth: 1,
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  col: {
    flex: 1,
    gap: 8,
  },
});
