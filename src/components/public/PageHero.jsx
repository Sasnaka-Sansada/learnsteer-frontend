import React from 'react';
import { BADGE } from './publicStyles';

// Centered hero for logged-out content pages: badge, one h1, lead, optional actions.
// Background wash matches the Privacy and Terms page heroes.
export default function PageHero({ icon: Icon, badge, title, lead, children }) {
  return (
    <section className="border-b border-slate-200/60 bg-gradient-to-b from-blue-50/70 via-white to-[#F8F9FD] py-14 md:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center lg:px-8">
        <p className={`${BADGE} mb-5`}>
          {Icon && <Icon size={14} aria-hidden="true" />}
          <span>{badge}</span>
        </p>
        <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
