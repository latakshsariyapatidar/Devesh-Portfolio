import 'lenis/dist/lenis.css';
import { ReactLenis, useLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef } from 'react';
import { ScrollTrigger, gsap } from '@/lib/gsap.js';

/** One clock for everything: GSAP's ticker drives Lenis, and Lenis drives ScrollTrigger. */
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const options = useMemo(
    () => ({ autoRaf: false, lerp: reducedMotion ? 1 : 0.11, smoothWheel: !reducedMotion }),
    [reducedMotion],
  );

  useEffect(() => {
    // Read the instance on every tick: ReactLenis may replace it.
    const raf = (seconds) => lenisRef.current?.lenis?.raf(seconds * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(raf);
  }, []);

  return (
    <ReactLenis root ref={lenisRef} options={options}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}
