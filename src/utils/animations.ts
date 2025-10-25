/**
 * ClipForge Animation Utilities
 * Reanimated 3 worklets and helpers
 */

import {
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  Easing,
  SharedValue,
  runOnJS,
} from 'react-native-reanimated';
import {springConfig, animationDuration} from '@theme';

/**
 * Press scale spring animation
 * Scales down on press, springs back on release
 */
export const createPressScaleSpring = (
  scale: SharedValue<number>,
  isPressed: boolean,
  onComplete?: () => void,
) => {
  'worklet';
  if (isPressed) {
    scale.value = withSpring(0.96, springConfig.medium);
  } else {
    scale.value = withSpring(1, springConfig.medium, () => {
      if (onComplete) {
        runOnJS(onComplete)();
      }
    });
  }
};

/**
 * Focus transition animation
 * Smooth opacity and scale transition for focus states
 */
export const createFocusTransition = (
  opacity: SharedValue<number>,
  scale: SharedValue<number>,
  isFocused: boolean,
) => {
  'worklet';
  opacity.value = withTiming(isFocused ? 1 : 0.6, {
    duration: animationDuration.fast,
    easing: Easing.out(Easing.cubic),
  });
  scale.value = withTiming(isFocused ? 1.02 : 1, {
    duration: animationDuration.fast,
    easing: Easing.out(Easing.cubic),
  });
};

/**
 * Dismiss swipe animation
 * Swipe-to-dismiss with physics-based motion
 */
export const createDismissSwipe = (
  translateX: SharedValue<number>,
  opacity: SharedValue<number>,
  threshold: number,
  onDismiss?: () => void,
) => {
  'worklet';
  if (Math.abs(translateX.value) > threshold) {
    translateX.value = withTiming(
      translateX.value > 0 ? 1000 : -1000,
      {duration: animationDuration.normal, easing: Easing.out(Easing.cubic)},
      () => {
        if (onDismiss) {
          runOnJS(onDismiss)();
        }
      },
    );
    opacity.value = withTiming(0, {duration: animationDuration.normal});
  } else {
    translateX.value = withSpring(0, springConfig.gentle);
    opacity.value = withSpring(1, springConfig.gentle);
  }
};

/**
 * Reveal fling animation
 * Reveal content with fling gesture
 */
export const createRevealFling = (
  translateY: SharedValue<number>,
  velocityY: number,
  onReveal?: () => void,
) => {
  'worklet';
  const shouldReveal = velocityY < -500;
  if (shouldReveal) {
    translateY.value = withSpring(-300, springConfig.bouncy, () => {
      if (onReveal) {
        runOnJS(onReveal)();
      }
    });
  } else {
    translateY.value = withSpring(0, springConfig.gentle);
  }
};

/**
 * Card morph animation
 * Morphs card between collapsed and expanded states
 */
export const createCardMorph = (
  height: SharedValue<number>,
  radius: SharedValue<number>,
  targetHeight: number,
  targetRadius: number,
) => {
  'worklet';
  height.value = withTiming(targetHeight, {
    duration: animationDuration.normal,
    easing: Easing.inOut(Easing.cubic),
  });
  radius.value = withTiming(targetRadius, {
    duration: animationDuration.normal,
    easing: Easing.inOut(Easing.cubic),
  });
};

/**
 * Parallax scroll effect
 * Creates parallax motion for scrollable headers
 */
export const createParallaxScroll = (
  scrollY: SharedValue<number>,
  translateY: SharedValue<number>,
  factor: number = 0.5,
) => {
  'worklet';
  translateY.value = scrollY.value * -factor;
};

/**
 * Stagger animation for lists
 * Staggers entrance animations for list items
 */
export const createStaggerAnimation = (
  index: number,
  opacity: SharedValue<number>,
  translateY: SharedValue<number>,
  delay: number = 50,
) => {
  'worklet';
  opacity.value = withDelay(
    index * delay,
    withTiming(1, {duration: animationDuration.normal, easing: Easing.out(Easing.cubic)}),
  );
  translateY.value = withDelay(
    index * delay,
    withSpring(0, springConfig.gentle),
  );
};

/**
 * Bounce animation
 * Creates a bouncy entrance effect
 */
export const createBounceEntrance = (scale: SharedValue<number>) => {
  'worklet';
  scale.value = withSequence(
    withSpring(1.1, springConfig.bouncy),
    withSpring(0.95, springConfig.bouncy),
    withSpring(1, springConfig.gentle),
  );
};

/**
 * Shimmer loading animation
 * Creates shimmer effect for loading states
 */
export const createShimmer = (translateX: SharedValue<number>, width: number) => {
  'worklet';
  translateX.value = withSequence(
    withTiming(width, {duration: 1500, easing: Easing.linear}),
    withTiming(-width, {duration: 0}),
  );
};

/**
 * Pulse animation
 * Creates a pulsing scale effect
 */
export const createPulse = (scale: SharedValue<number>) => {
  'worklet';
  scale.value = withSequence(
    withTiming(1.05, {duration: 600, easing: Easing.inOut(Easing.sine)}),
    withTiming(1, {duration: 600, easing: Easing.inOut(Easing.sine)}),
  );
};

/**
 * Rotation animation
 * Smooth continuous rotation
 */
export const createRotation = (
  rotation: SharedValue<number>,
  targetAngle: number,
  duration: number = animationDuration.normal,
) => {
  'worklet';
  rotation.value = withTiming(targetAngle, {
    duration,
    easing: Easing.inOut(Easing.cubic),
  });
};
