import { Platform } from 'react-native';

export const COLORS = {
  background: '#FAF8F4',
  primary: '#E76F45',
  primaryDark: '#CE5931',
  primarySoft: '#FDF0EB',
  secondary: '#D9A441',
  secondarySoft: '#FBF4E4',
  text: '#25231F',
  mutedText: '#88847E',
  card: '#FFFFFF',
  accent: '#E9E2D8',
  border: '#ECE6DC',
  surfaceWarm: '#F4EFE7',
  dark: '#1F1D1A',
  veg: '#2D8A56',
  vegSoft: '#EBF7F0',
  nonVeg: '#C84B31',
  nonVegSoft: '#FCEEEB',
  success: '#2D8A56',
  danger: '#C84B31',
  white: '#FFFFFF',
  overlay: 'rgba(31, 29, 26, 0.48)',
  overlayLight: 'rgba(31, 29, 26, 0.22)',
} as const;

export const FONTS = {
  display: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'Playfair Display, Georgia, serif',
  }),
  body: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  }),
  bodyMedium: Platform.select({
    ios: 'System',
    android: 'sans-serif-medium',
    default: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  }),
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

export const SHADOWS = {
  card: Platform.select({
    ios: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
    android: {
      elevation: 3,
    },
    default: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.14,
      shadowRadius: 24,
    },
    android: {
      elevation: 8,
    },
    default: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.14,
      shadowRadius: 24,
    },
  }),
  subtle: Platform.select({
    ios: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
    },
    android: {
      elevation: 1,
    },
    default: {
      shadowColor: '#25231F',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
    },
  }),
};
