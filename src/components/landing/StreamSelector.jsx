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

const STREAMS_DATA = [
  {
    id: 'Biological Science',
    name: 'Biological Science',
    comingSoon: false,
    badge: 'Biology, Chemistry, Physics / Agriculture',
    icon: <MicroscopeIcon className="w-4 h-4 text-emerald-600" />,
    description:
      'Structured past paper wiwarana, active-recall MCQs, and marking-scheme guidance for Bio Science candidates.',
    subjects: [
      { name: 'Biology', tag: 'Physiology & Genetics' },
      { name: 'Chemistry', tag: 'Structures & Organic' },
      { name: 'Physics', tag: 'Waves & Radiation' },
      { name: 'Agricultural Science', tag: 'Applied Agro-Bio' },
    ],
    mentors: [
      { name: 'Verosha Gaganathara', university: 'Faculty of Medicine, Univ. of Peradeniya', rank: 'Island 405 • Colombo' },
      { name: 'Melani Wijesinghe', university: 'Faculty of Medicine, Univ. of Peradeniya', rank: 'District 20th • Kandy' },
    ],
  },
  {
    id: 'Physical Science',
    name: 'Physical Science',
    comingSoon: true,
    badge: 'Combined Maths, Physics, Chemistry / ICT',
    icon: <CompassIcon className="w-4 h-4 text-sky-2" />,
    description:
      'Timed problem sets and step-by-step past paper breakdowns across Combined Maths, Physics, Chemistry, and ICT.',
    subjects: [
      { name: 'Combined Mathematics', tag: 'Pure & Applied' },
      { name: 'Physics', tag: 'Mechanics & Fields' },
      { name: 'Chemistry', tag: 'Inorganic & Organic' },
      { name: 'ICT', tag: 'Algorithms & Systems' },
    ],
    mentors: [
      { name: 'Yasiru Bandara', university: 'University of Moratuwa', rank: 'District 9th • Kandy' },
      { name: 'Dulani Wickramasinghe', university: 'University of Moratuwa', rank: 'District 1st • Gampaha' },
    ],
  },
  {
    id: 'Technology Stream',
    name: 'Technology Stream',
    comingSoon: true,
    badge: 'Engineering Tech, Biosystems Tech & Science for Tech',
    icon: <CogIcon className="w-4 h-4 text-[#B05E12]" />,
    description:
      'Core theory, SFT calculations, and practical exam preparation for Engineering and Biosystems Technology.',
    subjects: [
      { name: 'Engineering Technology (ET)', tag: 'Mechanics & Electronics' },
      { name: 'Biosystems Technology (BST)', tag: 'Food & Bio Systems' },
      { name: 'Science for Technology (SFT)', tag: 'Core Math & Physics' },
      { name: 'Information Technology', tag: 'Practical Computing' },
    ],
    mentors: [
      { name: 'Nisal Bandara', university: 'Faculty of Tech, USJ', rank: 'Island 3rd • ET' },
      { name: 'Minoli Rathnayake', university: 'Univ. of Colombo Tech', rank: 'District 1st • Kurunegala' },
    ],
  },
];

export default function StreamSelector() {
  const [activeTab, setActiveTab] = useState(0);
  const current = STREAMS_DATA[activeTab];

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Stream Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-2xl sm:rounded-full bg-slate-100/90 border border-[#E2E8F0] max-w-3xl mx-auto mb-8">
        {STREAMS_DATA.map((stream, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={stream.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-[13px] font-bold transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'bg-brand-ink text-white shadow-sm'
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

      {/* Stream Showcase Card */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E8F0] shadow-[0_8px_28px_-12px_rgba(15,42,68,0.08)] p-6 sm:p-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Details */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                  {current.name}
                </h3>
                {current.comingSoon && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-bold">
                    Coming Soon
                  </span>
                )}
              </div>
              <p className="mt-2.5 text-brand-slate text-sm sm:text-[15px] leading-relaxed">
                {current.description}
              </p>

              {/* Subject Grid */}
              <div className="mt-6">
                <span className="text-[11px] font-bold text-brand-slate uppercase tracking-wider block mb-2.5">
                  Subjects
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {current.subjects.map((sub) => (
                    <div
                      key={sub.name}
                      className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                    >
                      <div className="text-xs sm:text-[13px] font-bold text-brand-ink">{sub.name}</div>
                      <div className="text-[11px] font-medium text-brand-slate mt-0.5">{sub.tag}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stream Actions */}
            <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-ink text-white font-bold text-xs sm:text-sm hover:bg-sky-deep transition-colors"
              >
                <span>Sign In to Start</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                to="/mcq-exam"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#E2E8F0] bg-white text-brand-ink font-bold text-xs sm:text-sm hover:bg-slate-50 transition-colors"
              >
                Try Free Quiz
              </Link>
            </div>
          </div>

          {/* Right Mentors & Benchmark Card */}
          <div className="lg:col-span-5 bg-[#F8FAFC] rounded-2xl p-5 sm:p-6 border border-[#E2E8F0] flex flex-col gap-5">
            <div>
              <span className="text-[11px] font-bold text-brand-slate uppercase tracking-wider block mb-3">
                Stream Mentors
              </span>
              <div className="space-y-2.5">
                {current.mentors.map((mentor, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-brand-ink truncate">{mentor.name}</div>
                      <div className="text-xs text-brand-slate truncate">{mentor.university}</div>
                    </div>
                    <div className="text-[11px] font-bold text-[#0c7a43] bg-[#E7F7EE] px-2.5 py-1 rounded-full whitespace-nowrap flex-none">
                      {mentor.rank}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/70 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white border border-[#E2E8F0]">
                <div className="text-lg font-extrabold text-brand-ink">10+ Yrs</div>
                <div className="text-[11px] text-brand-slate mt-0.5">Past Papers</div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-[#E2E8F0]">
                <div className="text-lg font-extrabold text-sky-2">25 Districts</div>
                <div className="text-[11px] text-brand-slate mt-0.5">Mock Rankings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
