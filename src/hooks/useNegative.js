import { useEffect, useState } from 'react';

/** Flips the whole site into its own negative. */
export function useNegative() {
  const [isNegative, setIsNegative] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.negative = isNegative;
  }, [isNegative]);

  return [isNegative, () => setIsNegative((value) => !value)];
}
