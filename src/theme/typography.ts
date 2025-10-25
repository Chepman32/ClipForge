/**
 * ClipForge Design System - Typography
 * SF Pro Text/Display with dynamic type scaling
 */

export const typography = {
  // Font families
  fonts: {
    regular: 'SF Pro Text',
    medium: 'SF Pro Text Medium',
    semibold: 'SF Pro Text Semibold',
    bold: 'SF Pro Text Bold',
    display: 'SF Pro Display',
  },

  // Font sizes (supports Dynamic Type)
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },

  // Text styles
  styles: {
    h1: {
      fontFamily: 'SF Pro Display',
      fontSize: 36,
      lineHeight: 1.2,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    h2: {
      fontFamily: 'SF Pro Display',
      fontSize: 30,
      lineHeight: 1.2,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    h3: {
      fontFamily: 'SF Pro Text',
      fontSize: 24,
      lineHeight: 1.2,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    h4: {
      fontFamily: 'SF Pro Text',
      fontSize: 20,
      lineHeight: 1.2,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    body: {
      fontFamily: 'SF Pro Text',
      fontSize: 16,
      lineHeight: 1.5,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    bodyLarge: {
      fontFamily: 'SF Pro Text',
      fontSize: 18,
      lineHeight: 1.5,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    bodySmall: {
      fontFamily: 'SF Pro Text',
      fontSize: 14,
      lineHeight: 1.5,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    caption: {
      fontFamily: 'SF Pro Text',
      fontSize: 12,
      lineHeight: 1.5,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    button: {
      fontFamily: 'SF Pro Text Medium',
      fontSize: 16,
      lineHeight: 1.2,
      fontWeight: '500' as const,
      letterSpacing: 0.5,
    },
  },
} as const;

export type Typography = typeof typography;
