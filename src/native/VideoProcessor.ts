/**
 * ClipForge Video Processor
 * Native module for video processing with AVFoundation
 */

import {NativeModules} from 'react-native';

interface VideoProcessorModule {
  generateProxy: (sourceUri: string, quality: 'low' | 'medium' | 'high') => Promise<string>;
  generateThumbnail: (sourceUri: string, timeMs: number) => Promise<string>;
  generateWaveform: (audioUri: string, samples: number) => Promise<Float32Array>;
  applyLUT: (videoUri: string, lutUri: string) => Promise<string>;
  exportVideo: (
    sequenceId: string,
    outputPath: string,
    settings: any,
    progressCallback: (progress: number) => void,
  ) => Promise<string>;
  cancelExport: (jobId: string) => Promise<void>;
}

// TODO: Implement native module in iOS/Android
const VideoProcessor: VideoProcessorModule = NativeModules.VideoProcessor || {
  generateProxy: async () => '',
  generateThumbnail: async () => '',
  generateWaveform: async () => new Float32Array(0),
  applyLUT: async () => '',
  exportVideo: async () => '',
  cancelExport: async () => {},
};

export default VideoProcessor;
