import SpliceButton from '@/components/SpliceButton/SpliceButton.jsx';
import { formatRuntime } from '@/lib/time.js';
import styles from './ReelList.module.css';

export default function ReelList({ projects, active, onSelect }) {
  return (
    <ol className={styles.list}>
      {projects.map(({ slug, title, kind, runtime, summary }, index) => {
        const isActive = index === active;
        return (
          <li key={slug} data-active={isActive || undefined}>
            <button type="button" className={styles.title} aria-expanded={isActive} onClick={() => onSelect(index)}>
              {title}
            </button>
            <div className={styles.details} inert={!isActive}>
              <div>
                <p className={styles.kind}>
                  {kind}, {formatRuntime(runtime)}
                </p>
                <p>{summary}</p>
                <SpliceButton to={`/work/${slug}`} className={styles.action}>
                  Watch with sound
                </SpliceButton>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
