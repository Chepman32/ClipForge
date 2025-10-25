/**
 * ClipForge Database Types
 * Local-first data models for offline video editing
 */

export interface Project {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  thumbnailUri?: string;
  duration: number; // in milliseconds
  sequences: Sequence[];
}

export interface Sequence {
  id: string;
  projectId: string;
  name: string;
  duration: number;
  frameRate: number; // 24, 30, 60, etc.
  resolution: Resolution;
  tracks: Track[];
  createdAt: string;
  updatedAt: string;
}

export interface Resolution {
  width: number;
  height: number;
}

export interface Track {
  id: string;
  sequenceId: string;
  type: 'video' | 'audio' | 'title';
  order: number; // stacking order
  clips: Clip[];
  muted: boolean;
  locked: boolean;
}

export interface Clip {
  id: string;
  trackId: string;
  type: 'video' | 'audio' | 'title' | 'image';
  sourceUri: string; // local file path
  proxyUri?: string; // optimized proxy for scrubbing
  startTime: number; // position on timeline (ms)
  duration: number; // clip duration (ms)
  trimIn: number; // trim from source start (ms)
  trimOut: number; // trim from source end (ms)
  volume: number; // 0-1
  speed: number; // playback speed multiplier
  transform: Transform;
  filters: Filter[];
  lutId?: string;
  transitionIn?: Transition;
  transitionOut?: Transition;
}

export interface Transform {
  position: {x: number; y: number};
  scale: {x: number; y: number};
  rotation: number; // degrees
  opacity: number; // 0-1
}

export interface Filter {
  id: string;
  type: 'brightness' | 'contrast' | 'saturation' | 'blur' | 'sharpen' | 'vignette';
  intensity: number; // 0-1
  enabled: boolean;
}

export interface LUT {
  id: string;
  name: string;
  category: 'cinematic' | 'vintage' | 'modern' | 'custom';
  fileUri: string; // .cube file
  thumbnailUri?: string;
  isPro: boolean; // requires IAP
  createdAt: string;
}

export interface Transition {
  type: 'crossDissolve' | 'fade' | 'wipe' | 'slide' | 'zoom' | 'push';
  duration: number; // ms
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
  isPro: boolean;
}

export interface ExportJob {
  id: string;
  projectId: string;
  sequenceId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number; // 0-100
  outputUri?: string;
  settings: ExportSettings;
  createdAt: string;
  updatedAt: string;
  error?: string;
}

export interface ExportSettings {
  resolution: Resolution;
  frameRate: number;
  codec: 'h264' | 'hevc' | 'prores';
  bitrate: number; // kbps
  format: 'mp4' | 'mov';
  quality: 'low' | 'medium' | 'high' | 'ultra';
}

export interface AppSettings {
  id: string;
  theme: 'light' | 'dark' | 'auto';
  defaultResolution: Resolution;
  defaultFrameRate: number;
  proxyQuality: 'low' | 'medium' | 'high';
  autoSave: boolean;
  autoSaveInterval: number; // seconds
  hapticFeedback: boolean;
  waveformDetail: 'low' | 'medium' | 'high';
}

// Title/Text overlay types
export interface TitleClip extends Clip {
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  backgroundColor?: string;
  alignment: 'left' | 'center' | 'right';
  animation?: TitleAnimation;
}

export interface TitleAnimation {
  type: 'fadeIn' | 'slideIn' | 'scaleIn' | 'typewriter';
  duration: number;
  delay: number;
}

// Waveform data for audio visualization
export interface WaveformData {
  clipId: string;
  peaks: Float32Array;
  sampleRate: number;
  duration: number;
}
