export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1 focus-visible:ring-offset-2";

export const lift =
  "hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100";

export const btnBase = `inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs sm:text-sm ${lift} ${focusRing}`;

export const btn = {
  primary: "bg-brand-ink hover:bg-brand-navy text-white shadow-pill-sm hover:shadow-pill-sm-hover",
  neutral: "bg-[#F8FAFC] hover:bg-[#EEF1F5] text-brand-ink border border-[#E2E8F0] hover:border-slate-300 shadow-2xs",
  danger:  "bg-[#D9492F] hover:bg-[#C23F27] text-white shadow-pill-sm hover:shadow-pill-sm-hover",
  success: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-pill-sm hover:shadow-pill-sm-hover",
};

export const card = "bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] shadow-pill-sm";
export const insetBox = "bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl sm:rounded-2xl";
export const pillBadge =
  "inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] px-2.5 py-1 rounded-full border";

// state: idle | selected | correct | wrong | dim
export const OPTION_STYLES = {
  idle:     { card: "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-sky-2/50 hover:shadow-sm hover:-translate-y-0.5", badge: "bg-white text-brand-slate border-[#E2E8F0]", text: "text-brand-ink" },
  selected: { card: "bg-[#EBF5FF] border-sky-2/50 shadow-sm", badge: "bg-sky-2 text-white border-sky-2", text: "text-sky-2" },
  correct:  { card: "bg-success-bg border-success-fg anim-pop", badge: "bg-success-fg text-white border-success-fg", text: "text-success-fg" },
  wrong:    { card: "bg-[#D9492F]/10 border-[#D9492F] anim-shake", badge: "bg-[#D9492F] text-white border-[#D9492F]", text: "text-[#D9492F]" },
  dim:      { card: "bg-[#F8FAFC] border-[#E2E8F0] opacity-60", badge: "bg-white text-brand-slate border-[#E2E8F0]", text: "text-brand-ink" },
};

export const GRID_STYLES = {
  correct:    "bg-success-bg text-success-fg border-success-fg",
  wrong:      "bg-[#D9492F]/10 text-[#D9492F] border-[#D9492F]",
  answered:   "bg-sky-2 text-white border-sky-2",
  flagged:    "bg-[#FFB25A]/[0.16] text-[#B05E12] border-[#B05E12]",
  unanswered: "bg-[#F8FAFC] text-brand-slate border-[#E2E8F0] hover:bg-white hover:border-sky-2/50",
};