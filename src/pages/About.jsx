import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Sparkles, 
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
    desc: 'Strictly mapped to the National Institute of Education (NIE) Sri Lanka G.C.E. Advanced Level syllabus for Bio Science and Physical Science.',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    textColor: 'text-blue-600'
  },
  {
    icon: TrendingUp,
    title: 'Z-Score & Rank Analytics',
    desc: 'Realistic timed mock exams with automated marking and algorithmically simulated Z-Score predictions to give students actionable exam insights.',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    textColor: 'text-emerald-600'
  },
  {
    icon: Target,
    title: 'Smart Active Recall',
    desc: 'Spaced repetition modules, question flashcards, and essay structural guidance designed to transform cramming into deep, long-term mastery.',
    color: 'from-amber-500 to-orange-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    textColor: 'text-amber-600'
  },
  {
    icon: ShieldCheck,
    title: 'Equal Opportunity for All',
    desc: 'Zero subscription fees, zero paywalls. Built by passionate volunteer university scholars to democratize high-level education island-wide.',
    color: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
    textColor: 'text-purple-600'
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

export default function About() {
  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-[#F8F9FD] py-16 md:py-24 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 bg-blue-100/70 border border-blue-200/80 px-4 py-1.5 rounded-full mb-6 text-xs font-bold text-[#0B56D2] uppercase tracking-wider shadow-sm">
              <Sparkles size={14} className="text-[#0B56D2]" />
              <span>About Learn Steer & Sasnaka Sansada</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight md:leading-tight">
              Democratizing <span className="text-[#0B56D2]">A/L Education</span> Across Sri Lanka
            </h1>

            <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
              We believe every Advanced Level student deserves access to top-tier lectures, quality past papers, and mock exam analytics — entirely free of charge, regardless of their school or district.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                to="/register"
                className="bg-[#0B56D2] hover:bg-[#094bc3] text-white px-7 py-3 rounded-full text-sm font-bold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2"
              >
                <span>Join Free Today</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/subjectlist"
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-7 py-3 rounded-full text-sm font-bold transition-all shadow-sm"
              >
                Explore Syllabus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-12 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50/60 border border-slate-100">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B56D2] flex items-center justify-center mb-3">
                    <Icon size={24} />
                  </div>
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">{s.value}</span>
                  <span className="text-sm font-bold text-slate-700 mt-1">{s.label}</span>
                  <span className="text-xs text-slate-400 font-medium mt-0.5">{s.sub}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE MISSION & VISION */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Our Vision & Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">
              Bridging the Educational Divide in Advanced Level Preparation
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed text-sm md:text-base">
              Preparing for the Sri Lankan G.C.E. Advanced Level is one of the most defining academic milestones in a student&#39;s life. However, high-quality tuition and personalized feedback have historically been inaccessible to many students outside major metropolitan hubs.
            </p>
            <p className="text-slate-600 mt-3 leading-relaxed text-sm md:text-base">
              Learn Steer bridges this gap by combining modern e-learning tools with rich educational content prepared by veteran teachers and high-ranking university alumni. From detailed video explanations to simulated exam rooms with timers, students gain the confidence needed to excel.
            </p>

            <div className="mt-6 space-y-3">
              {[
                'Full syllabus coverage for Bio Science and Physical Science streams',
                'Realistic island-wide benchmark ranking and percentile metrics',
                'Curated past paper repository with step-by-step marking schemes',
                'Active community guidance and university student mentors'
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0B56D2] to-[#1a6cf0] rounded-3xl p-8 md:p-10 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden flex flex-col justify-between min-h-[400px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-bold text-white mb-4 border border-white/20">
                <Award size={14} />
                <span>Non-Profit Educational Impact</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold leading-snug">
                &#34;Every student who dreams of entering university should have an equal shot at excellence.&#34;
              </h3>
              <p className="text-blue-100 text-sm mt-4 leading-relaxed">
                Learn Steer is developed as part of the social responsibility projects of Sasnaka Sansada, empowering youth through skill development, technology, and free education.
              </p>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-white/20 flex items-center justify-between">
              <div>
                <p className="font-extrabold text-white text-base">Sasnaka Sansada</p>
                <p className="text-xs text-blue-200">Youth Educational Foundation, Sri Lanka</p>
              </div>
              <Link to="/contact" className="bg-white text-[#0B56D2] hover:bg-blue-50 text-xs font-bold px-4 py-2 rounded-full transition-colors">
                Contact Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS GRID */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Our Methodology
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
              How Learn Steer Accelerates Student Readiness
            </h2>
            <p className="text-slate-500 mt-2 text-sm md:text-base">
              A comprehensive learning engine designed specifically around the demands of the Sri Lankan A/L examination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className={`p-6 rounded-2xl border ${p.border} ${p.bg} flex flex-col justify-between hover:shadow-md transition-shadow`}>
                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center ${p.textColor} shadow-sm mb-5`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-800 leading-snug">{p.title}</h3>
                    <p className="text-xs md:text-sm text-slate-600 mt-2.5 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROADMAP / MILESTONES */}
      <section className="py-16 md:py-20 max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Our Journey & Roadmap
          </h2>
          <p className="text-slate-500 mt-1 text-sm">
            Continuous development with direct feedback from students and educators across the island.
          </p>
        </div>

        <div className="space-y-6">
          {milestones.map((m, idx) => (
            <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center gap-4 md:gap-6 hover:border-blue-200 transition-colors">
              <div className="w-24 flex-shrink-0">
                <span className="bg-blue-50 text-[#0B56D2] font-black text-xs px-3 py-1 rounded-full border border-blue-100">
                  {m.year}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-base font-extrabold text-slate-800">{m.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-br from-[#0B56D2] to-[#043387] py-16 px-6 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to Supercharge Your A/L Preparation?</h2>
          <p className="text-blue-100 mt-3 text-base">
            Create your free student account now and unlock structured lessons, past papers, and mock exams today.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-[#0B56D2] hover:bg-blue-50 px-8 py-3 rounded-full text-sm font-bold shadow-lg transition-all"
            >
              Get Started for Free
            </Link>
            <Link
              to="/pastpapers"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-full text-sm font-bold transition-all"
            >
              Browse Past Papers
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}