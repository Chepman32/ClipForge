/**
 * ClipForge Store Types
 * Zustand state management types
 */

import {Project, Sequence, Clip, LUT, ExportJob, AppSettings} from './database';

export interface LibraryState {
  projects: Project[];
  currentProject: Project | null;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setCurrentProject: (project: Project | null) => void;
  loadProjects: () => Promise<void>;
}

export interface ProjectState {
  currentSequence: Sequence | null;
  setCurrentSequence: (sequence: Sequence | null) => void;
  addSequence: (sequence: Sequence) => void;
  updateSequence: (id: string, updates: Partial<Sequence>) => void;
  deleteSequence: (id: string) => void;
}

export interface TimelineState {
  playhead: number; // current playback position in ms
  zoom: number; // timeline zoom level (pixels per second)
  isPlaying: boolean;
  loop: boolean;
  selectedClips: string[]; // clip IDs
  clipboardClips: Clip[];

  setPlayhead: (position: number) => void;
  setZoom: (zoom: number) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  toggleLoop: () => void;
  selectClip: (clipId: string, multi?: boolean) => void;
  deselectAll: () => void;
  copyClips: () => void;
  pasteClips: () => void;
  deleteClips: () => void;
  splitClip: (clipId: string, position: number) => void;
}

export interface ToolsState {
  activeTool: 'select' | 'trim' | 'split' | 'text' | 'transform';
  showWaveforms: boolean;
  snapToGrid: boolean;
  gridSize: number; // ms

  setActiveTool: (tool: ToolsState['activeTool']) => void;
  toggleWaveforms: () => void;
  toggleSnapToGrid: () => void;
  setGridSize: (size: number) => void;
}

export interface RenderState {
  exportJobs: ExportJob[];
  currentJob: ExportJob | null;

  addExportJob: (job: ExportJob) => void;
  updateExportJob: (id: string, updates: Partial<ExportJob>) => void;
  cancelExportJob: (id: string) => void;
  startExport: (sequenceId: string, settings: ExportJob['settings']) => Promise<void>;
}

export interface IAPState {
  isPro: boolean;
  purchasedPacks: string[]; // pack IDs
  availablePacks: IAPPack[];

  checkProStatus: () => Promise<boolean>;
  purchasePro: () => Promise<boolean>;
  purchasePack: (packId: string) => Promise<boolean>;
  restorePurchases: () => Promise<void>;
}

export interface IAPPack {
  id: string;
  name: string;
  description: string;
  price: string;
  type: 'transitions' | 'luts' | 'templates';
  items: string[]; // item IDs included in pack
}

export interface SettingsState {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  loadSettings: () => Promise<void>;
  saveSettings: () => Promise<void>;
}
