import SpliceButton from '@/components/SpliceButton/SpliceButton.jsx';
import StickyStage from '@/components/StickyStage/StickyStage.jsx';
import { useSectionScroll } from '@/hooks/useSectionScroll.js';
import Scene from '@/three/canvas/Scene.jsx';
import Monitor from './Monitor.jsx';
import ProjectTitle from './ProjectTitle.jsx';
import styles from './Screening.module.css';
import Timeline from './Timeline.jsx';
import { useScreening } from './useScreening.js';

const SECTION_ID = 'work';
/** Where inside a project's share of the scroll a click on its clip lands. */
const LANDING = 0.25;

export default function Screening({ projects }) {
  const scrollTo = useSectionScroll(SECTION_ID);
  const { active, clips, onProgress, playhead, needleRef, timecodeRef } = useScreening(projects);

  return (
    <StickyStage
      id={SECTION_ID}
      screens={projects.length * 1.3 + 1}
      onProgress={onProgress}
      className={styles.stage}
      data-dark
    >
      <h2 className="sr-only">Films</h2>
      <Scene className={styles.monitor} maxDpr={1.5}>
        <Monitor projects={projects} playhead={playhead} />
      </Scene>
      <div className={styles.overlay}>
        <div className={styles.heading}>
          <ProjectTitle project={projects[active]} />
          <SpliceButton tone="mask" to={`/work/${projects[active].slug}`}>
            Watch with sound
          </SpliceButton>
        </div>
        <Timeline
          clips={clips}
          active={active}
          needleRef={needleRef}
          timecodeRef={timecodeRef}
          onSelect={(index) => scrollTo((index + LANDING) / projects.length)}
        />
      </div>
    </StickyStage>
  );
}
