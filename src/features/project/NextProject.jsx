import { Link } from 'react-router-dom';
import PreviewVideo from '@/components/PreviewVideo/PreviewVideo.jsx';
import styles from './NextProject.module.css';

const LABELS = { horizontal: 'Next film', vertical: 'Next reel' };

export default function NextProject({ project: { slug, title, format } }) {
  return (
    <Link to={`/work/${slug}`} className={styles.next} data-format={format} data-dark>
      <PreviewVideo slug={slug} className={styles.media} />
      <span className={styles.label}>{LABELS[format]}</span>
      <span className={styles.title}>{title}</span>
    </Link>
  );
}
