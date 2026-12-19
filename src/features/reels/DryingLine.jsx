import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { useVideoSources } from '@/hooks/useVideoSources.js';
import ReelStrip from './ReelStrip.jsx';

/** Reels hung up like freshly developed film, one strip each. */
export default function DryingLine({ projects, position, onOpen }) {
  const sources = useVideoSources(projects);
  const frameloop = useThree((state) => state.frameloop);

  // The render loop stops off screen, so the videos have to be stopped with it.
  useEffect(() => {
    if (frameloop === 'never') sources.forEach((source) => source.pause());
  }, [frameloop, sources]);

  return projects.map((project, index) => (
    <ReelStrip
      key={project.slug}
      source={sources[index]}
      index={index}
      position={position}
      onOpen={() => onOpen(index)}
    />
  ));
}
