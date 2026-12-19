import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView.js';
import { getMedia } from '@/lib/media.js';

/** Silent loop of a project that only plays while it is on screen. */
export default function PreviewVideo({ slug, className }) {
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(videoRef);
  const { preview, poster } = getMedia(slug);

  useEffect(() => {
    const video = videoRef.current;
    if (inView && !reducedMotion) video.play().catch(() => {});
    else video.pause();
  }, [inView, reducedMotion]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={preview}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  );
}
