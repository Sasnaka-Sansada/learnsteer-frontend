import React from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import PageHero from '../components/public/PageHero';
import {
  BADGE,
  CARD,
  ICON_TILE,
  NAVY_CARD,
  PILL_ON_DARK,
  PILL_ON_DARK_OUTLINE,
  PILL_PRIMARY,
  PILL_SECONDARY,
} from '../components/public/publicStyles';
import {
  GraduationCap,
  BookOpen,
  Award,
  Users,
  Target,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  TrendingUp,
  ShieldCheck,
  Video
} from 'lucide-react';

const stats = [
  { label: 'Active Students', value: '10,000+', icon: Users, sub: 'Across 25 Districts' },
  { label: 'Curated Video Lessons', value: '1,000+', icon: Video, sub: 'Physics, Bio, Chem & Maths' },
  { label: 'Past & Model Papers', value: '500+', icon: BookOpen, sub: 'With Detailed Wiwarana' },
  { label: 'Free Forever', value: '100%', icon: HeartHandshake, sub: 'Non-profit Initiative' },
];

const pillars = [
  {
    icon: GraduationCap,
    title: 'Curriculum-Aligned Learning',
    desc: 'Strictly mapped to the National Institute of Education (NIE) Sri Lanka G.C.E. Advanced Level syllabus for Bio Science and Physical Science.'
  },
  {
    icon: TrendingUp,
    title: 'Z-Score & Rank Analytics',
    desc: 'Realistic timed mock exams with automated marking and algorithmically simulated Z-Score predictions to give students actionable exam insights.'
  },
  {
    icon: Target,
    title: 'Smart Active Recall',
    desc: 'Spaced repetition modules, question flashcards, and essay structural guidance designed to transform cramming into deep, long-term mastery.'
  },
  {
    icon: ShieldCheck,
    title: 'Equal Opportunity for All',
    desc: 'Zero subscription fees, zero paywalls. Built by passionate volunteer university scholars to democratize high-level education island-wide.'
  }
];

const milestones = [
  {
    year: 'Phase 1',
    title: 'Sasnaka Sansada Mission Begins',
    desc: 'Volunteer educators launched island-wide motivational seminars and printed model paper distributions in underserved districts.'
  },
  {
    year: 'Phase 2',
    title: 'Digital Platform Launch',
    desc: 'Launched Learn Steer web platform to host digitized syllabus videos, MCQ banks, and online timed exams accessible from any smartphone or PC.'
  },
  {
    year: 'Phase 3',
    title: 'Island-Wide Analytics & Wiwarana',
    desc: 'Integrated interactive review systems, instant marking, structured essays guides, and real-time comparative rankings for A/L candidates.'
  }
];

const highlights = [
  'Full syllabus coverage for Bio Science and Physical Science streams',
  'Realistic island-wide benchmark ranking and percentile metrics',
  'Curated past paper repository with step-by-step marking schemes',
  'Active community guidance and university student mentors'
];

/* ---------- class groups ---------- */
const CONTAINER = 'mx-auto w-full max-w-7xl px-6 lg:px-8';
const SECTION_TITLE = 'mt-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl';
const BODY = 'text-sm leading-relaxed text-slate-600 md:text-base';
const SMALL_BADGE = 'inline-flex rounded-pill border border-sky-1/25 bg-sky-1/10 px-3 py-1 text-xs font-black text-sky-deep';

export default function About() {
  return (
    <div className="ls-public min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <SiteHeader />

      <main id="main-content" className="flex flex-col">
        <PageHero
          icon={HeartHandshake}
          badge="About Learn Steer & Sasnaka Sansada"
          title={
            <>
              Democratizing <span className="text-sky-2">A/L Education</span> Across Sri Lanka
            </>
          }
          lead="We believe every Advanced Level student deserves access to top-tier lectures, quality past papers, and mock exam analytics — entirely free of charge, regardless of their school or district."
        >
          <Link to="/register" className={PILL_PRIMARY}>
            <span>Join Free Today</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/subjectlist" className={PILL_SECONDARY}>
            Explore Syllabus
          </Link>
        </PageHero>

        {/* STATS */}
        <section className="border-b border-slate-200/80 bg-white py-12">
          <div className={CONTAINER}>
            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {stats.map(({ icon, label, value, sub }) => {
                const StatIcon = icon;
                return (
                  <div key={label} className="flex flex-col items-center rounded-lg border border-slate-200/80 bg-[#F8F9FD] p-4 text-center md:p-6">
                    <div className={`${ICON_TILE} mb-3`}>
                      <StatIcon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-3xl font-black tracking-tight text-brand-ink md:text-4xl">{value}</span>
                    <span className="mt-1 text-sm font-bold text-slate-700">{label}</span>
                    <span className="mt-0.5 text-xs font-medium text-slate-500">{sub}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className={`${CONTAINER} py-16 md:py-20`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <span className={BADGE}>Our Vision & Purpose</span>
              <h2 className={SECTION_TITLE}>Bridging the Educational Divide in Advanced Level Preparation</h2>
              <p className={`${BODY} mt-4`}>
                Preparing for the Sri Lankan G.C.E. Advanced Level is one of the most defining academic milestones in a student&#39;s life. However, high-quality tuition and personalized feedback have historically been inaccessible to many students outside major metropolitan hubs.
              </p>
              <p className={`${BODY} mt-3`}>
                Learn Steer bridges this gap by combining modern e-learning tools with rich educational content prepared by veteran teachers and high-ranking university alumni. From detailed video explanations to simulated exam rooms with timers, students gain the confidence needed to excel.
              </p>

              <ul className="mt-6 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-sky-2" aria-hidden="true" />
                    <span className="text-sm font-semibold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${NAVY_CARD} flex min-h-[400px] flex-col justify-between p-8 md:p-10`}>
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-pill border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white">
                  <Award size={14} aria-hidden="true" />
                  <span>Non-Profit Educational Impact</span>
                </p>
                <blockquote className="text-2xl font-extrabold leading-snug md:text-3xl">
                  &#34;Every student who dreams of entering university should have an equal shot at excellence.&#34;
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Learn Steer is developed as part of the social responsibility projects of Sasnaka Sansada, empowering youth through skill development, technology, and free education.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div>
                  <p className="text-base font-extrabold text-white">Sasnaka Sansada</p>
                  <p className="text-xs text-slate-300">Youth Educational Foundation, Sri Lanka</p>
                </div>
                <Link to="/contact" className={PILL_ON_DARK}>
                  Contact Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* METHODOLOGY */}
        <section className="border-y border-slate-200/80 bg-white py-16">
          <div className={CONTAINER}>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className={BADGE}>Our Methodology</span>
              <h2 className={SECTION_TITLE}>How Learn Steer Accelerates Student Readiness</h2>
              <p className="mt-3 text-sm text-slate-500 md:text-base">
                A comprehensive learning engine designed specifically around the demands of the Sri Lankan A/L examination.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {pillars.map(({ icon, title, desc }) => {
                const PillarIcon = icon;
                return (
                  <div key={title} className={`${CARD} p-6`}>
                    <div className={`${ICON_TILE} mb-5`}>
                      <PillarIcon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug text-slate-900">{title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:py-20 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">Our Journey & Roadmap</h2>
            <p className="mt-2 text-sm text-slate-500">
              Continuous development with direct feedback from students and educators across the island.
            </p>
          </div>

          <ol className="space-y-4 md:space-y-5">
            {milestones.map((m) => (
              <li key={m.year} className={`${CARD} flex flex-col gap-3 p-6 md:flex-row md:items-center md:gap-6`}>
                <div className="w-24 flex-shrink-0">
                  <span className={SMALL_BADGE}>{m.year}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-extrabold text-slate-900">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA (landing "Ready to start practicing?" card treatment) */}
        <section className="px-6 pb-16 md:pb-20">
          <div className={`${NAVY_CARD} mx-auto max-w-4xl px-6 py-10 text-center sm:px-12 sm:py-14`}>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
              Ready to Supercharge Your A/L Preparation?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              Create your free student account now and unlock structured lessons, past papers, and mock exams today.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/register" className={PILL_ON_DARK}>
                Get Started for Free
              </Link>
              <Link to="/pastpapers" className={PILL_ON_DARK_OUTLINE}>
                Browse Past Papers
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
