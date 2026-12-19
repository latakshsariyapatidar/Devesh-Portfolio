import { useTexture } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import { DoubleSide, Vector2, Vector3 } from 'three';
import { site } from '@/content/site.js';
import { stripSheet } from '@/lib/media.js';
import { createRibbonGeometry } from '@/three/createRibbonGeometry.js';
import film from '@/three/shaders/film.glsl?raw';
import noise from '@/three/shaders/noise.glsl?raw';
import sheetReader from '@/three/shaders/sheet.glsl?raw';
import { createUniforms, setUniforms } from '@/three/uniforms.js';
import { createEdgePrint } from './createEdgePrint.js';
import { getFilmPath } from './filmPath.js';
import fragment from './filmStrip.frag?raw';
import vertexShader from './filmStrip.vert?raw';

const { url: SHEET_URL, columns: COLUMNS, rows: ROWS } = stripSheet;
const FRAGMENT = [noise, film, sheetReader, fragment].join('\n');
/** Frames to wind the strip so that the red eye lies under the resting loupe. */
const START = -0.25;
const IDLE_SPEED = 0.07;
const SCROLL_TRAVEL = 5;

/** loupe and scroll are refs, read once per frame: { x, y, radius } in CSS pixels and 0..1. */
export default function FilmStrip({ loupe, scroll }) {
  const { viewport, size, gl } = useThree();
  const materialRef = useRef(null);
  const idleSpeed = useReducedMotion() ? 0 : IDLE_SPEED;
  const sheet = useTexture(SHEET_URL);
  const isPortrait = viewport.height > viewport.width;

  const geometry = useMemo(
    () => createRibbonGeometry(getFilmPath(viewport), isPortrait ? viewport.width * 0.36 : viewport.height * 0.31),
    [viewport, isPortrait],
  );
  const edge = useMemo(() => createEdgePrint(site.name), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => edge.dispose(), [edge]);

  const uniforms = useMemo(
    () =>
      createUniforms({
        uSheet: sheet,
        uGrid: new Vector2(COLUMNS, ROWS),
        uEdge: edge,
        uTravel: 0,
        uTime: 0,
        uLoupe: new Vector3(),
      }),
    [sheet, edge],
  );

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    const ratio = gl.getPixelRatio();
    const { x, y, radius } = loupe.current;

    setUniforms(materialRef.current, {
      uTime: time,
      uTravel: START + time * idleSpeed + scroll.current * SCROLL_TRAVEL,
    });
    materialRef.current.uniforms.uLoupe.value.set(x, size.height - y, radius).multiplyScalar(ratio);
  });

  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        side={DoubleSide}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={FRAGMENT}
      />
    </mesh>
  );
}
