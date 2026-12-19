import { useRef } from 'react';
import { cx } from '@/lib/cx.js';
import { ScrollTrigger, useGSAP } from '@/lib/gsap.js';
import styles from './StickyStage.module.css';

/**
 * A tall section whose content stays on screen while it is scrolled through.
 * onProgress receives 0..1 on every scroll update and should write to refs, not state.
 */
export default function StickyStage({ id, screens, onProgress, className, children, ...rest }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const report = ({ progress }) => onProgress(progress);
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: report,
        onRefresh: report,
      });
    },
    { dependencies: [onProgress, screens], revertOnUpdate: true },
  );

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      style={{ '--screens': screens }}
      {...rest}
    >
      <div className={cx(styles.stage, className)}>{children}</div>
    </section>
  );
}
