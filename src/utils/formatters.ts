/**
 * ClipForge Formatting Utilities
 */

/**
 * Format milliseconds to timecode (HH:MM:SS:FF)
 */
export const formatTimecode = (ms: number, frameRate: number = 30): string => {
  const totalFrames = Math.floor((ms / 1000) * frameRate);
  const frames = totalFrames % frameRate;
  const totalSeconds = Math.floor(totalFrames / frameRate);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
};

/**
 * Format milliseconds to duration (MM:SS)
 */
export const formatDuration = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

/**
 * Format bytes to human-readable size
 */
export const formatFileSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`;
};

/**
 * Format resolution to string
 */
export const formatResolution = (width: number, height: number): string => {
  const commonResolutions: {[key: string]: string} = {
    '3840x2160': '4K UHD',
    '1920x1080': '1080p HD',
    '1280x720': '720p HD',
    '640x480': '480p SD',
  };

  const key = `${width}x${height}`;
  return commonResolutions[key] || key;
};
