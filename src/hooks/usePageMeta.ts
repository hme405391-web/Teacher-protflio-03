import { useEffect } from 'react';
import { FACULTY_DATA } from '../data/faculty';

export function usePageMeta(pageTitle: string, description?: string) {
  useEffect(() => {
    const suffix = FACULTY_DATA.isDemoData ? ' (Demo)' : '';
    document.title = pageTitle
      ? `${pageTitle} | ${FACULTY_DATA.name}${suffix}`
      : `${FACULTY_DATA.name} — Faculty Portfolio${suffix}`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [pageTitle, description]);
}
