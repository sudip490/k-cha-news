import type { ViewStyle } from 'react-native';
import type { ThemeColors } from './palette';

/**
 * Card elevation. On light themes this is a soft drop shadow; on dark themes
 * shadows are invisible, so we return none and rely on `cardElevated` tints for
 * depth instead.
 */
export function cardShadow(colors: ThemeColors): ViewStyle {
  return {
    shadowColor: colors.shadow,
    shadowOpacity: colors.shadowOpacity,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: colors.shadowOpacity > 0 ? 3 : 0,
  };
}

export function softShadow(colors: ThemeColors): ViewStyle {
  return {
    shadowColor: colors.shadow,
    shadowOpacity: colors.shadowOpacity * 0.75,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: colors.shadowOpacity > 0 ? 2 : 0,
  };
}
