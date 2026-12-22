import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Scroll the window to the top once, when the calling component mounts.
 *
 * Skipped when the URL has a hash (SiteLink / the browser scroll to the
 * target) and on POP navigations (first load, back/forward), where the
 * browser restores the previous scroll position itself.
 * Uses `behavior: 'auto'`: an instant jump, never animated, so it is safe
 * under prefers-reduced-motion.
 */
export default function useScrollToTopOnMount() {
  const { hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash || navigationType === 'POP') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    // Mount only: re-renders and later location changes must not scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
