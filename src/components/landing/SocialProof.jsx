import React, { useEffect, useMemo, useRef, useState } from 'react';

/*
 * HERO_PILL_ITEMS: the short messages that rotate in the pill above the hero
 * headline. Owner-editable.
 * - Every message must be TRUE today. No live counters, no invented names.
 * - Numbers (the student count) must be confirmed by the Foundation before
 *   launch; 1,000+ is the owner's current figure (Dec 2026).
 * - Keep each message at or under ~26 characters so the pill fits a 320px
 *   phone; the pill reserves the width of the longest message.
 * - tone: 'live' = green dot that softly pulses, 'soon' = amber dot, still.
 * - The first item is what screen readers and reduced-motion users see first.
 */
const HERO_PILL_ITEMS = [
  { tone: 'live', before: 'Join ', strong: '1,000+', after: ' A/L students' },
  { tone: 'live', before: '', strong: 'Biological Science', after: ' is live' },
  { tone: 'live', before: '', strong: '100% Free', after: ' A/L prep' },
  { tone: 'live', before: 'Keep your ', strong: 'daily streak', after: ' alive' },
  { tone: 'live', before: 'Climb the ', strong: 'island ranks', after: '' },
  { tone: 'live', before: 'Master ', strong: 'MCQs', after: ' faster' },
  { tone: 'live', before: 'Built by ', strong: 'A/L top rankers', after: '' },
  { tone: 'soon', before: '', strong: '2 more streams', after: ' coming soon' },
];

const ROTATE_MS = 4000;
// Stop after two full loops and settle on the first message (WCAG 2.2.2:
// auto-moving content should not run indefinitely without a pause control).
const MAX_STEPS = HERO_PILL_ITEMS.length * 2;

const plain = (m) => `${m.before}${m.strong}${m.after}`;

export default function SocialProof() {
  const [active, setActive] = useState(0);
  const [studentCount, setStudentCount] = useState(null);

  // Read daily-cached Account Created ("signed_up") count served by the frontend container
  useEffect(() => {
    let cancelled = false;
    fetch('/public-metrics.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const count = Number(json?.data?.count);
        if (!cancelled && Number.isFinite(count) && count > 0) {
          setStudentCount(count);
        }
      })
      .catch(() => {
        // Keep fallback value when offline or unreachable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const pillItems = useMemo(() => {
    const label = studentCount ? `${studentCount.toLocaleString()}+` : '1,000+';
    return HERO_PILL_ITEMS.map((item, idx) =>
      idx === 0 ? { ...item, strong: label } : item
    );
  }, [studentCount]);
  // Three independent reasons to pause; the interval reads the combination.
  const hover = useRef(false); // real mouse pointer over the pill
  const kbdFocus = useRef(false); // keyboard-originated focus (:focus-visible)
  const pinned = useRef(false); // explicit pause via click/tap or Enter/Space
  // Mirror of `pinned` for rendering aria-pressed (the interval reads the ref).
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (HERO_PILL_ITEMS.length < 2) return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return undefined;

    let steps = 0;
    const id = window.setInterval(() => {
      if (hover.current || kbdFocus.current || pinned.current || document.hidden) return;
      steps += 1;
      setActive((i) => (i + 1) % HERO_PILL_ITEMS.length);
      if (steps >= MAX_STEPS) window.clearInterval(id);
    }, ROTATE_MS);

    const onChange = () => {
      if (mq.matches) {
        window.clearInterval(id);
        setActive(0);
      }
    };
    mq?.addEventListener?.('change', onChange);
    return () => {
      window.clearInterval(id);
      mq?.removeEventListener?.('change', onChange);
    };
  }, []);

  // Hover only counts for a real mouse (touch fires emulated pointer/mouse
  // events, which previously cancelled the tap's toggle).
  const onPointerEnter = (e) => {
    if (e.pointerType === 'mouse') hover.current = true;
  };
  const onPointerLeave = (e) => {
    if (e.pointerType === 'mouse') hover.current = false;
  };
  // Focus pauses only when it came from the keyboard; a tap also focuses the
  // pill but must not pause by itself (the click decides).
  const onFocus = (e) => {
    try {
      kbdFocus.current = e.currentTarget.matches(':focus-visible');
    } catch {
      kbdFocus.current = false;
    }
  };
  const onBlur = () => {
    kbdFocus.current = false;
  };
  const togglePinned = () => {
    pinned.current = !pinned.current;
    setIsPinned(pinned.current);
  };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.key === ' ') e.preventDefault(); // don't scroll the page
      togglePinned();
    }
  };
  const tone = pillItems[active].tone;

  return (
    <div
      className="ls-hero-pill smooth-hover-zoom inline-flex items-center gap-2 sm:gap-[11px] mb-3 sm:mb-4 pl-1.5 sm:pl-2 pr-3 sm:pr-4 py-1.5 rounded-pill
                 bg-white/80 backdrop-blur-xs border border-[#E9EEF4] shadow-proof max-w-full cursor-default"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onClick={togglePinned}
      onKeyDown={onKeyDown}
      tabIndex={0}
      // Accessible name comes from the content: only the sr-only message string
      // (the visual stack is aria-hidden, avatars have alt=""); no aria-label.
      role="button"
      aria-pressed={isPinned}
    >
      <div className="flex flex-none">
        {[0, 1, 2, 3].map((i) => (
          <img
            key={i}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover
                        ${i > 0 ? '-ml-[8px] sm:-ml-[10px]' : ''}
                        ${i === 3 ? 'max-[360px]:hidden' : ''}
                        shadow-[0_2px_6px_rgba(15,42,68,0.18)] bg-[#EAF2FB]`}
            src={`/images/landing-avatars/avatar-${i + 1}.jpg`}
            alt=""
            width={32}
            height={32}
            loading="eager"
            decoding="async"
          />
        ))}
      </div>

      <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
        <span
          aria-hidden="true"
          className={`ls-hero-pill-dot flex-none ${tone === 'live' ? 'is-live animate-soft-pulse' : 'is-soon'}`}
        />
        {/* Screen readers get every message once, as static text; no live region. */}
        <span className="sr-only">{pillItems.map(plain).join('. ')}</span>
        {/* Visual stack: all messages share one grid cell, so the pill keeps the
            width of the longest one and the headline never shifts. */}
        <span
          aria-hidden="true"
          className="ls-hero-pill-stack text-[11.5px] sm:text-[13px] font-semibold text-brand-slate whitespace-nowrap"
        >
          {pillItems.map((m, i) => (
            <span
              key={plain(m)}
              className={`ls-hero-pill-msg ${i === active ? 'is-active' : i < active ? 'is-before' : ''}`}
            >
              {m.before}
              <b className="text-brand-ink font-extrabold">{m.strong}</b>
              {m.after}
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}
