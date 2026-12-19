import { useLenis } from 'lenis/react';
import { useCallback, useEffect, useState } from 'react';

const HEADER_MIDDLE = 30;
const SETTLE_MS = 700;

const isUnderHeader = (section) => {
  const { top, bottom } = section.getBoundingClientRect();
  return top <= HEADER_MIDDLE && bottom > HEADER_MIDDLE;
};

/**
 * tone: 'light' while a section marked data-dark is under the header, 'ink' otherwise.
 * isHidden: true while scrolling down, so the links never sit on top of the content.
 * layoutKey: change it when the page changes without scrolling.
 */
export function useHeaderState(layoutKey) {
  const [tone, setTone] = useState('ink');
  const [isHidden, setIsHidden] = useState(false);

  const updateTone = useCallback(() => {
    const isDark = [...document.querySelectorAll('[data-dark]')].some(isUnderHeader);
    setTone(isDark ? 'light' : 'ink');
  }, []);

  useLenis(({ direction, scroll }) => {
    updateTone();
    if (direction !== 0) setIsHidden(direction > 0 && scroll > HEADER_MIDDLE);
  });

  useEffect(() => {
    const id = setTimeout(updateTone, SETTLE_MS);
    return () => clearTimeout(id);
  }, [layoutKey, updateTone]);

  return { tone, isHidden };
}
