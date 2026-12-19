import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { useVideoSources } from '@/hooks/useVideoSources.js';
import FullscreenQuad from '@/three/canvas/FullscreenQuad.jsx';
import { createUniforms, setUniforms } from '@/three/uniforms.js';
import fragmentShader from './monitor.frag?raw';
import { getTransitionIndex } from './transitions.js';

const UNIFORMS = {
  uFrom: null,
  uTo: null,
  uFromAspect: 1,
  uToAspect: 1,
  uAspect: 1,
  uMix: 0,
  uKind: 0,
};

/** Full-bleed screen. playhead is a ref: { index, mix } describing which cut we are on. */
export default function Monitor({ projects, playhead }) {
  const size = useThree((state) => state.size);
  const frameloop = useThree((state) => state.frameloop);
  const materialRef = useRef(null);
  const sources = useVideoSources(projects);
  const uniforms = useMemo(() => createUniforms(UNIFORMS), []);

  // The render loop stops off screen, so the videos have to be stopped with it.
  useEffect(() => {
    if (frameloop === 'never') sources.forEach((source) => source.pause());
  }, [frameloop, sources]);

  useFrame(() => {
    const { index, mix } = playhead.current;
    const from = sources[index];
    const to = sources[index + 1] ?? from;

    sources.forEach((source) => {
      if (source === from || (source === to && mix > 0)) source.play();
      else source.pause();
    });

    setUniforms(materialRef.current, {
      uFrom: from.texture,
      uTo: to.texture,
      uFromAspect: from.aspect,
      uToAspect: to.aspect,
      uAspect: size.width / size.height,
      uMix: mix,
      uKind: getTransitionIndex(projects[index + 1]?.transition),
    });
  });

  return <FullscreenQuad ref={materialRef} uniforms={uniforms} fragmentShader={fragmentShader} />;
}
