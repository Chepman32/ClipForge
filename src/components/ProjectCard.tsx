/**
 * ClipForge Project Card Component
 * Displays project thumbnail and metadata
 */

import React from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {theme, springConfig} from '@theme';
import {Project} from '@types/database';
import {formatDistanceToNow} from 'date-fns';

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
  onLongPress?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPress,
  onLongPress,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, springConfig.medium);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig.medium);
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) {
      return `${hours}:${String(minutes % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    }
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
  };

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={`Project: ${project.title}`}>
        <View style={styles.thumbnail}>
          {project.thumbnailUri ? (
            <Image source={{uri: project.thumbnailUri}} style={styles.thumbnailImage} />
          ) : (
            <View style={styles.placeholderThumbnail} />
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>
            {project.title}
          </Text>
          <View style={styles.metadata}>
            <Text style={styles.metadataText}>{formatDuration(project.duration)}</Text>
            <Text style={styles.metadataText}>•</Text>
            <Text style={styles.metadataText}>
              {formatDistanceToNow(new Date(project.updatedAt), {addSuffix: true})}
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.neutral[0],
    overflow: 'hidden',
    ...theme.shadows.base,
  },
  thumbnail: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: theme.colors.neutral[100],
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.neutral[200],
  },
  content: {
    padding: theme.spacing[4],
  },
  title: {
    ...theme.typography.styles.h4,
    color: theme.colors.neutral[900],
    marginBottom: theme.spacing[2],
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  metadataText: {
    ...theme.typography.styles.caption,
    color: theme.colors.neutral[600],
  },
});
