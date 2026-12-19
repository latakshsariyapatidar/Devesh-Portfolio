import styles from './ProjectStory.module.css';

export default function ProjectStory({ summary, notes }) {
  return (
    <section className={styles.story}>
      <p className={styles.summary}>{summary}</p>
      <div className={styles.notes}>
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </section>
  );
}
