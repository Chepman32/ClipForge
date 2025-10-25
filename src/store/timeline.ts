/**
 * ClipForge Timeline Store
 * Manages timeline state and playback
 */

import {create} from 'zustand';
import {TimelineState} from '@types/store';
import {Clip} from '@types/database';

export const useTimelineStore = create<TimelineState>((set, get) => ({
  playhead: 0,
  zoom: 100, // pixels per second
  isPlaying: false,
  loop: false,
  selectedClips: [],
  clipboardClips: [],

  setPlayhead: (position: number) => {
    set({playhead: Math.max(0, position)});
  },

  setZoom: (zoom: number) => {
    set({zoom: Math.max(10, Math.min(1000, zoom))});
  },

  play: () => {
    set({isPlaying: true});
  },

  pause: () => {
    set({isPlaying: false});
  },

  stop: () => {
    set({isPlaying: false, playhead: 0});
  },

  toggleLoop: () => {
    set(state => ({loop: !state.loop}));
  },

  selectClip: (clipId: string, multi = false) => {
    set(state => {
      if (multi) {
        const isSelected = state.selectedClips.includes(clipId);
        return {
          selectedClips: isSelected
            ? state.selectedClips.filter(id => id !== clipId)
            : [...state.selectedClips, clipId],
        };
      }
      return {selectedClips: [clipId]};
    });
  },

  deselectAll: () => {
    set({selectedClips: []});
  },

  copyClips: () => {
    // TODO: Get clips from current sequence by selectedClips IDs
    // set({ clipboardClips: clips });
  },

  pasteClips: () => {
    // TODO: Paste clipboard clips at playhead position
  },

  deleteClips: () => {
    // TODO: Delete selected clips from sequence
    set({selectedClips: []});
  },

  splitClip: (clipId: string, position: number) => {
    // TODO: Split clip at position into two clips
  },
}));
