import { useRef } from 'react';
import SpliceButton from '@/components/SpliceButton/SpliceButton.jsx';
import { hero } from '@/content/home.js';
import { site } from '@/content/site.js';
import { ScrollTrigger, useGSAP } from '@/lib/gsap.js';
import HeroScene from './HeroScene.jsx';
import styles from './Hero.module.css';
import { useLoupe } from './useLoupe.js';

export default function Hero() {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const scroll = useRef(0);
  const loupe = useLoupe(stageRef, ringRef);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: stageRef.current,
      start: 'top top',
      end: 'bottom top',
      onUpdate: ({ progress }) => {
        scroll.current = progress;
      },
    });
  });

  return (
    <section ref={stageRef} className={styles.hero}>
      <h1 className="sr-only">
        {site.name}, {site.role.toLowerCase()}
      </h1>
      <HeroScene className={styles.scene} loupe={loupe} scroll={scroll} />
      <div ref={ringRef} className={styles.loupe} aria-hidden="true" />
      <div className={styles.footer}>
        <p className={styles.intro}>{hero.intro}</p>
        <p className={styles.hint}>{hero.hint}</p>
        <SpliceButton to="/#work">{hero.cta}</SpliceButton>
      </div>
    </section>
  );
}
