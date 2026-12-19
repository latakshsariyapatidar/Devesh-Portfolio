import { motion } from 'motion/react';
import styles from './SpliceTransition.module.css';

const EASE = [0.76, 0, 0.18, 1];

/** Two strips cross the screen; the second trails the first by a few frames. */
const STRIPS = [
  { tone: 'mask', clearDelay: 0.08, coverDelay: 0 },
  { tone: 'ink', clearDelay: 0, coverDelay: 0.08 },
];

const stripVariants = {
  covering: { x: '0%' },
  clear: ({ clearDelay }) => ({
    x: '115%',
    transition: { duration: 0.6, ease: EASE, delay: clearDelay },
  }),
  cover: ({ coverDelay }) => ({
    x: ['-115%', '0%'],
    transition: { duration: 0.5, ease: EASE, delay: coverDelay },
  }),
};

/** Wraps a page and covers the cut between two routes. Use inside AnimatePresence. */
export default function SpliceTransition({ children }) {
  return (
    <motion.div initial="covering" animate="clear" exit="cover">
      {children}
      <div className={styles.layer} aria-hidden="true">
        {STRIPS.map((strip) => (
          <motion.div key={strip.tone} className={styles[strip.tone]} custom={strip} variants={stripVariants} />
        ))}
      </div>
    </motion.div>
  );
}
