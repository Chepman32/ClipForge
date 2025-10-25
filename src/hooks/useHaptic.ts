/**
 * ClipForge Haptic Feedback Hook
 */

import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export const useHaptic = () => {
  const impact = (type: 'light' | 'medium' | 'heavy' = 'medium') => {
    const style = type === 'light' ? 'impactLight' : type === 'heavy' ? 'impactHeavy' : 'impactMedium';
    ReactNativeHapticFeedback.trigger(style, options);
  };

  const selection = () => {
    ReactNativeHapticFeedback.trigger('selection', options);
  };

  const notification = (type: 'success' | 'warning' | 'error' = 'success') => {
    ReactNativeHapticFeedback.trigger(`notification${type.charAt(0).toUpperCase()}${type.slice(1)}`, options);
  };

  return {
    impact,
    selection,
    notification,
  };
};
