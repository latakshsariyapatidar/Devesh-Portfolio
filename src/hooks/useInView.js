import { useEffect, useState } from 'react';

/** True while the element is within `margin` of the viewport. */
export function useInView(ref, margin = '0px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: margin,
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);

  return inView;
}
