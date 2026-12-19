import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { clamp } from '@/lib/math.js';
import film from '@/three/shaders/film.glsl?raw';
import { createUniforms, setUniforms } from '@/three/uniforms.js';
import fragment from './reelStrip.frag?raw';
import vertexShader from './reelStrip.vert?raw';

/** Measured in strip widths. The playing frame is centred on the origin. */
const PITCH = 1.4;
const PICTURE_HEIGHT = 0.76 * (16 / 9);
const TOP = 2.4;
const TAIL = 0.96;
const LENGTH = TOP + TAIL;

/** How far the strips recede and how much they fade while they wait their turn. */
const DEPTH_STEP = 1.2;
const HAZE_STEP = 0.22;

/** Fractions of the visible world: size of the playing frame, its position, and the gap to the next. */
const LAYOUTS = {
  landscape: { height: 0.64, x: 0.07, y: 0.015, gap: 0.33 },
  portrait: { height: 0.46, x: 0, y: 0.14, gap: 0.95 },
};

/** position is a ref holding which reel is in the gate, as a float. */
export default function ReelStrip({ source, index, position, onOpen }) {
  const viewport = useThree((state) => state.viewport);
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const layout = viewport.width > viewport.height ? LAYOUTS.landscape : LAYOUTS.portrait;
  const scale = (viewport.height * layout.height) / PICTURE_HEIGHT;

  const uniforms = useMemo(
    () =>
      createUniforms({
        uMap: null,
        uTime: 0,
        uPhase: index * 1.7,
        uTop: TOP,
        uTail: TAIL,
        uPitch: PITCH,
        uRoll: 0,
        uHaze: 0,
      }),
    [index],
  );

  useFrame(({ clock }) => {
    const distance = index - position.current;
    const waiting = Math.max(distance, 0);
    const wound = Math.max(-distance, 0);
    const mesh = meshRef.current;

    if (Math.abs(distance) < 0.98) source.play();
    else source.pause();

    mesh.visible = wound < 1 && waiting < 3;
    mesh.position.set(
      viewport.width * (layout.x + waiting * layout.gap),
      viewport.height * (layout.y + wound * 1.5),
      -waiting * DEPTH_STEP,
    );

    setUniforms(materialRef.current, {
      uMap: source.texture,
      uTime: clock.elapsedTime,
      uRoll: distance * 2,
      uHaze: clamp(waiting * HAZE_STEP, 0, 0.6),
    });
  });

  return (
    <mesh ref={meshRef} scale={scale} frustumCulled={false} onClick={onOpen}>
      <planeGeometry args={[1, LENGTH, 1, 90]} onUpdate={centreOnFrame} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={[film, fragment].join('\n')}
      />
    </mesh>
  );
}

function centreOnFrame(geometry) {
  if (geometry.userData.isCentred) return;
  geometry.translate(0, (TOP - TAIL) / 2, 0);
  geometry.userData.isCentred = true;
}
