/**
 * ClipForge Library Store
 * Manages projects and media library
 */

import {create} from 'zustand';
import {LibraryState} from '@types/store';
import {Project} from '@types/database';

export const useLibraryStore = create<LibraryState>((set, get) => ({
  projects: [],
  currentProject: null,

  addProject: (project: Project) => {
    set(state => ({
      projects: [...state.projects, project],
    }));
  },

  updateProject: (id: string, updates: Partial<Project>) => {
    set(state => ({
      projects: state.projects.map(p =>
        p.id === id ? {...p, ...updates, updatedAt: new Date().toISOString()} : p,
      ),
      currentProject:
        state.currentProject?.id === id
          ? {...state.currentProject, ...updates, updatedAt: new Date().toISOString()}
          : state.currentProject,
    }));
  },

  deleteProject: (id: string) => {
    set(state => ({
      projects: state.projects.filter(p => p.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject,
    }));
  },

  setCurrentProject: (project: Project | null) => {
    set({currentProject: project});
  },

  loadProjects: async () => {
    // TODO: Load from database
    // const projects = await database.loadProjects();
    // set({projects});
  },
}));
