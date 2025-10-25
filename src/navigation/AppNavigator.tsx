/**
 * ClipForge Navigation
 * React Navigation setup with native stack
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  ProjectsScreen,
  EditorScreen,
  LibraryScreen,
  ExportScreen,
  SettingsScreen,
} from '@screens';

export type RootStackParamList = {
  Projects: undefined;
  Editor: {projectId: string};
  Library: undefined;
  Export: undefined;
  Settings: undefined;
  NewProject: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Projects"
        screenOptions={{
          headerShown: true,
          headerBackTitleVisible: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen
          name="Projects"
          component={ProjectsScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Editor"
          component={EditorScreen}
          options={{
            title: 'Edit',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="Library"
          component={LibraryScreen}
          options={{title: 'Media Library'}}
        />
        <Stack.Screen
          name="Export"
          component={ExportScreen}
          options={{title: 'Export'}}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{title: 'Settings'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
