/**
 * ClipForge Component Types
 * Shared prop types for UI components
 */

import {ViewStyle, TextStyle} from 'react-native';
import {SharedValue} from 'react-native-reanimated';

export type Opacity = number; // 0-1
export type Angle = number; // degrees
export type Length = number; // pixels
export type Color = string; // hex color

export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pressAndHold'
  | 'pan'
  | 'drag'
  | 'pinch'
  | 'scroll'
  | 'fling'
  | 'edgeSwipe'
  | 'hover';

export interface BaseComponentProps {
  style?: ViewStyle | TextStyle;
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: string;
  testID?: string;
}

export interface AnimatedComponentProps extends BaseComponentProps {
  entering?: any; // Reanimated entering animation
  exiting?: any; // Reanimated exiting animation
  layout?: any; // Reanimated layout animation
}

// Generic component prop types
export interface ComponentProps {
  prop1?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop2?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop3?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop4?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop5?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop6?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop7?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
  prop8?: Opacity | Color | Length | Angle | string | number | boolean | ImageUri | IconType | EnumType;
}

export type ImageUri = string;
export type IconType = string;
export type EnumType = string;

// Animation worklet types
export interface AnimationWorklets {
  onFocusTransition?: (isFocused: boolean) => void;
  onPressScaleSpring?: () => void;
  onDismissSwipe?: () => void;
  onRevealFling?: () => void;
}

// Gesture handler types
export interface GestureHandlers {
  onTap?: () => void;
  onDoubleTap?: () => void;
  onLongPress?: () => void;
  onPan?: (event: any) => void;
  onPinch?: (event: any) => void;
  onSwipe?: (direction: 'up' | 'down' | 'left' | 'right') => void;
}

// Skia rendering props
export interface SkiaProps {
  drawShadow?: boolean;
  shadowSigma?: number;
  drawGradient?: boolean;
  gradientColors?: Color[];
  pathMorph?: boolean;
}
