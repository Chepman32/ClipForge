/**
 * ClipForge Timeline Clip Component
 * Represents a video/audio clip on the timeline
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
} from 'react-native-reanimated';
import {PanGestureHandler} from 'react-native-gesture-handler';
import {theme} from '@theme';
import {Clip} from '@types/database';

interface TimelineClipProps {
  clip: Clip;
  zoom: number; // pixels per second
  onMove?: (clipId: string, newStartTime: number) => void;
  onTrim?: (clipId: string, trimIn: number, trimOut: number) => void;
  isSelected?: boolean;
}

export const TimelineClip: React.FC<TimelineClipProps> = ({
  clip,
  zoom,
  onMove,
  onTrim,
  isSelected = false,
}) => {
  const translateX = useSharedValue(0);
  const width = (clip.duration / 1000) * zoom;
  const left = (clip.startTime / 1000) * zoom;

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx: any) => {
      ctx.startX = translateX.value;
    },
    onActive: (event, ctx) => {
      translateX.value = ctx.startX + event.translationX;
    },
    onEnd: () => {
      // Snap to grid if enabled
      // Update clip position
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  const getClipColor = () => {
    switch (clip.type) {
      case 'video':
        return theme.colors.timeline.clip.video;
      case 'audio':
        return theme.colors.timeline.clip.audio;
      case 'title':
        return theme.colors.timeline.clip.title;
      default:
        return theme.colors.neutral[500];
    }
  };

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View
        style={[
          styles.clip,
          {
            width,
            left,
            backgroundColor: getClipColor(),
            borderColor: isSelected ? theme.colors.timeline.selection : 'transparent',
          },
          animatedStyle,
        ]}>
        <Text style={styles.clipText} numberOfLines={1}>
          {clip.sourceUri.split('/').pop()}
        </Text>
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  clip: {
    position: 'absolute',
    height: 60,
    borderRadius: theme.borderRadius.sm,
    borderWidth: 2,
    padding: theme.spacing[2],
    justifyContent: 'center',
    ...theme.shadows.sm,
  },
  clipText: {
    color: theme.colors.neutral[0],
    fontSize: theme.typography.sizes.xs,
    fontFamily: theme.typography.fonts.medium,
  },
});
