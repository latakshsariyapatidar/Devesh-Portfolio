import { useRef } from 'react';
import VariableProximity from '@/components/reactbits/VariableProximity.jsx';
import { site } from '@/content/site.js';
import styles from './Footer.module.css';

const LINKS = [...(site.email ? [{ label: site.email, href: `mailto:${site.email}` }] : []), ...site.socials];

/** The end card. */
export default function Footer() {
  const footerRef = useRef(null);

  return (
    <footer id="contact" ref={footerRef} className={styles.footer} data-dark>
      <p className={styles.brand}>
        <VariableProximity
          label={site.brand}
          fromFontVariationSettings="'wght' 900, 'wdth' 60"
          toFontVariationSettings="'wght' 900, 'wdth' 110"
          containerRef={footerRef}
          radius={260}
          falloff="gaussian"
        />
      </p>
      <ul className={styles.links}>
        {LINKS.map(({ label, href }) => (
          <li key={label}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
