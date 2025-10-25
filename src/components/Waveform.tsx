/**
 * ClipForge Waveform Component
 * Audio waveform visualization using Skia
 */

import React, {useMemo} from 'react';
import {Canvas, Path, Skia, useValue} from '@shopify/react-native-skia';
import {theme} from '@theme';
import {createWaveformPath} from '@utils/skia';

interface WaveformProps {
  peaks: Float32Array;
  width: number;
  height: number;
  color?: string;
  barWidth?: number;
  gap?: number;
}

export const Waveform: React.FC<WaveformProps> = ({
  peaks,
  width,
  height,
  color = theme.colors.timeline.clip.audio,
  barWidth = 2,
  gap = 1,
}) => {
  const path = useMemo(() => {
    return createWaveformPath(peaks, width, height, barWidth, gap);
  }, [peaks, width, height, barWidth, gap]);

  return (
    <Canvas style={{width, height}}>
      <Path path={path} color={color} />
    </Canvas>
  );
};
