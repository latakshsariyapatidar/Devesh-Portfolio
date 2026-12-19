import { useFrame } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import Scene from '@/three/canvas/Scene.jsx';
import FilmStrip from './FilmStrip.jsx';
import NameText from './NameText.jsx';

const CAMERA = { position: [0, 0, 9], fov: 35 };
const TILT = 0.05;

function Parallax({ pointer, children }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    const ease = 1 - Math.exp(-delta * 4);
    const { rotation } = groupRef.current;
    rotation.y += (pointer.current.nx * TILT - rotation.y) * ease;
    rotation.x += (-pointer.current.ny * TILT - rotation.x) * ease;
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function HeroScene({ className, loupe, scroll }) {
  return (
    <Scene className={className} camera={CAMERA}>
      <Suspense fallback={null}>
        <Parallax pointer={loupe}>
          <NameText />
          <FilmStrip loupe={loupe} scroll={scroll} />
        </Parallax>
      </Suspense>
    </Scene>
  );
}
