/**
 * ClipForge Timeline Hook
 * Custom hook for timeline operations
 */

import {useEffect, useRef} from 'react';
import {useTimelineStore} from '@store';

export const useTimeline = () => {
  const {
    playhead,
    zoom,
    isPlaying,
    setPlayhead,
    setZoom,
    play,
    pause,
    stop,
  } = useTimelineStore();

  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (isPlaying) {
      const startTime = Date.now();
      const startPlayhead = playhead;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        setPlayhead(startPlayhead + elapsed);
        animationFrameRef.current = requestAnimationFrame(animate);
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, playhead]);

  const seekTo = (position: number) => {
    setPlayhead(position);
  };

  const zoomIn = () => {
    setZoom(zoom * 1.2);
  };

  const zoomOut = () => {
    setZoom(zoom * 0.8);
  };

  return {
    playhead,
    zoom,
    isPlaying,
    play,
    pause,
    stop,
    seekTo,
    zoomIn,
    zoomOut,
  };
};
