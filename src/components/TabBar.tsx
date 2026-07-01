import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import React, { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

/** Vertical room a scroll view should reserve so content clears the floating bar. */
export const TAB_BAR_SPACE = 116;

const BAR_HEIGHT = 64;
const SIDE_MARGIN = 14;

/** Routes shown in the bottom bar. Search & Settings live in the top bar instead. */
const HIDDEN = new Set(['search', 'settings']);

/**
 * Floating frosted-glass navigation. Content scrolls under a translucent,
 * blurred bar; a brand-tinted highlight springs between tabs behind the active
 * icon. Only the primary content tabs appear here.
 */
export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const theme = useTheme();
  const dark = theme.scheme === 'dark';
  const insets = useSafeAreaInsets();
  const [rowWidth, setRowWidth] = useState(0);

  const routes = state.routes.filter((r) => !HIDDEN.has(r.name));
  const activeKey = state.routes[state.index]?.key;
  const activeIndex = routes.findIndex((r) => r.key === activeKey);

  const count = routes.length;
  const itemWidth = rowWidth > 0 ? rowWidth / count : 0;

  const pos = useSharedValue(Math.max(0, activeIndex));
  const pop = useSharedValue(1);

  useEffect(() => {
    if (activeIndex < 0) return;
    pos.value = withSpring(activeIndex, { damping: 16, stiffness: 140, mass: 0.7 });
    pop.value = withSequence(
      withTiming(0.9, { duration: 80 }),
      withSpring(1, { damping: 9, stiffness: 160 }),
    );
  }, [activeIndex, pop, pos]);

  const highlightStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pos.value * itemWidth + 6 }, { scale: pop.value }],
    opacity: itemWidth > 0 && activeIndex >= 0 ? 1 : 0,
  }));

  const onLayout = (e: LayoutChangeEvent) => setRowWidth(e.nativeEvent.layout.width);

  // More opaque than before so the bar reads clearly over busy images.
  const glass = dark ? 'rgba(20,22,27,0.86)' : 'rgba(255,255,255,0.92)';
  const border = dark ? 'rgba(255,255,255,0.14)' : 'rgba(15,20,25,0.10)';
  const highlight = dark ? 'rgba(255,77,103,0.22)' : 'rgba(200,16,46,0.12)';

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrap,
        { bottom: insets.bottom || 12, shadowColor: '#000', shadowOpacity: dark ? 0.5 : 0.18 },
      ]}
    >
      <View style={[styles.capsule, { borderColor: border }]}>
        <BlurView
          intensity={dark ? 30 : 50}
          tint={dark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: glass }]} />

        <View style={styles.row} onLayout={onLayout}>
          {itemWidth > 0 && (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.highlight,
                { width: itemWidth - 12, backgroundColor: highlight, shadowColor: theme.colors.brand },
                highlightStyle,
              ]}
            />
          )}

          {routes.map((route) => {
            const { options } = descriptors[route.key];
            const focused = route.key === activeKey;
            const rawLabel = options.tabBarLabel ?? options.title ?? route.name;
            const label = typeof rawLabel === 'string' ? rawLabel : route.name;
            const color = focused ? theme.colors.brand : theme.colors.textFaint;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
            };
            const onLongPress = () =>
              navigation.emit({ type: 'tabLongPress', target: route.key });

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.cell}
                accessibilityRole="button"
                accessibilityState={{ selected: focused }}
                accessibilityLabel={label}
              >
                {options.tabBarIcon?.({ focused, color, size: 24 })}
                <AppText
                  weight={focused ? 'bold' : 'medium'}
                  style={[styles.label, { color }]}
                  numberOfLines={1}
                >
                  {label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: SIDE_MARGIN,
    right: SIDE_MARGIN,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 16,
  },
  capsule: {
    height: BAR_HEIGHT,
    borderRadius: 26,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    height: '100%',
  },
  highlight: {
    position: 'absolute',
    left: 0,
    height: 46,
    top: (BAR_HEIGHT - 46) / 2,
    borderRadius: 16,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  label: {
    fontSize: 11.5,
    letterSpacing: -0.1,
  },
});
