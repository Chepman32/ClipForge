/**
 * ClipForge Tools Store
 * Manages editing tools and preferences
 */

import {create} from 'zustand';
import {ToolsState} from '@types/store';

export const useToolsStore = create<ToolsState>((set, get) => ({
  activeTool: 'select',
  showWaveforms: true,
  snapToGrid: true,
  gridSize: 100, // ms

  setActiveTool: (tool: ToolsState['activeTool']) => {
    set({activeTool: tool});
  },

  toggleWaveforms: () => {
    set(state => ({showWaveforms: !state.showWaveforms}));
  },

  toggleSnapToGrid: () => {
    set(state => ({snapToGrid: !state.snapToGrid}));
  },

  setGridSize: (size: number) => {
    set({gridSize: Math.max(10, size)});
  },
}));
