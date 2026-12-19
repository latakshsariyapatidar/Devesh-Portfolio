import { Canvas } from '@react-three/fiber';
import { useRef } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary.jsx';
import { useInView } from '@/hooks/useInView.js';

const GL = { antialias: true, alpha: true, powerPreference: 'high-performance' };

/** Canvas that mounts shortly before it is needed and only renders while visible. */
export default function Scene({ className, camera, maxDpr = 1.75, fallback, children, ...rest }) {
  const hostRef = useRef(null);
  const near = useInView(hostRef, '60%');
  const visible = useInView(hostRef);

  return (
    <div ref={hostRef} className={className} aria-hidden="true">
      <ErrorBoundary fallback={fallback}>
        {near && (
          <Canvas
            flat
            gl={GL}
            dpr={[1, maxDpr]}
            camera={camera}
            frameloop={visible ? 'always' : 'never'}
            {...rest}
          >
            {children}
          </Canvas>
        )}
      </ErrorBoundary>
    </div>
  );
}
