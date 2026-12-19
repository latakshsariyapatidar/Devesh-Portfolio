import ScrollVelocity from '@/components/reactbits/ScrollVelocity.jsx';
import { kinds } from '@/content/home.js';
import styles from './Kinds.module.css';

const HALF = Math.ceil(kinds.length / 2);
const ROWS = [kinds.slice(0, HALF), kinds.slice(HALF)];

const renderRow = (row) =>
  row.map((kind) => (
    <span key={kind} className={styles.kind}>
      {kind}
    </span>
  ));

export default function Kinds() {
  return (
    <div className={styles.section} data-dark>
      <h2 className="sr-only">What I edit</h2>
      <ScrollVelocity
        texts={ROWS.map(renderRow)}
        velocity={45}
        numCopies={4}
        parallaxClassName={styles.row}
        scrollerClassName={styles.scroller}
        skewWithVelocity={10}
      />
    </div>
  );
}
