import { useRef } from 'react';
import { getMedia } from '@/lib/media.js';
import { formatRuntime } from '@/lib/time.js';
import styles from './ProjectPlayer.module.css';
import Scrubber from './Scrubber.jsx';

export default function ProjectPlayer({ project }) {
  const { slug, title, kind, year, runtime, format } = project;
  const { full, poster } = getMedia(slug);
  const videoRef = useRef(null);

  return (
    <header className={styles.player} data-format={format} data-dark>
      <video
        ref={videoRef}
        className={styles.video}
        src={full}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        aria-label={title}
      />
      <Scrubber videoRef={videoRef} slug={slug} format={format} runtime={runtime} />
      <div className={styles.caption}>
        <h1>{title}</h1>
        <p>
          {kind}, {year}. Runs {formatRuntime(runtime)}.
        </p>
      </div>
    </header>
  );
}
