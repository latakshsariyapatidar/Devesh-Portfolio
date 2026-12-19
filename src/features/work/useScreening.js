import { useCallback, useMemo, useRef, useState } from 'react';
import { clamp, progressBetween } from '@/lib/math.js';
import { formatTimecode } from '@/lib/time.js';

/** Share of each project's scroll that is held before the next one comes in. */
const HOLD = 0.6;

/** Short films stay clickable next to long ones when widths grow with the square root. */
const getClipWeight = ({ runtime }) => Math.sqrt(runtime);

function layOutClips(projects) {
  const total = projects.reduce((sum, project) => sum + getClipWeight(project), 0);
  let start = 0;
  let startTime = 0;

  return projects.map((project) => {
    const clip = { project, start, width: getClipWeight(project) / total, startTime };
    start += clip.width;
    startTime += project.runtime;
    return clip;
  });
}

/** Maps scroll progress onto the timeline: which project, which cut, and where the playhead is. */
export function useScreening(projects) {
  const [active, setActive] = useState(0);
  const playhead = useRef({ index: 0, mix: 0 });
  const needleRef = useRef(null);
  const timecodeRef = useRef(null);
  const clips = useMemo(() => layOutClips(projects), [projects]);

  const onProgress = useCallback(
    (progress) => {
      const last = projects.length - 1;
      const position = clamp(progress) * projects.length;
      const index = Math.min(Math.floor(position), last);
      const local = position - index;
      const mix = index < last ? progressBetween(local, HOLD, 1) : 0;
      const { start, width, startTime, project } = clips[index];

      Object.assign(playhead.current, { index, mix });
      setActive(mix > 0.5 ? index + 1 : index);
      needleRef.current.style.left = `${(start + width * local) * 100}%`;
      timecodeRef.current.textContent = formatTimecode(startTime + project.runtime * local);
    },
    [clips, projects.length],
  );

  return { active, clips, onProgress, playhead, needleRef, timecodeRef };
}
