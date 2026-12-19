import { useReducedMotion } from 'motion/react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { trim } from '@/content/home.js';
import { Flip, useGSAP } from '@/lib/gsap.js';
import { clamp } from '@/lib/math.js';

const PASSES = trim.labels.length - 1;
/** Each pass takes two beats: mark the words, then cut them. */
const BEATS = PASSES * 2 + 1;

const WORDS = trim.segments.flatMap(({ text, cut = Infinity }, segment) =>
  text.split(' ').map((word, index) => ({ id: `${segment}-${index}`, word, cut })),
);

/** Turns scroll progress into an edit of the sentence and animates every ripple. */
export function useTrim(textRef) {
  const reducedMotion = useReducedMotion();
  const [beat, setBeat] = useState(0);
  const beatRef = useRef(0);
  const before = useRef(null);

  const onProgress = useCallback(
    (progress) => {
      const next = clamp(Math.floor(progress * BEATS * 1.08), 0, BEATS - 1);
      if (next === beatRef.current) return;
      beatRef.current = next;
      before.current = Flip.getState(textRef.current.children, { simple: true });
      setBeat(next);
    },
    [textRef],
  );

  useGSAP(
    () => {
      if (!before.current || reducedMotion) return;
      Flip.from(before.current, { duration: 0.55, ease: 'expo.out', scale: true, simple: true });
    },
    { dependencies: [beat, reducedMotion], scope: textRef },
  );

  const pass = Math.floor(beat / 2);
  const marking = Math.ceil(beat / 2);

  return useMemo(() => {
    const count = WORDS.filter(({ cut }) => cut > pass).length;
    return {
      onProgress,
      pass,
      label: trim.labels[pass],
      count,
      share: count / WORDS.length,
      words: WORDS.map((item) => ({
        ...item,
        isCut: item.cut <= pass,
        isMarked: item.cut === marking && item.cut > pass,
      })),
    };
  }, [onProgress, pass, marking]);
}
