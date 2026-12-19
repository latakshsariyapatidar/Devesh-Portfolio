import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { formatRuntime } from '@/lib/time.js';
import styles from './ProjectTitle.module.css';

const SLANTED = {
  closed: 'polygon(0% -5%, 0% -5%, -12% 105%, -12% 105%)',
  open: 'polygon(0% -5%, 112% -5%, 100% 105%, -12% 105%)',
  gone: 'polygon(112% -5%, 112% -5%, 100% 105%, 100% 105%)',
};

export default function ProjectTitle({ project }) {
  const details = [project.kind, project.year, formatRuntime(project.runtime)];

  return (
    <div className={styles.slot}>
      <AnimatePresence initial={false}>
        <motion.div
          key={project.slug}
          className={styles.title}
          initial={{ clipPath: SLANTED.closed }}
          animate={{ clipPath: SLANTED.open }}
          exit={{ clipPath: SLANTED.gone }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.18, 1] }}
        >
          <ul className={styles.details}>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <h3>
            <Link to={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
