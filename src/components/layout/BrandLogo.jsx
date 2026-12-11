import React from 'react';
import { Link } from 'react-router-dom';

const MARK_SRC = '/learnsteer-mark.png';
const SIZE_TRANSITION =
  'transition-[width,height] duration-[260ms] ease-[var(--ease-modal)] motion-reduce:transition-none';

// Mirrors the landing header (LandingPage.jsx) and footer (LandingContent.jsx).
const VARIANTS = {
  header: {
    link: 'flex items-center gap-[13px] max-[420px]:gap-2',
    mark: `drop-shadow-[0_6px_14px_rgba(30,120,200,0.28)] object-contain ${SIZE_TRANSITION}`,
    markFull: 'w-[54px] h-[54px] max-[420px]:w-9 max-[420px]:h-9',
    markCompact: 'w-10 h-10 max-[420px]:w-[30px] max-[420px]:h-[30px]',
    markIntrinsic: 54,
    // The visible wordmark names the link, so the mark is decorative.
    alt: '',
    loading: 'eager',
    wordmark: 'text-[22px] font-extrabold tracking-[-0.4px] text-brand-ink flex items-center gap-2 whitespace-nowrap',
    badge: 'inline-flex h-5 max-[360px]:hidden items-center px-2 rounded-[7px] bg-gradient-to-br from-sky-1 to-sky-2 text-white text-[11px] font-bold shadow-[0_4px_10px_rgba(30,120,200,0.35)]',
    tagline: 'mt-[5px] text-[11px] font-semibold text-brand-slate tracking-[0.2px] max-[380px]:hidden',
  },
  footer: {
    link: 'inline-flex items-center gap-2.5 group flex-none',
    mark: 'object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-300 ease-out',
    markFull: 'w-[52px] h-[52px]',
    markIntrinsic: 52,
    alt: '',
    loading: 'lazy',
    wordmark: 'font-heading font-extrabold text-[19px] text-brand-ink flex items-center gap-1.5 tracking-tight',
    badge: 'inline-flex h-4 items-center px-1.5 rounded-[5px] bg-gradient-to-br from-sky-1 to-sky-2 text-white text-[10px] font-bold shadow-xs',
    tagline: 'mt-1 text-[10.5px] font-semibold text-brand-slate tracking-wide',
  },
};

/**
 * Learn-Steer mark + "Learn-Steer 2.0 / by Sasnaka Sansada" wordmark, linking home.
 * @param {{ variant?: 'header' | 'footer', compact?: boolean }} props
 *   compact: the smaller mark used once the page has scrolled (header only;
 *   variants without markCompact ignore it).
 */
export default function BrandLogo({ variant = 'header', compact = false }) {
  const styles = VARIANTS[variant];
  const markSize = compact && styles.markCompact ? styles.markCompact : styles.markFull;

  return (
    <Link to="/" className={styles.link}>
      <img
        src={MARK_SRC}
        alt={styles.alt}
        width={styles.markIntrinsic}
        height={styles.markIntrinsic}
        loading={styles.loading}
        decoding="async"
        className={`${styles.mark} ${markSize}`}
      />
      <span className="flex flex-col leading-none">
        <span className={styles.wordmark}>
          Learn-Steer
          <span className={styles.badge}>2.0</span>
        </span>
        <span className={styles.tagline}>by Sasnaka Sansada</span>
      </span>
    </Link>
  );
}
