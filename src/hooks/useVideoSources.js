import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo } from 'react';
import { VideoSource } from '@/three/VideoSource.js';

/** One VideoSource per project. Pass a stable array. */
export function useVideoSources(projects) {
  const reducedMotion = useReducedMotion();
  const sources = useMemo(
    () => projects.map((project) => new VideoSource(project, reducedMotion)),
    [projects, reducedMotion],
  );
  useEffect(() => () => sources.forEach((source) => source.dispose()), [sources]);
  return sources;
}
