// Shared class groups for the logged-out content pages (Contact, About).
// Mirrors the landing page and Register: brand-ink pills, sky accents,
// radii from the design tokens (rounded-sm = 13px, rounded-lg = 26px, pill).

const PILL_BASE =
  'inline-flex items-center justify-center gap-2 rounded-pill font-bold text-sm transition-colors duration-200';

// Primary action on light surfaces (Register "Create account").
export const PILL_PRIMARY = `${PILL_BASE} px-7 py-3 min-h-[48px] bg-brand-ink text-white shadow-pill-sm hover:bg-brand-navy hover:shadow-pill-sm-hover`;

// Secondary action on light surfaces: white with a thin border.
export const PILL_SECONDARY = `${PILL_BASE} px-7 py-3 min-h-[48px] bg-white text-brand-ink border border-[#C3C6D7] hover:bg-[#EEF1F5] hover:border-slate-400`;

// Actions on the navy card (landing "Ready to start practicing?").
export const PILL_ON_DARK = `${PILL_BASE} px-6 py-3 bg-white text-brand-ink hover:bg-slate-100`;
export const PILL_ON_DARK_OUTLINE = `${PILL_BASE} px-6 py-3 border border-white/25 text-white hover:bg-white/10`;

// Small uppercase badge used for hero eyebrows and section labels.
export const BADGE =
  'inline-flex items-center gap-2 rounded-pill border border-sky-1/25 bg-sky-1/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-deep';

// Neutral content card and the square icon tile that sits inside it.
export const CARD = 'rounded-lg border border-slate-200/80 bg-white';
export const ICON_TILE =
  'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-sky-1/10 text-sky-2';

// Compact contact card (Contact page): small icon column beside a
// label -> value -> detail stack, with a note or link pinned to the bottom.
export const INFO_CARD = `${CARD} flex h-full gap-4 p-5 sm:p-6`;
export const INFO_CARD_ICON =
  'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm bg-sky-1/10 text-sky-2';
export const INFO_CARD_LABEL = 'text-sm font-semibold text-slate-500';
const VALUE_TEXT = 'text-base font-bold text-brand-ink';
export const INFO_CARD_VALUE = `mt-1 block ${VALUE_TEXT}`;
// Info-card links use a 40px (not 44px) hit area on purpose: the cards are compact.
// Same look as the value; 40px tall tap area, negative margins keep the
// visual spacing equal to INFO_CARD_VALUE (4px below the label).
export const INFO_CARD_VALUE_LINK = `-mb-2 -mt-1 inline-flex min-h-10 w-fit items-center ${VALUE_TEXT} underline-offset-4 hover:text-sky-2 hover:underline`;
export const INFO_CARD_DETAIL = 'mt-1 text-sm text-slate-600';
export const INFO_CARD_FOOTER = 'mt-auto flex items-center gap-1.5 pt-3 text-xs text-slate-500';

// 40px tap area for small inline links; the negative margin keeps the
// visual line height unchanged.
export const TAP_TARGET = '-my-2 inline-flex min-h-10 items-center';

// Navy feature card (landing CTA treatment).
export const NAVY_CARD = 'rounded-lg bg-brand-ink text-white';

// Inline text link on white surfaces.
export const TEXT_LINK = 'font-bold text-sky-2 hover:text-sky-deep hover:underline';
