import { useLenis } from 'lenis/react';
import { useCallback } from 'react';

/** Returns a function that glides to a share (0..1) of a tall, sticky section. */
export function useSectionScroll(sectionId) {
  const lenis = useLenis();

  return useCallback(
    (share) => {
      const { offsetTop, offsetHeight } = document.getElementById(sectionId);
      lenis?.scrollTo(offsetTop + (offsetHeight - window.innerHeight) * share, { duration: 1.2 });
    },
    [lenis, sectionId],
  );
}
