import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CompassIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L9.75 14.25m4.5-4.5L16.5 7.5 12 12l4.5-4.5zM9.75 14.25L7.5 16.5 12 12 9.75 14.25z" />
    </svg>
  );
}

function MicroscopeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75h4.5M12 3.75v6m-4.5 10.5h9m-9-3h9m-4.5-7.5a4.5 4.5 0 014.5 4.5v3h-9v-3a4.5 4.5 0 014.5-4.5z" />
    </svg>
  );
}

function CogIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function LightBulbIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6 6 0 10-6-6 6 6 0 006 6zm-3 8.25h6m-4.5 2.25h3" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

const STREAMS_DATA = [
  {
    id: 'Physical Science',
    name: 'Physical Science',
    comingSoon: true,
    badge: 'Combined Maths, Physics, Chemistry / ICT',
    icon: <CompassIcon className="w-4 h-4 text-sky-2" />,
    description:
      'Master intricate calculus, applied mechanics, physical & organic chemistry, and computing concepts with structured past paper breakdowns and weekly timed problem sets.',
    subjects: [
      { name: 'Combined Mathematics', tag: 'Pure & Applied' },
      { name: 'Physics', tag: 'Mechanics & Fields' },
      { name: 'Chemistry', tag: 'Inorganic & Organic' },
      { name: 'ICT', tag: 'Algorithms & Systems' },
    ],
    features: [
      'Comprehensive Past Paper Wiwarana with step-by-step mark allocations',
      'Island-wide timed mock exams with simulated Z-score calculation',
      'Formula sheets & quick-recall flashcards for calculus & mechanics',
      'Direct guidance from University of Moratuwa Engineering undergraduates',
    ],
    mentors: [
      { name: 'Yasiru Bandara', university: 'University of Moratuwa', rank: 'Kandy District 9th (Physical)' },
      { name: 'Dulani Wickramasinghe', university: 'University of Moratuwa', rank: 'District 1st (Gampaha)' },
    ],
  },
  {
    id: 'Biological Science',
    name: 'Biological Science',
    badge: 'Biology, Chemistry, Physics / Agriculture',
    icon: <MicroscopeIcon className="w-4 h-4 text-emerald-600" />,
    description:
      'Demystify complex plant and animal physiology, molecular biology, genetics, and organic chemistry mechanisms through rich visual summaries and verified marking criteria.',
    subjects: [
      { name: 'Biology', tag: 'Physiology & Genetics' },
      { name: 'Chemistry', tag: 'Structures & Organic' },
      { name: 'Physics', tag: 'Waves, Matter & Radiation' },
      { name: 'Agricultural Science', tag: 'Applied Agro-Bio' },
    ],
    features: [
      'High-yield structured essay model answers based on recent mark schemes',
      'Diagram-based biology flashcards with active recall testing',
      'Timed mock MCQ series with real-time island ranking benchmarks',
      'Clinical & science mentorship from Univ. of Colombo Faculty of Medicine',
    ],
    mentors: [
      { name: 'Verosha Gaganathara', university: 'Faculty of Medicine, University of Peradeniya', rank: 'District 108th (Biological)' },
      { name: 'Melani Wijesinghe', university: 'Faculty of Medicine, University of Peradeniya', rank: 'District 2nd (Kandy)' },
    ],
  },
  {
    id: 'Technology Stream',
    name: 'Technology Stream',
    comingSoon: true,
    badge: 'Engineering Tech, Biosystems Tech & Science for Tech',
    icon: <CogIcon className="w-4 h-4 text-[#B05E12]" />,
    description:
      'Bridging technical theory and practical laboratory modules. Access comprehensive study notes, workshop calculations, and guided problem solving crafted for national tech streams.',
    subjects: [
      { name: 'Engineering Technology (ET)', tag: 'Mechanics & Electronics' },
      { name: 'Biosystems Technology (BST)', tag: 'Food & Bio Systems' },
      { name: 'Science for Technology (SFT)', tag: 'Core Math & Physics' },
      { name: 'Information Technology', tag: 'Practical Computing' },
    ],
    features: [
      'SFT calculation blueprints and simplified physics/math tutorials',
      'ET workshop theory and electrical circuit design breakdown guides',
      'BST practical video explanations covering agricultural and food systems',
      'Mentorship from Faculty of Technology (USJ, Colombo & Moratuwa)',
    ],
    mentors: [
      { name: 'Nisal Bandara', university: 'Faculty of Tech, USJ', rank: 'Island 3rd (ET)' },
      { name: 'Minoli Rathnayake', university: 'Univ. of Colombo Tech', rank: 'District 1st (Kurunegala)' },
    ],
  },
];

export default function StreamSelector() {
  const [activeTab, setActiveTab] = useState(0);
  const current = STREAMS_DATA[activeTab];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Stream Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-2xl sm:rounded-full bg-slate-100/90 backdrop-blur-md border border-[#E2E8F0] shadow-sm max-w-3xl mx-auto mb-8 sm:mb-10">
        {STREAMS_DATA.map((stream, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={stream.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-[13px] font-bold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-brand-ink text-white shadow-pill-sm'
                  : 'text-brand-slate hover:text-brand-ink hover:bg-white/70'
              }`}
            >
              <span className="flex-none">{stream.icon}</span>
              <span className="whitespace-nowrap">{stream.name}</span>
              {stream.comingSoon && (
                <span
                  className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap leading-none ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  Soon
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dynamic Stream Showcase Card with Glassy Shadow */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-[#E2E8F0] shadow-[0_12px_35px_-10px_rgba(15,42,68,0.08),0_1px_3px_rgba(0,0,0,0.02)] p-6 sm:p-10 transition-all duration-300 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-2/40 to-transparent" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Details */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-sky-1/30 text-sky-deep text-xs font-bold shadow-xs">
                  <span className="flex-none">{current.icon}</span>
                  <span>{current.badge}</span>
                </div>
                {current.comingSoon && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-bold">
                    Coming Soon
                  </span>
                )}
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                Complete {current.name} Mastery
              </h3>
              <p className="mt-3 text-brand-slate text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>

              {/* Subject Badges */}
              <div className="mt-6">
                <span className="text-xs font-bold text-brand-ink uppercase tracking-wider block mb-3">
                  Syllabus Modules Covered:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                  {current.subjects.map((sub) => (
                    <div
                      key={sub.name}
                      className="smooth-hover-zoom p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-2/40 hover:bg-white hover:shadow-xs cursor-default"
                    >
                      <div className="text-xs font-bold text-brand-ink">{sub.name}</div>
                      <div className="text-[11px] font-medium text-brand-slate mt-0.5">{sub.tag}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features List */}
              <div className="mt-6 space-y-2.5">
                <span className="text-xs font-bold text-brand-ink uppercase tracking-wider block mb-1">
                  What Learn-Steer 2.0 Unlocks for You:
                </span>
                {current.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-navy">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-sky-1/20 text-sky-deep mt-0.5 flex-none">
                      <CheckIcon className="w-2.5 h-2.5" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stream CTA */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-brand-slate font-medium">
                <b className="text-brand-ink">100% Free Forever</b> • No credit cards or tuition fees
              </div>
              <Link
                to="/register"
                className="btn-fill-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-1 via-sky-2 to-blue-600 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Start Learning in {current.name}</span>
                  <span aria-hidden>→</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Mentors & Benchmark Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] rounded-2xl p-6 border border-slate-200/70 shadow-sm flex flex-col gap-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-brand-ink uppercase tracking-wider">
                  Top Island Mentors
                </span>
                <span className="text-[11px] font-semibold text-sky-2 bg-sky-1/10 px-2 py-0.5 rounded-full border border-sky-1/20">
                  Verified Alumni
                </span>
              </div>
              <div className="space-y-3">
                {current.mentors.map((mentor, mIdx) => (
                  <div
                    key={mIdx}
                    className="smooth-hover-zoom p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs hover:shadow-md hover:border-sky-2/30 cursor-default flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-brand-ink">{mentor.name}</div>
                      <div className="text-xs text-brand-slate">{mentor.university}</div>
                    </div>
                    <div className="text-[11px] font-bold text-[#0c7a43] bg-[#E7F7EE] px-2 py-1 rounded-full whitespace-nowrap border border-emerald-200/60">
                      {mentor.rank}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Island Simulation Stats */}
            <div className="pt-4 border-t border-slate-200/60">
              <span className="text-xs font-bold text-brand-ink uppercase tracking-wider block mb-3">
                Preparation Advantage
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="smooth-hover-zoom p-3 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs cursor-default">
                  <div className="text-xl font-extrabold text-brand-ink">10+ Yrs</div>
                  <div className="text-[11px] text-brand-slate mt-0.5">Past Paper Wiwarana</div>
                </div>
                <div className="smooth-hover-zoom p-3 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs cursor-default">
                  <div className="text-xl font-extrabold text-sky-2">25 Districts</div>
                  <div className="text-[11px] text-brand-slate mt-0.5">Island Mock Rankings</div>
                </div>
              </div>
            </div>

            {/* Note badge */}
            <div className="p-3.5 rounded-xl bg-sky-1/10 border border-sky-1/20 text-xs text-sky-deep leading-relaxed flex items-start gap-2">
              <LightBulbIcon className="w-4 h-4 text-sky-2 flex-none mt-0.5" />
              <div>
                <b>Did you know?</b> Over 70% of A/L students in outer districts miss university entry by fewer than 0.15 Z-score points due to lack of standard mark schemes. Learn-Steer 2.0 solves this for good.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

