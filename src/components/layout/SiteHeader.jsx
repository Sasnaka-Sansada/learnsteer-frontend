import React from 'react';
import BrandLogo from './BrandLogo';
import HeaderAction from './HeaderAction';
import useScrolledPast from './useScrolledPast';
import useScrollToTopOnMount from './useScrollToTopOnMount';

const SCROLL_THRESHOLD_PX = 8;

// Bar geometry matches the landing header (1px border included):
// top 22 + 54 + 21 + 1 = 98px (86px at <=420px, where the 42px pill sets the row);
// scrolled 13 + 42 + 12 + 1 = 68px (60px at <=420px).
// The outer <header> always reserves the top height, so shrinking the bar never
// shifts page content and cannot bounce the scroll position near the threshold.
const RESERVED_HEIGHT_TOP = 'h-[98px] max-[420px]:h-[86px]';

const BAR_BASE = [
  'pointer-events-auto absolute inset-x-0 top-0 px-5 sm:px-8 border-b',
  'transition-[padding,background-color,border-color,box-shadow,backdrop-filter]',
  'duration-[260ms] ease-[var(--ease-modal)] motion-reduce:transition-none',
].join(' ');

const BAR_TOP = 'pt-[22px] pb-[21px] bg-transparent backdrop-blur-[0px] border-transparent shadow-none';

const BAR_SCROLLED = [
  'pt-[13px] pb-[12px] max-[420px]:pt-[9px] max-[420px]:pb-[8px]',
  'bg-white/85 backdrop-blur-[12px] border-[#E2E8F0]/80 shadow-[0_4px_20px_-10px_rgba(15,42,68,0.08)]',
].join(' ');

/**
 * Public-page header: the landing header, kept in document flow.
 * @param {{ sticky?: boolean }} props
 *   sticky: stay pinned and turn frosted on scroll (default). When false the
 *   header scrolls away with the page and keeps its top state.
 */
export default function SiteHeader({ sticky = true }) {
  // App.jsx has no route-level scroll reset; every public page mounts this
  // header fresh, so it is the one shared place to start new pages at the top.
  useScrollToTopOnMount();
  const scrolled = useScrolledPast(SCROLL_THRESHOLD_PX, { enabled: sticky });
  const position = sticky ? 'sticky top-0' : 'relative';

  return (
    <header className={`ls-public ${position} z-40 w-full font-body pointer-events-none ${RESERVED_HEIGHT_TOP}`}>
      <nav aria-label="Main" className={`${BAR_BASE} ${scrolled ? BAR_SCROLLED : BAR_TOP}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 max-[360px]:gap-3">
          <BrandLogo variant="header" compact={scrolled} />
          <HeaderAction />
        </div>
      </nav>
    </header>
  );
}
