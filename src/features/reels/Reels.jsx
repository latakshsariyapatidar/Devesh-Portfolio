import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StickyStage from '@/components/StickyStage/StickyStage.jsx';
import { reels } from '@/content/projects.js';
import { useSectionScroll } from '@/hooks/useSectionScroll.js';
import { holdSteps } from '@/lib/math.js';
import Scene from '@/three/canvas/Scene.jsx';
import DryingLine from './DryingLine.jsx';
import ReelList from './ReelList.jsx';
import styles from './Reels.module.css';

const SECTION_ID = 'reels';
const CAMERA = { position: [0, 0, 9], fov: 35 };
/** Lands a click in the resting part of a reel's share of the scroll. */
const LANDING = 0.18;
const count = reels.length;

export default function Reels() {
  const navigate = useNavigate();
  const scrollTo = useSectionScroll(SECTION_ID);
  const position = useRef(0);
  const [active, setActive] = useState(0);

  const onProgress = useCallback(
    (progress) => {
      position.current = holdSteps(progress, count, 0.45);
      setActive(Math.round(position.current));
    },
    [],
  );

  const select = (index) => scrollTo((index + LANDING) / (count - 0.4));
  const open = (index) => (index === active ? navigate(`/work/${reels[index].slug}`) : select(index));

  return (
    <StickyStage id={SECTION_ID} screens={count * 1.1 + 1} onProgress={onProgress} className={styles.stage}>
      <Scene className={styles.scene} camera={CAMERA}>
        <DryingLine projects={reels} position={position} onOpen={open} />
      </Scene>
      <div className={styles.copy}>
        <h2 className={styles.heading}>Reels</h2>
        <ReelList projects={reels} active={active} onSelect={select} />
      </div>
    </StickyStage>
  );
}
