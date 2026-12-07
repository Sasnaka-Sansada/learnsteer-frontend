import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import StreamSelector from './StreamSelector';
import TeamSection from './TeamSection';
import yasiruPhoto from '../../assets/images/mentors/yasiru-bandara.jpg';
import veroshaPhoto from '../../assets/images/mentors/verosha-gaganathara.jpg';
import melaniPhoto from '../../assets/images/mentors/melani-wijesinghe.jpg';

/* =========================================================================
   MODERN BESPOKE VECTOR SVG ICONS (NO RAW EMOJIS)
   ========================================================================= */

function BookOpenIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

function TimerIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ZapIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}

function UsersIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  );
}

function TargetIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function ShieldCheckIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function MapPinIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function GraduationCapIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-5.25 6.557q.53.078 1.066.138" />
    </svg>
  );
}

function LanguagesIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
    </svg>
  );
}

function TrophyIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-6.75c-.621 0-1.125.504-1.125 1.125v3.375m12.75-9.75v1.5a4.5 4.5 0 01-4.5 4.5h-1.5m6-6a3 3 0 00-3-3h-1.5m-6 9h-1.5a4.5 4.5 0 01-4.5-4.5v-1.5m6 6v-9m-6 3a3 3 0 013-3h1.5" />
    </svg>
  );
}

function StethoscopeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5v4.5a4.5 4.5 0 009 0V4.5m-9 0h2.25m-2.25 0H3m10.5 0h-2.25m2.25 0H15m-6 9v2.25a3.75 3.75 0 007.5 0V15a2.25 2.25 0 114.5 0v.75a4.5 4.5 0 01-4.5 4.5h-.75" />
      <circle cx="18" cy="11.25" r="1.5" fill="currentColor" />
    </svg>
  );
}

function CpuIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <rect x="5.25" y="5.25" width="13.5" height="13.5" rx="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" fillOpacity="0.2" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 2.25v3m6-3v3M9 18.75v3m6-3v3M2.25 9h3m-3 6h3m13.5-6h3m-3 6h3" />
    </svg>
  );
}

function LandmarkIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25l9 4.5v1.5H3v-1.5l9-4.5zM4.5 8.25v9m4.5-9v9m6-9v9m4.5-9v9M2.25 20.25h19.5v1.5H2.25v-1.5z" />
    </svg>
  );
}

function SparklesIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}

function RocketIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96l-5.96-5.96m0 0A6 6 0 002.25 14.25h4.8m2.58-5.84l-4.5 4.5" />
    </svg>
  );
}

function FlameIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546A3.75 3.75 0 0012 18z" />
    </svg>
  );
}

function ChatBubbleIcon({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v5.999z" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

export default function LandingContent() {
  useEffect(() => {
    // 1. Smooth scroll reveal observer for dynamic entrance animations
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));

    // 2. Universal cross-device smooth scrolling for all anchor links (#mission, #, etc.)
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href) return;
      if (href === '#' || href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      try {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', href);
        }
      } catch {
        /* Fallback to default browser navigation */
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="relative w-full bg-white text-brand-navy">
      {/* 1. MISSION & ABOUT SECTION */}
      <section id="mission" className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 border-t border-[#E2E8F0] relative overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-gradient-to-b from-sky-1/10 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-sky-1/30 text-sky-deep text-xs sm:text-sm font-bold mb-5 sm:mb-6 shadow-[0_4px_16px_rgba(30,120,200,0.12)]">
            <span className="w-2 h-2 rounded-full bg-sky-2 animate-ping" />
            <span>Sasnaka Sansada Learn-Steer 2.0 Initiative</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl text-brand-ink tracking-tight max-w-4xl mx-auto leading-[1.14]">
            Democratizing Advanced Level Education Across Sri Lanka -{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-2 via-sky-deep to-blue-600">
              100% Free.
            </span>
          </h2>

          <p className="mt-4 sm:mt-5 max-w-3xl mx-auto text-brand-slate text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            Every Sri Lankan student deserves equal access to elite A/L study resources, regardless of school or financial background.
            Sasnaka Sansada is tearing down paywalls by uniting island-first university mentors, past paper wiwarana, and automated diagnostic tools into a single, open-access ecosystem.
          </p>

          {/* District equality badge stack */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-brand-slate font-medium">
            <div className="flex items-center gap-2">
              <span className="text-sky-2 flex items-center justify-center w-4 h-4 rounded-full bg-sky-1/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Zero Monthly Fees
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-2 flex items-center justify-center w-4 h-4 rounded-full bg-sky-1/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Open to All 25 Districts
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-2 flex items-center justify-center w-4 h-4 rounded-full bg-sky-1/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Non-Profit &amp; Volunteer-Powered
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sky-2 flex items-center justify-center w-4 h-4 rounded-full bg-sky-1/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Sinhala, Tamil &amp; English Mediums
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE VALUE PILLARS & FEATURES */}
      <section className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] border-y border-[#E2E8F0] relative overflow-hidden">
        {/* Soft decorative backdrops */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-sky-1/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-1/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-brand-ink text-xs font-bold mb-3 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
              <ZapIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
              <span>High-Yield Learning Ecosystem</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-ink tracking-tight">
              Engineered for Peak A/L Performance
            </h2>
            <p className="mt-2.5 sm:mt-3 text-brand-slate text-sm sm:text-base leading-relaxed">
              Say goodbye to overpriced tuition notes and confusing explanations. Experience modern EdTech built by past top rankers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Feature 1 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-1 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="loading-fill-bar" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                  <BookOpenIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  Detailed Past Papers With විවරණ
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Step-by-step marking rubrics, common student traps, and alternate analytical solutions for the past 12 years of Department of Examinations papers.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-2 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="loading-fill-bar" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                  <TimerIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  Timed Mock Exams &amp; Island Ranking
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Simulate exact exam conditions with real-time countdowns. Measure your standing across the island with projected Z-scores.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-3 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="loading-fill-bar" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                  <ZapIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  Smart Flashcards &amp; Formula Vault
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Spaced-repetition revision cards for physics formulas, organic conversions, math theorems, and biological cycles on any phone or PC.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-4 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="loading-fill-bar" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                  <UsersIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  1-on-1 Peer Discussion &amp; Mentor Forums
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Never stay stuck on a problem. Ask questions 24/7 and receive verified guidance from Moratuwa, Colombo, and Peradeniya engineering and medical undergraduates.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-5 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(30,120,200,0.2),0_0_25px_rgba(59,169,224,0.1)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="loading-fill-bar" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                  <TargetIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  Predictive Weakness Diagnostics
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Automated performance tracking that identifies specific syllabus weaknesses (e.g. Rotational Motion or Chemical Equilibrium) before the exam hall.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="card-fill-hover-emerald reveal-on-scroll reveal-delay-6 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_-10px_rgba(16,185,129,0.2),0_0_25px_rgba(16,185,129,0.1)] hover:border-emerald-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
              <div className="loading-fill-bar loading-fill-bar-emerald" />
              <div className="relative z-10">
                <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-[#E7F7EE] text-[#0c7a43] flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-emerald-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(16,185,129,0.35)] shadow-2xs">
                  <ShieldCheckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0c7a43] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-ink mb-1.5 sm:mb-2">
                  100% Free &amp; Open Access Forever
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  Proudly maintained by Sasnaka Sansada. No subscriptions, hidden trial periods, or paid tiers. Quality education is a fundamental right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 INTERACTIVE STREAM SELECTOR SECTION */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 md:px-8 bg-white border-b border-[#E2E8F0] relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-2">Choose Your Pathway</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-ink mt-1">
              Explore Your A/L Stream
            </h2>
            <p className="text-brand-slate text-sm sm:text-base mt-2">
              Select your subjects to preview tailored past paper wiwarana, mentor guidance, and exam resources.
            </p>
          </div>
          <StreamSelector />
        </div>
      </section>

      {/* 3. STUDENT-CENTRIC IMPACT & SASNAKA SANSADA MOVEMENT */}
      <section className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 md:px-8 border-b border-[#E2E8F0] bg-gradient-to-b from-white via-[#F8FAFC] to-white relative overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-1/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-sky-1/25 text-sky-deep text-[11px] sm:text-xs font-bold mb-3.5 sm:mb-4 shadow-[0_2px_12px_rgba(30,120,200,0.1)]">
              <LandmarkIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-2 flex-none" />
              <span>Powered by Sasnaka Sansada • 25+ Years of Educational Impact</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-[42px] text-brand-ink tracking-tight leading-[1.18]">
              Where Sri Lanka&apos;s Top University Undergrads{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-2 via-sky-deep to-blue-600">
                Guide You to State University
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-brand-slate text-xs sm:text-sm md:text-base leading-relaxed">
              Sasnaka Sansada is Sri Lanka&apos;s largest non-profit educational movement led by State University undergraduates.
              We bring elite past paper wiwarana, 1-on-1 mentor guidance, and island mock exams to every school and village - 100% free of charge.
            </p>
          </div>

          {/* 4 Rich Interactive Impact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Card 1 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-1 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_22px_45px_-10px_rgba(30,120,200,0.22),0_0_30px_rgba(59,169,224,0.12)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                    <MapPinIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-extrabold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-slate-100 text-brand-navy border border-slate-200/60">
                    Island-Wide
                  </span>
                </div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-ink tracking-tight">
                  25 Districts
                </div>
                <div className="text-xs font-bold text-sky-2 mt-1">
                  Active District Study Circles
                </div>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                  Connect with ambitious students from Jaffna, Galle, Badulla to Colombo. Exchange provincial term papers and prepare together with zero geographic disadvantage.
                </p>
              </div>
              <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 text-[11px] font-bold text-emerald-700 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Zero District Left Behind</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card-fill-hover reveal-on-scroll reveal-delay-2 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_22px_45px_-10px_rgba(30,120,200,0.22),0_0_30px_rgba(59,169,224,0.12)] hover:border-sky-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-sky-1/15 text-sky-deep flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-sky-2 group-hover:to-sky-deep group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(30,120,200,0.35)] shadow-2xs">
                    <GraduationCapIcon className="w-5 h-5 sm:w-6 sm:h-6 text-sky-deep group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-extrabold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-sky-1/15 text-sky-deep border border-sky-1/25">
                    Island Rankers
                  </span>
                </div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-ink tracking-tight">
                  500+ Mentors
                </div>
                <div className="text-xs font-bold text-sky-2 mt-1">
                  Moratuwa, Colombo &amp; Peradeniya
                </div>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                  Direct guidance from engineering, medical, and technology undergraduates who recently mastered the exact same A/L syllabus and examiner marking criteria.
                </p>
              </div>
              <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 text-[11px] font-bold text-sky-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-2" />
                <span>1-on-1 Doubt Clarification</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="card-fill-hover-emerald reveal-on-scroll reveal-delay-3 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_22px_45px_-10px_rgba(16,185,129,0.22),0_0_30px_rgba(16,185,129,0.12)] hover:border-emerald-300/80 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-[#E7F7EE] text-[#0c7a43] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-emerald-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(16,185,129,0.35)] shadow-2xs">
                    <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0c7a43] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-extrabold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#E7F7EE] text-[#0c7a43] border border-emerald-200">
                    Non-Profit
                  </span>
                </div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0c7a43] tracking-tight">
                  Rs. 0 Forever
                </div>
                <div className="text-xs font-bold text-brand-ink mt-1">
                  Zero Tuition Burden
                </div>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                  No Rs 8,000 monthly tuition fees. No locked chapters or hidden paywalls. Built as Sasnaka Sansada&apos;s youth volunteer gift to empower every Sri Lankan student.
                </p>
              </div>
              <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 text-[11px] font-bold text-emerald-700 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>100% Free Forever for All</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="card-fill-hover-coral reveal-on-scroll reveal-delay-4 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.06),0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_22px_45px_-10px_rgba(255,138,101,0.22),0_0_30px_rgba(255,138,101,0.12)] hover:border-coral/60 hover:-translate-y-2 group relative overflow-hidden flex flex-col justify-between">
              <div className="card-highlight-line bg-gradient-to-r from-transparent via-coral/40 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="smooth-icon-box w-12 h-12 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-coral/20 text-[#B05E12] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#FF8A65] group-hover:to-[#FF6F47] group-hover:text-white group-hover:scale-110 group-hover:rotate-2 group-hover:shadow-[0_8px_20px_rgba(255,138,101,0.35)] shadow-2xs">
                    <LanguagesIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#B05E12] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-[10.5px] sm:text-[11px] font-extrabold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-coral/15 text-[#B05E12] border border-coral/30">
                    Trilingual
                  </span>
                </div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-ink tracking-tight">
                  3 Mediums
                </div>
                <div className="text-xs font-bold text-coral-deep mt-1 flex flex-wrap items-center gap-1.5">
                  <span>සිංහල • English • தமிழ்</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                    Tamil Coming Soon
                  </span>
                </div>
                <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                  Complete past paper marking rubrics, question translations, and formula vaults tailored specifically for Sinhala, Tamil, and English medium candidates.
                </p>
              </div>
              <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 text-[11px] font-bold text-[#B05E12] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B05E12]" />
                <span>National Syllabus Aligned</span>
              </div>
            </div>
          </div>

          {/* Inspiring Undergrad Mentor Showcase */}
          <div className="mt-14 sm:mt-20">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-sky-2">
                University Mentors • Island Rankers
              </span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-brand-ink mt-1">
                Meet the Seniors Standing With You
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate max-w-xl mx-auto mt-1.5 sm:mt-2">
                Undergraduates from Moratuwa and Peradeniya sharing the exact revision strategies that got them into state university.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
              {/* Mentor 1: Engineering */}
              <div className="card-fill-hover reveal-on-scroll reveal-delay-1 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.05)] hover:border-sky-300 group flex flex-col justify-between relative overflow-hidden">
                <div className="card-highlight-line bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
                <div className="loading-fill-bar" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 sm:gap-3.5 mb-3.5 sm:mb-4">
                    <div className="smooth-icon-box w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-sky-2/30 shadow-sm group-hover:scale-105 group-hover:shadow-md flex-shrink-0">
                      <img
                        src={yasiruPhoto}
                        alt="Yasiru Bandara"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm sm:text-base text-brand-ink">
                        Yasiru Bandara
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-sky-2">
                        Faculty of Engineering, University of Moratuwa
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] sm:text-[11px] font-bold border border-emerald-200 mb-2.5 sm:mb-3 shadow-xs">
                    <TrophyIcon className="w-3.5 h-3.5 text-emerald-600 flex-none" />
                    <span>District 9th (Physical Science) • Kandy</span>
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;අපි A/L පටන් ගන්න කාලෙම COVID-19 වසංගතය නිසා පාසල්, උපකාරක පන්ති වගේ අපිට ඉගෙන ගන්න තිබුණු හැම අවස්ථාවක්ම වගේ සීමා වුණා. ඒ කාලෙ තමයි මට LearnSteer platform එක හම්බුණේ. Chemistry සහ Physics විෂයන් දෙකටම අදාළ පාඩම් සටහන් ඉතා හොඳින් සකස් කරලා තිබුණු නිසා, ඒ කාලෙ මඟහැරුණු පාඩම් cover කරගන්න මට ඒක ලොකු උදව්වක් වුණා. විශේෂයෙන්ම A/L විභාගයට සෑහෙන කාලයකට කලින් විෂය නිර්දේශය තනිවම අධ්‍යයනය කරලා අවසන් කරගන්න LearnSteer එකෙන් මට ලොකු සහයෝගයක් ලැබුණා. මගේ A/L ගමනේ සාර්ථකත්වයට LearnSteer කියන්නේ ලොකු ශක්තියක් වුණු platform එකක්.&rdquo;
                  </p>
                </div>
                <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Physical Science Mentor</span>
                  <span className="text-sky-2 font-bold">120+ Sessions</span>
                </div>
              </div>

              {/* Mentor 2: Medicine */}
              <div className="card-fill-hover-emerald reveal-on-scroll reveal-delay-2 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.05)] hover:border-emerald-300 group flex flex-col justify-between relative overflow-hidden">
                <div className="card-highlight-line bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
                <div className="loading-fill-bar loading-fill-bar-emerald" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 sm:gap-3.5 mb-3.5 sm:mb-4">
                    <div className="smooth-icon-box w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-emerald-500/30 shadow-sm group-hover:scale-105 group-hover:shadow-md flex-shrink-0">
                      <img
                        src={veroshaPhoto}
                        alt="Verosha Gaganathara"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm sm:text-base text-brand-ink">
                        Verosha Gaganathara
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-emerald-700">
                        Faculty of Medicine, University of Peradeniya
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] sm:text-[11px] font-bold border border-emerald-200 mb-2.5 sm:mb-3 shadow-xs">
                    <StethoscopeIcon className="w-3.5 h-3.5 text-emerald-600 flex-none" />
                    <span>District 108th (Biological Science) • Colombo</span>
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;අපි ඉගෙනගන්න විෂය කරුණු ධාරණය කරගන්න හොඳම ක්‍රමය තමයි &quot;active recall&quot; ක්‍රමවේදය. Learn Steer 2.0 එක්ක ඉහළම ප්‍රමිතියේ study material සමග විෂයේ නැවත නැවත යෙදිලා කරුණු ධාරණය කරගන්න ලොකු පිටිවහලක් ලබාගන්න පුළුවන්.&rdquo;
                  </p>
                </div>
                <div className="relative z-10 mt-4 sm:mt-5 pt-3 sm:pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Biological Science Mentor</span>
                  <span className="text-emerald-700 font-bold">95+ Sessions</span>
                </div>
              </div>

              {/* Mentor 3: Technology */}
              <div className="card-fill-hover-coral reveal-on-scroll reveal-delay-3 p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] shadow-[0_10px_30px_-10px_rgba(15,42,68,0.05)] hover:border-coral/60 group flex flex-col justify-between relative overflow-hidden">
                <div className="card-highlight-line bg-gradient-to-r from-transparent via-coral/40 to-transparent" />
                <div className="loading-fill-bar loading-fill-bar-coral" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 sm:gap-3.5 mb-3.5 sm:mb-4">
                    <div className="smooth-icon-box w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-amber-500/30 shadow-sm group-hover:scale-105 group-hover:shadow-md flex-shrink-0">
                      <img
                        src={melaniPhoto}
                        alt="Melani Wijesinghe"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm sm:text-base text-brand-ink">
                        Melani Wijesinghe
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-[#B05E12]">
                        Faculty of Medicine, University of Peradeniya
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-amber-50 text-[#B05E12] text-[10.5px] sm:text-[11px] font-bold border border-amber-200 mb-2.5 sm:mb-3 shadow-xs">
                    <StethoscopeIcon className="w-3.5 h-3.5 text-[#B05E12] flex-none" />
                    <span>District 1st (Biological Science) • Kandy</span>
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;Technology stream එක කරන බොහෝ දරුවන්ට හරියාකාර past paper විවරණ හෝ practical guidelines හොයාගන්න අමාරුයි. Learn-Steer 2.0 හරහා SFT සහ ET සම්පූර්ණ විවරණ කිසිම මුදල් අයකිරීමකින් තොරව ලංකාවේ ඕනෑම දරුවෙකුට විවෘතව ලබාදෙන්න අපි කැපවෙලා ඉන්නවා.&rdquo;
                  </p>
                </div>
                <div className="relative z-10 mt-4 sm:mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                  <span>Biological Science Mentor</span>
                  <span className="text-[#B05E12] font-bold">80+ Sessions</span>
                </div>
              </div>
            </div>

            {/* University alliance row */}
            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-500 font-semibold">
              <span className="text-slate-400 uppercase tracking-wider text-[10px] sm:text-[11px] mr-1">Mentors From:</span>
              <span className="smooth-hover-zoom inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-100/90 hover:bg-white hover:shadow-xs text-brand-navy text-[11px] sm:text-xs cursor-default">
                <LandmarkIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
                <span>University of Moratuwa</span>
              </span>
              <span className="smooth-hover-zoom inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-100/90 hover:bg-white hover:shadow-xs text-brand-navy text-[11px] sm:text-xs cursor-default">
                <LandmarkIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
                <span>University of Colombo</span>
              </span>
              <span className="smooth-hover-zoom inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-100/90 hover:bg-white hover:shadow-xs text-brand-navy text-[11px] sm:text-xs cursor-default">
                <LandmarkIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
                <span>University of Peradeniya</span>
              </span>
              <span className="smooth-hover-zoom inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-100/90 hover:bg-white hover:shadow-xs text-brand-navy text-[11px] sm:text-xs cursor-default">
                <LandmarkIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
                <span>University of Sri Jayewardenepura</span>
              </span>
              <span className="smooth-hover-zoom inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-100/90 hover:bg-white hover:shadow-xs text-brand-navy text-[11px] sm:text-xs cursor-default">
                <LandmarkIcon className="w-3.5 h-3.5 text-sky-2 flex-none" />
                <span>University of Kelaniya</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEARN-STEER TEAM SECTION */}
      <TeamSection />

      {/* 5. HIGH-ENERGY INSPIRATIONAL STUDENT CTA */}
      <section className="py-12 sm:py-20 md:py-28 px-3.5 sm:px-6 md:px-8 bg-white relative">
        <div className="max-w-5xl mx-auto rounded-2xl sm:rounded-3xl bg-gradient-to-br from-brand-ink via-[#0B192C] to-[#0F2A44] text-white p-5 sm:p-8 md:p-12 lg:p-14 text-center relative overflow-hidden shadow-[0_25px_60px_-15px_rgba(15,42,68,0.6),0_0_50px_rgba(59,169,224,0.15)] border border-sky-1/30">
          {/* Ambient Lighting Accents */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-2/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-coral/25 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6 sm:space-y-7">
            {/* Top Pill Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-1 text-[11px] sm:text-xs font-bold shadow-2xs">
                <FlameIcon className="w-3.5 h-3.5 text-amber-300 flex-none animate-pulse" />
                <span>Join 2,500+ A/L Students</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[11px] sm:text-xs font-bold shadow-2xs">
                <RocketIcon className="w-3.5 h-3.5 text-sky-300 flex-none" />
                <span>A/L 2026 &amp; 2027 Cohort</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] sm:text-xs font-bold shadow-2xs">
                <SparklesIcon className="w-3.5 h-3.5 text-emerald-300 flex-none" />
                <span>100% Free Forever</span>
              </span>
            </div>

            {/* Inspiring Student Headline */}
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Ready to Ace Your A/Ls &amp; Step Into State University? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-1 via-sky-2 to-blue-300">
                Your Dream Journey Starts Here.
              </span>
            </h2>

            {/* Subtext */}
            <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
              Join over 2,500+ ambitious students across Sri Lanka preparing to conquer their exams with Sasnaka Sansada. Take 2 minutes to share your study challenges in our quick survey to unlock priority access to verified wiwarana, district study circles, and university mentor sessions.
            </p>

            {/* 4 Interactive Perk Cards Inside the CTA */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 pt-2 text-left">
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1.5 hover:shadow-[0_16px_35px_-5px_rgba(59,169,224,0.35)] transition-all duration-500 ease-out group/perk">
                <BookOpenIcon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 mb-1.5 sm:mb-2 group-hover/perk:scale-110 transition-transform duration-500 ease-out" />
                <div className="text-[11px] sm:text-xs font-bold text-white">Past Paper Wiwarana</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">12+ years marking rubrics</div>
              </div>
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1.5 hover:shadow-[0_16px_35px_-5px_rgba(59,169,224,0.35)] transition-all duration-500 ease-out group/perk">
                <TimerIcon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 mb-1.5 sm:mb-2 group-hover/perk:scale-110 transition-transform duration-500 ease-out" />
                <div className="text-[11px] sm:text-xs font-bold text-white">Island Mock Ranks</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">Projected Z-score insights</div>
              </div>
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1.5 hover:shadow-[0_16px_35px_-5px_rgba(59,169,224,0.35)] transition-all duration-500 ease-out group/perk">
                <ChatBubbleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 mb-1.5 sm:mb-2 group-hover/perk:scale-110 transition-transform duration-500 ease-out" />
                <div className="text-[11px] sm:text-xs font-bold text-white">25 District Circles</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">Study with local peers</div>
              </div>
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.14] hover:border-white/35 hover:-translate-y-1.5 hover:shadow-[0_16px_35px_-5px_rgba(59,169,224,0.35)] transition-all duration-500 ease-out group/perk">
                <GraduationCapIcon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 mb-1.5 sm:mb-2 group-hover/perk:scale-110 transition-transform duration-500 ease-out" />
                <div className="text-[11px] sm:text-xs font-bold text-white">Undergrad Mentors</div>
                <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">Weekly 1-on-1 guidance</div>
              </div>
            </div>

            {/* Prominent Glowing Button */}
            <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="btn-fill-hover w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-10 py-3.5 sm:py-4.5 rounded-full bg-gradient-to-r from-sky-1 via-sky-2 to-blue-600 text-white font-extrabold text-sm sm:text-base shadow-[0_12px_35px_rgba(30,120,200,0.55),0_0_25px_rgba(59,169,224,0.35)] hover:shadow-[0_18px_50px_rgba(30,120,200,0.75),0_0_35px_rgba(59,169,224,0.5)] hover:-translate-y-1 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2 sm:gap-3">
                  <span className="hidden sm:inline">Create Free Account &amp; Start Learning</span>
                  <span className="sm:hidden">Get Started Free</span>
                  <span aria-hidden className="text-lg sm:text-xl">→</span>
                </span>
              </Link>
            </div>

            {/* Student Trust Proof */}
            <div className="pt-2 flex flex-col items-center justify-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-300 font-medium text-center">
                {/* Avatar stack */}
                <div className="flex -space-x-2">
                  <span className="w-7 h-7 rounded-full bg-sky-2 border-2 border-brand-ink flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                    KS
                  </span>
                  <span className="w-7 h-7 rounded-full bg-emerald-500 border-2 border-brand-ink flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                    SJ
                  </span>
                  <span className="w-7 h-7 rounded-full bg-amber-500 border-2 border-brand-ink flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                    TF
                  </span>
                  <span className="w-7 h-7 rounded-full bg-blue-600 border-2 border-brand-ink flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                    DW
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs">Over 2,500+ Sri Lankan students already enrolled</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-400 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> 100% Free Forever
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-400 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Zero Spam Guarantee
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-400 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/10 flex-none"><CheckIcon className="w-2.5 h-2.5" /></span> Powered by Sasnaka Sansada Foundation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLEAN LIGHT THEME FOOTER */}
      <footer className="pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 md:px-8 border-t border-[#E2E8F0] bg-[#F8FAFC] text-brand-slate">
        <div className="max-w-6xl mx-auto">
          {/* Main 4-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Column 1: Logos & Social Icons (lg:col-span-5) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Dual Logo: Learn-Steer 2.0 & Sasnaka Sansada */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                {/* Learn-Steer 2.0 Brand Logo */}
                <a href="#" className="inline-flex items-center gap-2.5 group flex-none">
                  <img
                    src="/learnsteer-mark.png"
                    alt="Learn-Steer 2.0 logo"
                    className="w-[52px] h-[52px] object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-400 ease-out"
                  />
                  <div className="flex flex-col leading-none">
                    <span className="font-heading font-extrabold text-[19px] text-brand-ink flex items-center gap-1.5 tracking-tight">
                      Learn-Steer
                      <span className="inline-flex h-4 items-center px-1.5 rounded-[5px] bg-gradient-to-br from-sky-1 to-sky-2 text-white text-[10px] font-bold shadow-xs">
                        2.0
                      </span>
                    </span>
                    <span className="mt-1 text-[10.5px] font-semibold text-brand-slate tracking-wide">
                      by Sasnaka Sansada
                    </span>
                  </div>
                </a>

                {/* Section Line Divider */}
                <div className="hidden sm:block h-9 w-[1.5px] bg-slate-300 flex-none" aria-hidden="true" />
                <div className="block sm:hidden w-28 border-t border-slate-200" aria-hidden="true" />

                {/* Sasnaka Sansada Foundation Emblem/Wordmark */}
                <a
                  href="https://sasnaka.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center hover:opacity-85 transition-opacity duration-300 ease-out flex-none"
                  aria-label="Visit Sasnaka Sansada Foundation"
                >
                  <img
                    src="/sasnaka-logo.png"
                    alt="Sasnaka Sansada Foundation"
                    className="h-[60px] max-h-[80px] w-auto object-contain"
                  />
                </a>
              </div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-4 text-brand-slate pt-1">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/SasnakaSansada/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/sasnaka_sansada/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.203.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* TikTok */}
                <a
                  href="https://www.tiktok.com/@sasnaka_sansada"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.86-4.46V8.71a8.18 8.18 0 0 0 4.91 1.63V6.89a4.85 4.85 0 0 1-1-.2z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/sasnaka-sansada/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@SasnakaSansada"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-sky-2 hover:scale-115 hover:-translate-y-0.5 transition-all duration-300 ease-out cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: QUICK LINKS (lg:col-span-2) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#team" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Our Team
                  </a>
                </li>
                <li>
                  <a
                    href="https://sasnaka.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-deep hover:underline transition-colors duration-200"
                  >
                    Support Us
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@sasnaka.org"
                    className="hover:text-sky-deep hover:underline transition-colors duration-200"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: LEGAL (lg:col-span-2) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
                Legal
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <a href="/terms" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: CONTACT US (lg:col-span-3) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-heading font-extrabold text-xs tracking-wider uppercase text-sky-2">
                Contact Us
              </h4>
              <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                <div>
                  <a
                    href="tel:+94112882015"
                    className="hover:text-sky-deep transition-colors duration-200 font-medium text-brand-navy"
                  >
                    +94 112 882 015
                  </a>
                </div>
                <div>
                  <a
                    href="mailto:info@sasnaka.org"
                    className="hover:text-sky-deep transition-colors duration-200 font-medium text-sky-2 hover:underline"
                  >
                    info@sasnaka.org
                  </a>
                </div>
                <div className="text-brand-slate pt-1">
                  Sasnaka Sansada Foundation,
                  <br />
                  155/34, Pannipitiya Road,
                  <br />
                  Battaramulla,
                  <br />
                  Sri Lanka.
                </div>
              </div>
            </div>
          </div>

          {/* Clean Horizontal Divider */}
          <div className="my-6 sm:my-8 border-t border-[#E2E8F0]" />

          {/* Centered Copyright Bar */}
          <div className="text-center text-[11px] sm:text-xs text-brand-slate font-normal">
            © 2026 Sasnaka Sansada. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

