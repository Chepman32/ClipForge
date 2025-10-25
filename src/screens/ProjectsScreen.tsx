/**
 * ClipForge Projects Screen
 * Lists all user projects
 */

import React, {useEffect} from 'react';
import {View, Text, FlatList, StyleSheet, SafeAreaView} from 'react-native';
import {useLibraryStore} from '@store';
import {ProjectCard, Button} from '@components';
import {theme} from '@theme';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Projects'>;

export const ProjectsScreen: React.FC<Props> = ({navigation}) => {
  const {projects, loadProjects, setCurrentProject} = useLibraryStore();

  useEffect(() => {
    loadProjects();
  }, []);

  const handleProjectPress = (project: any) => {
    setCurrentProject(project);
    navigation.navigate('Editor', {projectId: project.id});
  };

  const handleNewProject = () => {
    navigation.navigate('NewProject');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
        <Button title="New Project" onPress={handleNewProject} size="small" />
      </View>

      <FlatList
        data={projects}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <ProjectCard
            project={item}
            onPress={() => handleProjectPress(item)}
          />
        )}
        contentContainerStyle={styles.list}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No projects yet</Text>
            <Text style={styles.emptySubtext}>
              Create your first project to get started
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
  row: {
    gap: theme.spacing[4],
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
