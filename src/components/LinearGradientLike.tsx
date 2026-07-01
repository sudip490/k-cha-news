import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet } from 'react-native';

/** Bottom-up dark scrim so overlaid white text stays legible on any image. */
export function LinearGradientLike({ radius = 0 }: { radius?: number }) {
  return (
    <LinearGradient
      colors={['transparent', 'rgba(0,0,0,0.15)', 'rgba(0,0,0,0.85)']}
      locations={[0, 0.45, 1]}
      style={[StyleSheet.absoluteFillObject, { borderRadius: radius }]}
      pointerEvents="none"
    />
  );
}
