'use client';
import { useEffect } from 'react';
import { navigateAnchor } from '@/lib/navigate-anchor';

/** Restore the same anchor alignment on direct loads and browser back/forward. */
export function AnchorNavigation() {
  useEffect(() => {
    let disposed = false,
      frame = 0;
    const restore = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!disposed && location.hash)
          navigateAnchor(location.hash, false, 'instant', false);
      });
    };
    void document.fonts.ready.then(restore);
    window.addEventListener('popstate', restore);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('popstate', restore);
    };
  }, []);
  return null;
}
