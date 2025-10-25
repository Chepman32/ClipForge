/**
 * ClipForge Library Screen
 * Media library and import
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, FlatList} from 'react-native';
import {Button} from '@components';
import {theme} from '@theme';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Library'>;

export const LibraryScreen: React.FC<Props> = ({navigation}) => {
  const handleImportMedia = () => {
    // TODO: Implement media import from photo library
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Media Library</Text>
        <Button
          title="Import"
          onPress={handleImportMedia}
          size="small"
        />
      </View>

      <FlatList
        data={[]}
        keyExtractor={item => item.id}
        renderItem={({item}) => null}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No media files</Text>
            <Text style={styles.emptySubtext}>
              Import videos, photos, or audio to get started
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing[4],
  },
  title: {
    ...theme.typography.styles.h1,
    color: theme.colors.neutral[900],
  },
  list: {
    padding: theme.spacing[4],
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
