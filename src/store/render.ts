/**
 * ClipForge Render Store
 * Manages export jobs and rendering
 */

import {create} from 'zustand';
import {RenderState} from '@types/store';
import {ExportJob} from '@types/database';

export const useRenderStore = create<RenderState>((set, get) => ({
  exportJobs: [],
  currentJob: null,

  addExportJob: (job: ExportJob) => {
    set(state => ({
      exportJobs: [...state.exportJobs, job],
    }));
  },

  updateExportJob: (id: string, updates: Partial<ExportJob>) => {
    set(state => ({
      exportJobs: state.exportJobs.map(job =>
        job.id === id ? {...job, ...updates, updatedAt: new Date().toISOString()} : job,
      ),
      currentJob:
        state.currentJob?.id === id
          ? {...state.currentJob, ...updates, updatedAt: new Date().toISOString()}
          : state.currentJob,
    }));
  },

  cancelExportJob: (id: string) => {
    set(state => ({
      exportJobs: state.exportJobs.filter(job => job.id !== id),
      currentJob: state.currentJob?.id === id ? null : state.currentJob,
    }));
  },

  startExport: async (sequenceId: string, settings: ExportJob['settings']) => {
    const job: ExportJob = {
      id: `export_${Date.now()}`,
      projectId: '', // Get from current project
      sequenceId,
      status: 'pending',
      progress: 0,
      settings,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    set(state => ({
      exportJobs: [...state.exportJobs, job],
      currentJob: job,
    }));

    // TODO: Start native export process
  },
}));
