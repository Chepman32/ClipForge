/**
 * ClipForge Gesture Utilities
 * Gesture handler helpers
 */

import {Gesture} from 'react-native-gesture-handler';
import {SharedValue, runOnJS, withSpring} from 'react-native-reanimated';

/**
 * Create press gesture with scale feedback
 */
export const createPressGesture = (
  scale: SharedValue<number>,
  onPress?: () => void,
) => {
  return Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.96);
    })
    .onFinalize(() => {
      scale.value = withSpring(1);
    })
    .onEnd(() => {
      if (onPress) {
        runOnJS(onPress)();
      }
    });
};

/**
 * Create long press gesture
 */
export const createLongPressGesture = (
  minDuration: number = 500,
  onLongPress?: () => void,
) => {
  return Gesture.LongPress()
    .minDuration(minDuration)
    .onStart(() => {
      if (onLongPress) {
        runOnJS(onLongPress)();
      }
    });
};

/**
 * Create pan gesture for dragging
 */
export const createPanGesture = (
  translateX: SharedValue<number>,
  translateY: SharedValue<number>,
  onEnd?: (x: number, y: number) => void,
) => {
  return Gesture.Pan()
    .onChange(event => {
      translateX.value += event.changeX;
      translateY.value += event.changeY;
    })
    .onEnd(() => {
      if (onEnd) {
        runOnJS(onEnd)(translateX.value, translateY.value);
      }
    });
};

/**
 * Create pinch gesture for zooming
 */
export const createPinchGesture = (
  scale: SharedValue<number>,
  minScale: number = 0.5,
  maxScale: number = 3,
) => {
  return Gesture.Pinch()
    .onChange(event => {
      const newScale = Math.max(minScale, Math.min(maxScale, event.scale));
      scale.value = newScale;
    })
    .onEnd(() => {
      scale.value = withSpring(Math.max(minScale, Math.min(maxScale, scale.value)));
    });
};

/**
 * Create swipe gesture for dismissal
 */
export const createSwipeGesture = (
  direction: 'horizontal' | 'vertical',
  threshold: number = 100,
  onSwipe?: (velocity: number) => void,
) => {
  return Gesture.Pan()
    .onEnd(event => {
      const velocity = direction === 'horizontal' ? event.velocityX : event.velocityY;
      const translation = direction === 'horizontal' ? event.translationX : event.translationY;

      if (Math.abs(translation) > threshold || Math.abs(velocity) > 500) {
        if (onSwipe) {
          runOnJS(onSwipe)(velocity);
        }
      }
    });
};

/**
 * Create double tap gesture
 */
export const createDoubleTapGesture = (onDoubleTap?: () => void) => {
  return Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (onDoubleTap) {
        runOnJS(onDoubleTap)();
      }
    });
};

/**
 * Create edge swipe gesture
 */
export const createEdgeSwipeGesture = (
  edge: 'left' | 'right',
  screenWidth: number,
  edgeWidth: number = 20,
  onEdgeSwipe?: () => void,
) => {
  return Gesture.Pan()
    .onStart(event => {
      const isEdge =
        edge === 'left'
          ? event.absoluteX < edgeWidth
          : event.absoluteX > screenWidth - edgeWidth;

      if (!isEdge) {
        return;
      }
    })
    .onChange(event => {
      const swipeDirection = event.translationX > 0 ? 'right' : 'left';
      if (
        (edge === 'left' && swipeDirection === 'right') ||
        (edge === 'right' && swipeDirection === 'left')
      ) {
        if (onEdgeSwipe) {
          runOnJS(onEdgeSwipe)();
        }
      }
    });
};

/**
 * Create simultaneous gestures (pan + pinch for timeline)
 */
export const createSimultaneousGestures = (
  panGesture: ReturnType<typeof Gesture.Pan>,
  pinchGesture: ReturnType<typeof Gesture.Pinch>,
) => {
  return Gesture.Simultaneous(panGesture, pinchGesture);
};
