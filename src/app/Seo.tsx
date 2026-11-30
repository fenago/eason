import { useEffect } from 'react';
import type { PageMeta } from '../lib/seo';

/** Keeps <title> and description in sync on client-side navigation (prerender writes the initial tags). */
export function Seo({ meta }: { meta: PageMeta }) {
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [meta]);
  return null;
}
