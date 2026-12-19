import { useEffect } from 'react';
import { site } from '@/content/site.js';

const DEFAULT_TITLE = `${site.name}, ${site.role.toLowerCase()}`;

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
