import SpliceButton from '@/components/SpliceButton/SpliceButton.jsx';
import styles from './DataNotice.module.css';

/** Fills the screen when there is no page or project to show. */
export default function DataNotice({ title, action }) {
  return (
    <section className={styles.notice} role="status" data-dark>
      <p className={styles.title}>{title}</p>
      {action && (
        <SpliceButton tone="table" to={action.to}>
          {action.label}
        </SpliceButton>
      )}
    </section>
  );
}
