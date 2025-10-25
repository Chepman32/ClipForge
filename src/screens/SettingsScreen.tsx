/**
 * ClipForge Settings Screen
 * App settings and preferences
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
import {theme} from '@theme';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          {/* Theme selector */}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video</Text>
          {/* Default resolution, frame rate */}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance</Text>
          {/* Proxy quality, auto-save */}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>ClipForge v1.0.0</Text>
          <Text style={styles.aboutText}>
            Professional offline video editor
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.neutral[50],
  },
  header: {
    padding: theme.spacing[4],
  },
  title: {
    ...theme.typography.styles.h1,
    color: theme.colors.neutral[900],
  },
  content: {
    padding: theme.spacing[4],
  },
  section: {
    backgroundColor: theme.colors.neutral[0],
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[4],
    ...theme.shadows.sm,
  },
  sectionTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.neutral[900],
    marginBottom: theme.spacing[3],
  },
  aboutText: {
    ...theme.typography.styles.body,
    color: theme.colors.neutral[600],
    marginBottom: theme.spacing[1],
  },
});
