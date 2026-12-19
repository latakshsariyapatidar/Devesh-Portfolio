import { Link, useLocation } from 'react-router-dom';
import { navigation, site } from '@/content/site.js';
import { useHeaderState } from '@/hooks/useHeaderState.js';
import { useNegative } from '@/hooks/useNegative.js';
import styles from './Header.module.css';

export default function Header() {
  const [isNegative, toggleNegative] = useNegative();
  const { pathname } = useLocation();
  const { tone, isHidden } = useHeaderState(pathname);

  return (
    <header className={styles.header} data-tone={tone} data-hidden={isHidden || undefined}>
      <Link to="/" className={styles.name}>
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className={styles.links}>
          {navigation.map(({ label, target }) => (
            <li key={target}>
              <Link to={`/#${target}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className={styles.toggle} aria-pressed={isNegative} onClick={toggleNegative}>
        Negative
      </button>
    </header>
  );
}
