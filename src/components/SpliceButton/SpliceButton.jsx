import { Link } from 'react-router-dom';
import { cx } from '@/lib/cx.js';
import styles from './SpliceButton.module.css';

/** The site's one button: two offcuts of film that meet on a slanted splice. */
export default function SpliceButton({ to, href, tone = 'ink', className, children, ...rest }) {
  const Element = to ? Link : href ? 'a' : 'button';
  const target = to ? { to } : href ? { href } : { type: 'button' };

  return (
    <Element {...target} className={cx(styles.button, styles[tone], className)} {...rest}>
      <span className={styles.label}>{children}</span>
      <span className={styles.tail} aria-hidden="true" />
    </Element>
  );
}
