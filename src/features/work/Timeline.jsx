import styles from './Timeline.module.css';

export default function Timeline({ clips, active, needleRef, timecodeRef, onSelect }) {
  return (
    <div className={styles.timeline}>
      <span ref={timecodeRef} className={styles.timecode} aria-hidden="true">
        00:00:00:00
      </span>
      <div className={styles.track}>
        <ol className={styles.clips}>
          {clips.map(({ project, width }, index) => (
            <li key={project.slug} style={{ width: `${width * 100}%` }}>
              <button
                type="button"
                className={styles.clip}
                aria-label={`Go to ${project.title}`}
                aria-current={index === active || undefined}
                onClick={() => onSelect(index)}
              >
                <span>{project.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <span ref={needleRef} className={styles.needle} aria-hidden="true" />
      </div>
    </div>
  );
}
