import { useEffect, useState } from 'react';

const isPast = (threshold) => typeof window !== 'undefined' && window.scrollY > threshold;

/**
 * True once the window has scrolled more than `threshold` px.
 * @param {number} threshold
 * @param {{ enabled?: boolean }} [options] when false, always returns false and
 *   attaches no listener.
 */
export default function useScrolledPast(threshold, { enabled = true } = {}) {
  const [scrolled, setScrolled] = useState(() => enabled && isPast(threshold));

  useEffect(() => {
    if (!enabled) return undefined;
    const update = () => setScrolled(isPast(threshold));
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [threshold, enabled]);

  return enabled && scrolled;
}
