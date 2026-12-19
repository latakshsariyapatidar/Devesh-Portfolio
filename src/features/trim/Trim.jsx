import { useRef } from 'react';
import StickyStage from '@/components/StickyStage/StickyStage.jsx';
import styles from './Trim.module.css';
import { useTrim } from './useTrim.js';

export default function Trim() {
  const textRef = useRef(null);
  const { onProgress, words, pass, label, count, share } = useTrim(textRef);

  return (
    <StickyStage id="approach" screens={4.5} onProgress={onProgress} className={styles.stage}>
      <p ref={textRef} className={styles.text} data-pass={pass}>
        {words.map(({ id, word, isCut, isMarked }) => (
          <span
            key={id}
            data-flip-id={id}
            data-marked={isMarked || undefined}
            className={styles.word}
            hidden={isCut}
          >
            {word}{' '}
          </span>
        ))}
      </p>
      <div className={styles.track}>
        <div className={styles.clip} style={{ '--share': share }}>
          {label}
        </div>
        <span className={styles.count}>{count} words</span>
      </div>
    </StickyStage>
  );
}
