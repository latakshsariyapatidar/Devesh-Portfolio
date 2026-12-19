import { useLenis } from 'lenis/react';
import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from '@/lib/gsap.js';

/** Scroll offset of every history entry, so Back returns to where you left. */
const savedOffsets = new Map();
const INSTANT = { immediate: true, force: true };

/** Runs the callback once the #target is on the page, which can take a while if its code is still loading. */
function whenPresent(hash, callback) {
  let frame;
  const check = () => {
    if (!hash || document.querySelector(hash)) callback();
    else frame = requestAnimationFrame(check);
  };
  frame = requestAnimationFrame(check);
  return () => cancelAnimationFrame(frame);
}

/**
 * Same page: glides to the #target of the link. New page: jumps into place while the
 * transition covers the screen. Returns the callback to run once the old page is gone.
 */
export function useRouteScroll() {
  const lenis = useLenis();
  const isBackOrForward = useNavigationType() === 'POP';
  const { hash, key } = useLocation();
  const cancelJump = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (!lenis) return undefined;
    return () => savedOffsets.set(key, lenis.scroll);
  }, [lenis, key]);

  useEffect(() => {
    if (!lenis || !hash) return undefined;
    return whenPresent(hash, () => {
      // The page may have just appeared, so the old height no longer counts.
      lenis.resize();
      lenis.scrollTo(hash, { duration: 1.4 });
    });
  }, [lenis, hash, key]);

  useEffect(() => () => cancelJump.current?.(), [key]);

  return useCallback(() => {
    const target = (isBackOrForward && savedOffsets.get(key)) || hash || 0;
    lenis?.scrollTo(0, INSTANT);

    cancelJump.current = whenPresent(hash, () => {
      lenis?.resize();
      ScrollTrigger.refresh();
      lenis?.scrollTo(target, INSTANT);
    });
  }, [lenis, hash, key, isBackOrForward]);
}
