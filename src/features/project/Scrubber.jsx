import { useRef } from 'react';
import { getMedia } from '@/lib/media.js';
import { gsap, useGSAP } from '@/lib/gsap.js';
import styles from './Scrubber.module.css';

/** Stills from the whole film. Drag across them to move the player. */
export default function Scrubber({ videoRef, slug, format, runtime }) {
  const rootRef = useRef(null);
  const inputRef = useRef(null);

  useGSAP(
    () => {
      const follow = () => {
        const { currentTime, duration } = videoRef.current;
        const share = duration ? currentTime / duration : 0;
        rootRef.current.style.setProperty('--played', share);
        inputRef.current.value = currentTime;
      };
      gsap.ticker.add(follow);
      return () => gsap.ticker.remove(follow);
    },
    { dependencies: [slug] },
  );

  return (
    <div ref={rootRef} className={styles.scrubber} data-format={format}>
      <img src={getMedia(slug).scrubber} alt="" />
      <input
        ref={inputRef}
        type="range"
        min={0}
        max={runtime}
        step={0.01}
        defaultValue={0}
        aria-label="Position in the film"
        onChange={(event) => {
          videoRef.current.currentTime = Number(event.target.value);
        }}
      />
      <span className={styles.needle} />
    </div>
  );
}
