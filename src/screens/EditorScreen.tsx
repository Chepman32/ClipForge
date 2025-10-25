/**
 * ClipForge Editor Screen
 * Main video editing interface with timeline
 */

import React, {useEffect} from 'react';
import {View, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
import {useLibraryStore, useTimelineStore, useToolsStore} from '@store';
import {TimelineClip} from '@components';
import {theme} from '@theme';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Editor'>;

export const EditorScreen: React.FC<Props> = ({route}) => {
  const {projectId} = route.params;
  const {currentProject} = useLibraryStore();
  const {zoom, playhead, isPlaying} = useTimelineStore();
  const {showWaveforms, snapToGrid} = useToolsStore();

  useEffect(() => {
    // Load project data
  }, [projectId]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Preview area */}
      <View style={styles.preview}>
        <View style={styles.previewPlaceholder} />
      </View>

      {/* Timeline */}
      <View style={styles.timelineContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={true}
          style={styles.timeline}>
          <View style={styles.timelineContent}>
            {/* Render tracks and clips */}
            {currentProject?.sequences[0]?.tracks.map(track => (
              <View key={track.id} style={styles.track}>
                {track.clips.map(clip => (
                  <TimelineClip
                    key={clip.id}
                    clip={clip}
                    zoom={zoom}
                  />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Playhead */}
        <View
          style={[
            styles.playhead,
            {left: (playhead / 1000) * zoom},
          ]}
        />
      </View>

      {/* Tools panel */}
      <View style={styles.toolsPanel}>
        {/* Tool buttons */}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.timeline.background,
  },
  preview: {
    flex: 1,
    backgroundColor: theme.colors.neutral[1000],
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewPlaceholder: {
    width: '90%',
    aspectRatio: 16 / 9,
    backgroundColor: theme.colors.neutral[900],
    borderRadius: theme.borderRadius.md,
  },
  timelineContainer: {
    height: 300,
    backgroundColor: theme.colors.timeline.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral[800],
  },
  timeline: {
    flex: 1,
  },
  timelineContent: {
    minWidth: 2000,
    padding: theme.spacing[4],
  },
  track: {
    height: 80,
    backgroundColor: theme.colors.timeline.track,
    marginBottom: theme.spacing[2],
    borderRadius: theme.borderRadius.sm,
    position: 'relative',
  },
  playhead: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: theme.colors.timeline.playhead,
    zIndex: 100,
  },
  toolsPanel: {
    height: 60,
    backgroundColor: theme.colors.neutral[900],
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral[800],
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
  },
});
