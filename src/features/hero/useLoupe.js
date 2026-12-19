import { useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { gsap, useGSAP } from '@/lib/gsap.js';

const RADIUS = { fine: 105, coarse: 62 };
/** Where the loupe lies when nobody is holding it, as a share of the stage. */
const REST = { x: 0.785, y: 0.63 };
/** Seconds to wait for the countdown to clear the screen. */
const ENTRANCE_DELAY = 1.2;

/**
 * Drives the loupe. With a mouse it waits on the strip, then follows the pointer; on touch screens it
 * wanders over the strip on its own. Returns the live values the shader reads.
 */
export function useLoupe(stageRef, ringRef) {
  const hasPointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const loupe = useRef({ x: -999, y: -999, nx: 0, ny: 0, radius: 0 });

  useGSAP(
    (_, contextSafe) => {
      const stage = stageRef.current;
      const state = loupe.current;
      const radius = hasPointer ? RADIUS.fine : RADIUS.coarse;

      const draw = () =>
        gsap.set(ringRef.current, {
          x: state.x,
          y: state.y,
          scale: state.radius / RADIUS.fine,
          autoAlpha: state.radius > 1 ? 1 : 0,
        });
      const tweenTo = (vars) => gsap.to(state, { ...vars, overwrite: 'auto', onUpdate: draw });
      draw();

      if (!hasPointer) {
        Object.assign(state, { x: stage.clientWidth * 0.2, y: stage.clientHeight * 0.3 });
        tweenTo({ radius, duration: 0.8, delay: ENTRANCE_DELAY });
        gsap.to(state, {
          keyframes: {
            x: [0.2, 0.55, 0.8, 0.45, 0.2].map((k) => stage.clientWidth * k),
            y: [0.3, 0.34, 0.5, 0.66, 0.3].map((k) => stage.clientHeight * k),
            ease: 'sine.inOut',
          },
          duration: 14,
          repeat: -1,
          delay: ENTRANCE_DELAY,
          onUpdate: draw,
        });
        return undefined;
      }

      const rest = () => ({
        x: stage.clientWidth * REST.x,
        y: stage.clientHeight * REST.y,
        nx: 0,
        ny: 0,
      });
      Object.assign(state, rest());
      tweenTo({ radius, duration: 0.8, ease: 'back.out(1.6)', delay: ENTRANCE_DELAY });

      const move = contextSafe((event) => {
        const box = stage.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        state.nx = (x / box.width) * 2 - 1;
        state.ny = 1 - (y / box.height) * 2;
        tweenTo({ x, y, radius, duration: 0.35, ease: 'power3.out' });
      });
      const leave = contextSafe(() => tweenTo({ ...rest(), duration: 0.9, ease: 'power3.inOut' }));

      stage.addEventListener('pointermove', move);
      stage.addEventListener('pointerleave', leave);
      return () => {
        stage.removeEventListener('pointermove', move);
        stage.removeEventListener('pointerleave', leave);
      };
    },
    { scope: stageRef, dependencies: [hasPointer], revertOnUpdate: true },
  );

  return loupe;
}
