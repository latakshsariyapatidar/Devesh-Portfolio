import { useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap.js';
import styles from './Leader.module.css';

const STORAGE_KEY = 'leader-played';
const COUNT = [3, 2, 1];
const SECONDS_PER_COUNT = 0.42;

/** The countdown on the head of a film print. Plays once per visit while the 3D loads. */
export default function Leader() {
  const reducedMotion = useReducedMotion();
  const [isDone, setIsDone] = useState(() => Boolean(sessionStorage.getItem(STORAGE_KEY)));
  const [number, setNumber] = useState(COUNT[0]);
  const rootRef = useRef(null);
  const sweepRef = useRef(null);
  const isHidden = isDone || reducedMotion;

  useGSAP(
    () => {
      if (isHidden) return;
      const finish = () => {
        sessionStorage.setItem(STORAGE_KEY, 'true');
        setIsDone(true);
      };

      const timeline = gsap.timeline({ onComplete: finish });
      COUNT.forEach((value) => {
        timeline
          .call(setNumber, [value])
          .fromTo(
            sweepRef.current,
            { '--sweep': '0deg' },
            { '--sweep': '360deg', duration: SECONDS_PER_COUNT, ease: 'none' },
          );
      });
      timeline.to(rootRef.current, {
        clipPath: 'polygon(125% 0%, 125% 0%, 100% 100%, 100% 100%)',
        duration: 0.6,
        ease: 'expo.inOut',
      });
    },
    { dependencies: [isHidden] },
  );

  if (isHidden) return null;

  return (
    <div ref={rootRef} className={styles.leader} aria-hidden="true">
      <div ref={sweepRef} className={styles.sweep} />
      <div className={styles.rings} />
      <span className={styles.number}>{number}</span>
    </div>
  );
}
