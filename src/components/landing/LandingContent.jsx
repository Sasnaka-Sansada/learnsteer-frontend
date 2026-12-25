import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import StreamSelector from './StreamSelector';
import TeamSection from './TeamSection';
import yasiruPhoto from '../../assets/images/mentors/yasiru-bandara.jpg';
import veroshaPhoto from '../../assets/images/mentors/verosha-gaganathara.jpg';
import melaniPhoto from '../../assets/images/mentors/melani-wijesinghe.jpg';
import AL2026Achievements from '../achievements/AL2026Achievements';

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
      // The skip link focuses its own target (LandingPage); leave it alone.
      if (!href || href === '#hero-content') return;
      const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      if (href === '#' || href === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior });
        return;
      }
      try {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior, block: 'start' });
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
      {/* 1. INTERACTIVE STREAM SELECTOR SECTION */}
      <section id="streams" className="py-12 sm:py-16 px-4 sm:px-6 md:px-8 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-ink tracking-tight">
              Explore Your A/L Stream
            </h2>
            <p className="text-brand-slate text-sm sm:text-base mt-2">
              Syllabus-aligned practice and mentorship tailored to your subjects.
            </p>
          </div>
          <StreamSelector />
        </div>
      </section>

      {/* 2. IMPACT & MENTORS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 md:px-8 border-b border-[#E2E8F0] bg-[#F8FAFC]/60">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-2">
              Sasnaka Sansada • Non-Profit Initiative
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-brand-ink tracking-tight mt-1.5">
              Guided by State University Undergraduates
            </h2>
            <p className="mt-2.5 text-brand-slate text-sm sm:text-base leading-relaxed">
              Built by university volunteers to give every student across Sri Lanka free, equal access to exam preparation.
            </p>
          </div>

          {/* 4 Clean Minimal Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0]">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                25 Districts
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate">
                Islandwide peer study circles
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0]">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                500+ Mentors
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate">
                State university undergraduates
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0]">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0c7a43] tracking-tight">
                Rs. 0
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-brand-slate">
                100% free, zero tuition fees
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0]">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                3 Mediums
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-brand-slate">
                <span>සිංහල • English • தமிழ்</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700">
                  Tamil &amp; English Soon
                </span>
              </div>
            </div>
          </div>

          {/* Undergrad Mentor Showcase */}
          <div className="mt-14 sm:mt-16">
            <div className="text-center mb-8 sm:mb-10">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-brand-ink tracking-tight">
                Meet the Seniors Standing With You
              </h3>
              <p className="text-xs sm:text-sm text-brand-slate max-w-lg mx-auto mt-1.5">
                Undergraduates sharing the strategies that took them into state university.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {/* Mentor 1: Engineering */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-slate-200 flex-shrink-0">
                      <img
                        src={yasiruPhoto}
                        alt="Yasiru Bandara"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-bold text-sm sm:text-base sm:max-lg:text-sm text-brand-ink line-clamp-2 break-words">
                        Yasiru Bandara
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-sky-2 truncate">
                        Faculty of Engineering, Univ. of Moratuwa
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-brand-navy text-[11px] font-bold mb-3">
                    District 9th (Physical Science) • Kandy
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;Chemistry සහ Physics විෂයන් දෙකටම අදාළ පාඩම් සටහන් ඉතා හොඳින් සකස් කරලා තිබුණු නිසා මඟහැරුණු පාඩම් cover කරගන්නත්, විභාගයට කලින් විෂය නිර්දේශය තනිවම අවසන් කරගන්නත් LearnSteer මගේ A/L ගමනට ලොකු ශක්තියක් වුණා.&rdquo;
                  </p>
                </div>
              </div>

              {/* Mentor 2: Medicine */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-slate-200 flex-shrink-0">
                      <img
                        src={veroshaPhoto}
                        alt="Verosha Gaganathara"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-bold text-sm sm:text-base sm:max-lg:text-sm text-brand-ink line-clamp-2 break-words">
                        Verosha Gaganathara
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-emerald-700 truncate">
                        Faculty of Medicine, Univ. of Peradeniya
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-brand-navy text-[11px] font-bold mb-3">
                    District 108th (Biological Science) • Colombo
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;අපි ඉගෙනගන්න විෂය කරුණු ධාරණය කරගන්න හොඳම ක්‍රමය තමයි &quot;active recall&quot; ක්‍රමවේදය. Learn Steer 2.0 එක්ක ඉහළම ප්‍රමිතියේ study material සමග විෂයේ නැවත නැවත යෙදිලා කරුණු ධාරණය කරගන්න ලොකු පිටිවහලක් ලබාගන්න පුළුවන්.&rdquo;
                  </p>
                </div>
              </div>

              {/* Mentor 3: Medicine */}
              <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-slate-200 flex-shrink-0">
                      <img
                        src={melaniPhoto}
                        alt="Melani Wijesinghe"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading font-bold text-sm sm:text-base sm:max-lg:text-sm text-brand-ink line-clamp-2 break-words">
                        Melani Wijesinghe
                      </h4>
                      <p className="text-[11px] sm:text-xs font-semibold text-[#B05E12] truncate">
                        Faculty of Medicine, Univ. of Peradeniya
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-brand-navy text-[11px] font-bold mb-3">
                    District 20th (Biological Science) • Kandy
                  </div>
                  <p className="font-sinhala text-xs sm:text-[13px] text-brand-slate leading-relaxed">
                    &ldquo;A/L ජීව විද්‍යාව හදාරන දරුවන්ට නිවැරදි marking scheme අවබෝධයත්, ප්‍රශ්න පත්‍ර පුහුණුවත් අත්‍යවශ්‍යයි. Learn-Steer හරහා දිවයිනේ සෑම දරුවෙකුටම නොමිලේම නිවැරදි මගපෙන්වීම ලබාදීමට අපි කැපවී සිටිනවා.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2026 A/L STUDENT ACHIEVEMENTS */}
      <AL2026Achievements />

      {/* 4. LEARN-STEER TEAM SECTION */}
      <TeamSection />

      {/* 4. MINIMAL STUDENT CTA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto rounded-2xl sm:rounded-3xl bg-brand-ink text-white px-6 py-10 sm:px-12 sm:py-14 text-center">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
            Ready to start practicing?
          </h2>
          <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-lg mx-auto">
            Free past papers, daily quizzes, and mentorship - built by Sasnaka Sansada.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-ink font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              <span>Sign In</span>
              <span aria-hidden>→</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center px-6 py-3 rounded-full border border-white/25 text-white font-bold text-sm hover:bg-white/10 transition-colors"
            >
              Create Free Account
            </Link>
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
                  <a
                    href="https://sasnaka.org/About-Us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-deep hover:underline transition-colors duration-200"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#streams" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Streams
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
                  <Link to="/contact" className="hover:text-sky-deep hover:underline transition-colors duration-200">
                    Contact Us
                  </Link>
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
                    className="hover:text-sky-deep transition-colors duration-200 font-medium text-sky-2 hover:underline"
                  >
                    +94 706 233 104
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

