/**
 * Color tokens. Two complete palettes (light / dark) sharing one shape so
 * components can read `theme.colors.X` without caring which scheme is active.
 *
 * Brand color is the K cha khabar crimson, evocative of the Nepali flag and
 * most Nepali newsroom mastheads.
 */

export const BRAND = '#C8102E';
export const BRAND_DARK = '#FF4D67';

export interface ThemeColors {
  brand: string;
  brandSoft: string;
  brandBorder: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  card: string;
  cardElevated: string;
  border: string;
  hairline: string;
  text: string;
  textMuted: string;
  textFaint: string;
  onBrand: string;
  skeleton: string;
  skeletonHighlight: string;
  shadow: string;
  shadowOpacity: number;
  success: string;
  overlay: string;
  tabBar: string;
  tabBarBorder: string;
}

export const lightColors: ThemeColors = {
  brand: BRAND,
  brandSoft: '#FDEAED',
  brandBorder: '#F6C9D1',
  background: '#F5F6F8',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF0F4',
  card: '#FFFFFF',
  cardElevated: '#FFFFFF',
  border: '#EAECF0',
  hairline: '#E3E6EB',
  text: '#0F1419',
  textMuted: '#576070',
  textFaint: '#929AA7',
  onBrand: '#FFFFFF',
  skeleton: '#E7E9ED',
  skeletonHighlight: '#F1F2F5',
  shadow: '#0B1220',
  shadowOpacity: 0.08,
  success: '#15803D',
  overlay: 'rgba(0,0,0,0.45)',
  tabBar: 'rgba(255,255,255,0.96)',
  tabBarBorder: '#EAECF0',
};

export const darkColors: ThemeColors = {
  brand: BRAND_DARK,
  brandSoft: '#2C1419',
  brandBorder: '#48222A',
  background: '#0A0B0D',
  surface: '#141619',
  surfaceAlt: '#1D2025',
  card: '#15171B',
  cardElevated: '#1A1D22',
  border: 'rgba(255,255,255,0.07)',
  hairline: 'rgba(255,255,255,0.08)',
  text: '#F3F5F8',
  textMuted: '#9BA3AE',
  textFaint: '#646B76',
  onBrand: '#FFFFFF',
  skeleton: '#1E2126',
  skeletonHighlight: '#262A30',
  shadow: '#000000',
  shadowOpacity: 0,
  success: '#3DD68C',
  overlay: 'rgba(0,0,0,0.6)',
  tabBar: 'rgba(16,18,21,0.96)',
  tabBarBorder: 'rgba(255,255,255,0.07)',
};
