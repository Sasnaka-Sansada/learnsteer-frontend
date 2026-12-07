import React, { Fragment } from 'react';

export default function SocialProof() {
  return (
    <div
      className="smooth-hover-zoom inline-flex items-center gap-2 sm:gap-[11px] mb-3 sm:mb-4 pl-1.5 sm:pl-2 pr-3 sm:pr-4 py-1.5 rounded-pill
                 bg-white/80 backdrop-blur-xs border border-[#E9EEF4] shadow-proof max-w-full cursor-default"
    >
      <div className="flex flex-none">
        {[0, 1, 2, 3].map((i) => (
          <Fragment key={i}>
            {/* DOM handoff: HeroStage queries .js-proof-avatar to fill src after the hero image loads. */}
            <img
              className={`js-proof-avatar w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white object-cover
                          ${i > 0 ? '-ml-[8px] sm:-ml-[10px]' : ''}
                          ${i === 3 ? 'max-[360px]:hidden' : ''}
                          shadow-[0_2px_6px_rgba(15,42,68,0.18)] bg-[#EAF2FB]`}
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
              alt=""
            />
          </Fragment>
        ))}
      </div>
      <span className="text-[11.5px] sm:text-[13px] font-semibold text-brand-slate whitespace-nowrap">
        <b className="text-brand-ink font-extrabold">2,500+</b>{' '}
        Sri Lankan Students Enrolled
      </span>
    </div>
  );
}
