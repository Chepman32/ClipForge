/**
 * ClipForge Design System - Colors
 * Accessible palette with light/dark variants and semantic colors
 */

export const colors = {
  // Brand colors
  primary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
  },

  // Neutral colors
  neutral: {
    0: '#FFFFFF',
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
    1000: '#000000',
  },

  // Semantic colors
  semantic: {
    success: {
      light: '#10B981',
      dark: '#34D399',
    },
    warning: {
      light: '#F59E0B',
      dark: '#FBBF24',
    },
    error: {
      light: '#EF4444',
      dark: '#F87171',
    },
    info: {
      light: '#3B82F6',
      dark: '#60A5FA',
    },
  },

  // Video editor specific colors
  timeline: {
    background: '#0A0A0A',
    track: '#1A1A1A',
    clip: {
      video: '#2563EB',
      audio: '#10B981',
      title: '#F59E0B',
    },
    playhead: '#EF4444',
    selection: '#60A5FA',
  },
} as const;

export type ColorPalette = typeof colors;

// Light theme colors
export const lightTheme = {
  background: colors.neutral[0],
  surface: colors.neutral[50],
  surfaceElevated: colors.neutral[0],
  border: colors.neutral[200],
  text: {
    primary: colors.neutral[900],
    secondary: colors.neutral[600],
    tertiary: colors.neutral[400],
    inverse: colors.neutral[0],
  },
  success: colors.semantic.success.light,
  warning: colors.semantic.warning.light,
  error: colors.semantic.error.light,
  info: colors.semantic.info.light,
} as const;

// Dark theme colors
export const darkTheme = {
  background: colors.neutral[1000],
  surface: colors.neutral[900],
  surfaceElevated: colors.neutral[800],
  border: colors.neutral[700],
  text: {
    primary: colors.neutral[0],
    secondary: colors.neutral[300],
    tertiary: colors.neutral[500],
    inverse: colors.neutral[900],
  },
  success: colors.semantic.success.dark,
  warning: colors.semantic.warning.dark,
  error: colors.semantic.error.dark,
  info: colors.semantic.info.dark,
} as const;

export type Theme = typeof lightTheme;
