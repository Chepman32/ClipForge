/**
 * ClipForge Export Screen
 * Export queue and settings
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, FlatList} from 'react-native';
import {useRenderStore} from '@store';
import {Button} from '@components';
import {theme} from '@theme';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Export'>;

export const ExportScreen: React.FC<Props> = ({navigation}) => {
  const {exportJobs} = useRenderStore();

  const renderExportJob = ({item}: any) => (
    <View style={styles.jobCard}>
      <Text style={styles.jobTitle}>Export Job</Text>
      <Text style={styles.jobStatus}>Status: {item.status}</Text>
      <Text style={styles.jobProgress}>Progress: {item.progress}%</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Export Queue</Text>
      </View>

      <FlatList
        data={exportJobs}
        keyExtractor={item => item.id}
        renderItem={renderExportJob}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No exports</Text>
            <Text style={styles.emptySubtext}>
              Export your projects to share them
            </Text>
          </View>
        }
      />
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
  list: {
    padding: theme.spacing[4],
  },
  jobCard: {
    backgroundColor: theme.colors.neutral[0],
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[4],
    ...theme.shadows.base,
  },
  jobTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.neutral[900],
    marginBottom: theme.spacing[2],
  },
  jobStatus: {
    ...theme.typography.styles.body,
    color: theme.colors.neutral[600],
    marginBottom: theme.spacing[1],
  },
  jobProgress: {
    ...theme.typography.styles.body,
    color: theme.colors.neutral[600],
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing[16],
  },
  emptyText: {
    ...theme.typography.styles.h3,
    color: theme.colors.neutral[600],
    marginBottom: theme.spacing[2],
  },
  emptySubtext: {
    ...theme.typography.styles.body,
    color: theme.colors.neutral[500],
  },
});
