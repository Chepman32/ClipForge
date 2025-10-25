/**
 * ClipForge Design System
 * Centralized theme exports
 */

export * from './colors';
export * from './typography';
export * from './spacing';

import {colors, lightTheme, darkTheme, type Theme} from './colors';
import {typography} from './typography';
import {spacing, borderRadius, shadows} from './spacing';

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  light: lightTheme,
  dark: darkTheme,
} as const;

export type AppTheme = typeof theme;

// Hit target sizes (accessibility)
export const hitSlop = {
  small: {top: 8, right: 8, bottom: 8, left: 8},
  medium: {top: 12, right: 12, bottom: 12, left: 12},
  large: {top: 16, right: 16, bottom: 16, left: 16},
} as const;

// Animation timing constants
export const animationDuration = {
  fast: 150,
  normal: 250,
  slow: 350,
} as const;

// Spring animation configs
export const springConfig = {
  gentle: {
    stiffness: 180,
    damping: 18,
  },
  medium: {
    stiffness: 240,
    damping: 20,
  },
  bouncy: {
    stiffness: 320,
    damping: 14,
  },
} as const;
