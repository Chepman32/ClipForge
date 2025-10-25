/**
 * ClipForge Skia Utilities
 * Custom Skia rendering helpers
 */

import {Skia, BlurMask, Color, PathOp, vec} from '@shopify/react-native-skia';

/**
 * Create elevated shadow with Skia
 */
export const createSkiaShadow = (sigma: number, color: Color, offsetX = 0, offsetY = 4) => {
  return {
    blur: BlurMask.Normal(sigma),
    color,
    offset: vec(offsetX, offsetY),
  };
};

/**
 * Create gradient fill
 */
export const createGradient = (colors: string[], start: {x: number; y: number}, end: {x: number; y: number}) => {
  return {
    start,
    end,
    colors,
  };
};

/**
 * Create rounded rectangle path
 */
export const createRoundedRect = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  const path = Skia.Path.Make();
  path.addRRect({
    rect: {x, y, width, height},
    rx: radius,
    ry: radius,
  });
  return path;
};

/**
 * Morph between two paths
 */
export const morphPath = (path1: any, path2: any, progress: number) => {
  const resultPath = Skia.Path.Make();
  resultPath.op(path1, path2, PathOp.Union);
  return resultPath;
};

/**
 * Create particle for splash screen
 */
export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  life: number;
}

export const createParticle = (
  x: number,
  y: number,
  angle: number,
  speed: number,
  radius: number,
  color: string,
): Particle => {
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius,
    color,
    life: 1,
  };
};

/**
 * Update particle physics
 */
export const updateParticle = (particle: Particle, deltaTime: number, gravity = 0.5): Particle => {
  return {
    ...particle,
    x: particle.x + particle.vx * deltaTime,
    y: particle.y + particle.vy * deltaTime,
    vy: particle.vy + gravity * deltaTime,
    life: Math.max(0, particle.life - deltaTime * 0.01),
  };
};

/**
 * Create particle burst for logo breakdown
 */
export const createParticleBurst = (
  centerX: number,
  centerY: number,
  count: number,
  colors: string[],
): Particle[] => {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 2 + Math.random() * 3;
    const radius = 2 + Math.random() * 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    particles.push(createParticle(centerX, centerY, angle, speed, radius, color));
  }
  return particles;
};

/**
 * Interpolate color
 */
export const interpolateColor = (color1: string, color2: string, progress: number): string => {
  // Simple hex color interpolation
  const c1 = parseInt(color1.replace('#', ''), 16);
  const c2 = parseInt(color2.replace('#', ''), 16);

  const r1 = (c1 >> 16) & 0xff;
  const g1 = (c1 >> 8) & 0xff;
  const b1 = c1 & 0xff;

  const r2 = (c2 >> 16) & 0xff;
  const g2 = (c2 >> 8) & 0xff;
  const b2 = c2 & 0xff;

  const r = Math.round(r1 + (r2 - r1) * progress);
  const g = Math.round(g1 + (g2 - g1) * progress);
  const b = Math.round(b1 + (b2 - b1) * progress);

  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};

/**
 * Create waveform path from audio peaks
 */
export const createWaveformPath = (
  peaks: Float32Array,
  width: number,
  height: number,
  barWidth = 2,
  gap = 1,
) => {
  const path = Skia.Path.Make();
  const totalBars = Math.floor(width / (barWidth + gap));
  const samplesPerBar = Math.floor(peaks.length / totalBars);

  for (let i = 0; i < totalBars; i++) {
    const startSample = i * samplesPerBar;
    const endSample = startSample + samplesPerBar;
    let max = 0;

    for (let j = startSample; j < endSample && j < peaks.length; j++) {
      max = Math.max(max, Math.abs(peaks[j]));
    }

    const barHeight = max * height;
    const x = i * (barWidth + gap);
    const y = (height - barHeight) / 2;

    path.addRect({x, y, width: barWidth, height: barHeight});
  }

  return path;
};

/**
 * Draw timeline grid
 */
export const createTimelineGrid = (
  width: number,
  height: number,
  zoom: number,
  interval: number,
) => {
  const path = Skia.Path.Make();
  const pixelsPerSecond = zoom;
  const gridInterval = interval * pixelsPerSecond;

  for (let x = 0; x < width; x += gridInterval) {
    path.moveTo(x, 0);
    path.lineTo(x, height);
  }

  return path;
};
