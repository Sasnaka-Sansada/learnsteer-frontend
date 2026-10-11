import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import img1 from '../assets/images/home-img1.png';
import {
  Sparkles,
  ArrowRight,
  Play,
  Clapperboard,
  FileText,
  Notebook,
  FileQuestion,
  ArrowUpRight,
  Trophy,
  Flame,
  CheckCircle2,
  Award,
  TrendingUp,
  Clock,
  Star,
  GraduationCap,
  Users,
  BookOpen,
  FlaskConical,
  Zap,
  Calculator,
  ShieldCheck
} from 'lucide-react';

const stats = [
  { value: '10,000+', label: 'Active Students', sub: 'Across 25 Districts' },
  { value: '1,000+', label: 'Video Lessons', sub: 'HD Syllabus Tutorials' },
  { value: '500+', label: 'Past Papers', sub: 'With Detailed Wiwarana' },
  { value: '4.9 / 5', label: 'Student Rating', sub: '1,200+ Reviews', isRating: true },
];

const streams = [
  {
    id: 'bio',
    name: 'Biological Science',
    icon: FlaskConical,
    subjects: 'Biology, Chemistry, Physics, Agri',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    badge: 'Popular',
    link: '/subjecthub'
  },
  {
    id: 'maths',
    name: 'Physical Science',
    icon: Calculator,
    subjects: 'Combined Maths, Physics, Chemistry, IT',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    badge: 'Comprehensive',
    link: '/subjectlist'
  },
  {
    id: 'tech',
    name: 'Technology Stream',
    icon: Zap,
    subjects: 'Engineering Tech, Bio Systems, SFT',
    color: 'from-orange-500 to-amber-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    badge: 'Expanding',
    link: '/subjectlist'
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: '100% Free Forever',
    desc: 'No paywalls, hidden subscriptions, or premium locks. An initiative by Sasnaka Sansada to democratize education for every Sri Lankan student.',
    bg: 'bg-blue-50',
    text: 'text-[#0B56D2]'
  },
  {
    icon: TrendingUp,
    title: 'Predicted Z-Score Analytics',
    desc: 'Receive statistical Z-Score estimates and percentile benchmarks based on official past grade curves and peer examination performance.',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600'
  },
  {
    icon: BookOpen,
    title: 'Step-by-Step Wiwarana',
    desc: 'Every single past paper MCQ and structured question includes deep scientific explanations highlighting common pitfalls and exam tips.',
    bg: 'bg-purple-50',
    text: 'text-purple-600'
  },
  {
    icon: Flame,
    title: 'Active Recall & Daily Streaks',
    desc: 'Form high-retention study habits with spaced-repetition flashcards, daily 10-minute quiz sprints, and island leaderboard rankings.',
    bg: 'bg-amber-50',
    text: 'text-amber-600'
  }
];

const testimonials = [
  {
    quote: "The timed mock exam simulator gave me the exact timing discipline I needed for Biology Paper I. The question breakdown is unmatched.",
    name: "Kavindi Ranasinghe",
    district: "Colombo District",
    stream: "Bio Science Stream",
    score: "Island Rank #18"
  },
  {
    quote: "Having all past papers from 2000 to 2023 with step-by-step marking schemes completely replaced all my expensive guidebooks.",
    name: "Nuwan Thennakoon",
    district: "Kandy District",
    stream: "Physical Science",
    score: "Island Rank #42"
  },
  {
    quote: "The daily revision modules and active recall questions kept me consistent. It feels like having a private tutor at any time of day.",
    name: "Senuri De Silva",
    district: "Galle District",
    stream: "Bio Science Stream",
    score: "Island Rank #35"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FD] flex flex-col font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-[#0B56D2]">
      <Navbar />

      {/* ─── HERO SECTION ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF5FF] via-white to-[#F8F9FD] pt-12 pb-20 md:pt-16 md:pb-28 border-b border-slate-200/60">
        {/* Subtle background decorative orbs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headline & Action */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/80 px-4 py-1.5 rounded-full mb-6 text-xs font-extrabold text-[#0B56D2] uppercase tracking-wider shadow-sm hover:bg-blue-100/60 transition-colors">
                <Sparkles size={14} className="text-[#0B56D2] animate-pulse" />
                <span>Official Platform for Sri Lankan A/L Students</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black text-slate-900 tracking-tight leading-[1.12]">
                Learn Smarter.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B56D2] via-[#1a6cf0] to-indigo-600">
                  Score Higher.
                </span>
                <br />
                <span className="text-slate-800">Master Your G.C.E. A/Ls.</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                The all-in-one free digital learning ecosystem for Sri Lankan Advanced Level students. Access 1,000+ syllabus video lessons, 20+ years of past papers with wiwarana, smart revision modules & timed mock exams.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <Link
                  to="/register"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0B56D2] hover:bg-[#094bc3] text-white px-8 py-4 rounded-full text-sm font-extrabold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                >
                  <span>Start Learning Free</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/lessonlist"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 px-7 py-4 rounded-full text-sm font-bold shadow-sm hover:shadow transition-all duration-200"
                >
                  <Play size={15} className="text-[#0B56D2] fill-[#0B56D2]" />
                  <span>Watch Free Lessons</span>
                </Link>
              </div>

              {/* Live Metric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 mt-10 border-t border-slate-200/80 w-full">
                {stats.map((s, idx) => (
                  <div key={idx} className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                        {s.value}
                      </span>
                      {s.isRating && <Star size={16} className="text-amber-400 fill-amber-400" />}
                    </div>
                    <span className="text-xs font-bold text-slate-700 mt-0.5">{s.label}</span>
                    <span className="text-[11px] text-slate-400 mt-0.5">{s.sub}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Hero Visual with Interactive Floating Cards */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Glow backdrop */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-200/40 via-indigo-100/30 to-transparent rounded-3xl transform -rotate-1 scale-105" />

              {/* Main Card Frame */}
              <div className="relative bg-white rounded-3xl p-4 shadow-2xl border border-slate-200/80 w-full max-w-[480px]">
                <img
                  src={img1}
                  alt="Learn Steer Student Platform Preview"
                  className="w-full h-auto object-contain rounded-2xl"
                />

                {/* Floating Widget 1: Island Rank */}
                <div className="absolute -top-5 -left-4 sm:-left-6 bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-xl flex items-center gap-3 backdrop-blur-md animate-bounce-slow">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Trophy size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Island Benchmark</p>
                    <p className="text-sm font-black text-slate-800">Island Rank #24</p>
                    <span className="text-[10px] font-extrabold text-emerald-600">+2 Places Up</span>
                  </div>
                </div>

                {/* Floating Widget 2: Predicted Z-Score */}
                <div className="absolute -bottom-5 -right-4 sm:-right-6 bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Trajectory</p>
                    <p className="text-sm font-black text-[#0B56D2]">Z-Score 1.842</p>
                    <span className="text-[10px] font-bold text-slate-500">Bio Science Stream</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── STREAM QUICK ACCESS STRIP ────────────────────────────────────────── */}
      <section className="py-12 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Curriculum Streams
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Choose Your Study Stream
              </h2>
            </div>
            <Link
              to="/subjectlist"
              className="text-sm font-bold text-[#0B56D2] hover:text-[#094bc3] flex items-center gap-1 group"
            >
              <span>View All Subjects</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {streams.map((stream) => {
              const Icon = stream.icon;
              return (
                <Link
                  key={stream.id}
                  to={stream.link}
                  className={`p-6 rounded-2xl border ${stream.border} ${stream.bg} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-800">
                        <Icon size={24} className={stream.text} />
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 border ${stream.border} ${stream.text}`}>
                        {stream.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-800 group-hover:text-[#0B56D2] transition-colors">
                      {stream.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                      {stream.subjects}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-extrabold text-[#0B56D2]">
                    <span>Explore Stream Hub</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── BENTO GRID: EVERYTHING YOU NEED TO ACE A/LS ───────────────────────── */}
      <section className="py-16 md:py-24 bg-[#F8F9FD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
              Core Study Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
              Everything You Need to Ace Your A/Ls
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              Tailored specifically for the Sri Lankan syllabus — no generic content, strictly aligned with NIE examination guidelines.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Bento 1: Video Lessons (Span 2) */}
            <Link
              to="/lessonlist"
              className="relative overflow-hidden rounded-3xl bg-white p-8 md:p-10 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 md:col-span-2 flex flex-col justify-between group min-h-[320px]"
            >
              <div className="relative z-10 max-w-lg">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0B56D2] flex items-center justify-center mb-6 shadow-sm">
                  <Clapperboard size={26} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#0B56D2] transition-colors leading-snug">
                  Curated Video Lessons
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Access 1,000+ high-definition lessons covering Biology, Chemistry, Physics, and Combined Maths. Master difficult concepts through visual models and step-by-step practical walk-throughs.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 relative z-10">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    1000+ Videos
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    Unit-by-Unit
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    Practical Guides
                  </span>
                </div>
                <span className="text-sm font-extrabold text-[#0B56D2] flex items-center gap-1 group-hover:gap-2 transition-all">
                  Browse Lessons <ArrowRight size={15} />
                </span>
              </div>

              {/* Decorative Subtle Watermark */}
              <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 opacity-[0.04] pointer-events-none">
                <Clapperboard size={260} />
              </div>
            </Link>

            {/* Bento 2: Past Papers Archive (Span 1) */}
            <Link
              to="/pastpapers"
              className="rounded-3xl bg-white p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 md:col-span-1 flex flex-col justify-between group min-h-[320px]"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 shadow-sm">
                  <FileText size={26} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                  A/L Past Papers
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Over 500+ structured and MCQ papers from 2000-2023 with step-by-step marking schemes and model answers.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xl font-black text-emerald-600">500+ Papers</p>
                  <p className="text-[11px] text-slate-400 font-semibold">2000 - 2023 Archive</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>

            {/* Bento 3: Revision Modules (Span 1) */}
            <Link
              to="/revision"
              className="rounded-3xl bg-white p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 md:col-span-1 flex flex-col justify-between group min-h-[320px]"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 shadow-sm">
                  <Notebook size={26} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                  Smart Revision
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Concise short notes, active recall flashcards, and essay blueprint guides designed for high-efficiency memory retention.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xl font-black text-amber-600">25 Key Sets</p>
                  <p className="text-[11px] text-slate-400 font-semibold">Active Recall Ready</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>

            {/* Bento 4: Exam Simulator (Span 2) */}
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-8 md:p-10 text-white shadow-xl md:col-span-2 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full relative z-10">
                
                {/* Left inside card */}
                <div className="md:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 text-blue-400 flex items-center justify-center mb-6">
                      <FileQuestion size={26} />
                    </div>
                    <h3 className="text-2xl font-black leading-snug">
                      Real-Time Exam Simulator
                    </h3>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      Timed examination interface with automated countdowns, question flagging, and instant predicted Z-Scores to test your true potential before exam day.
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/mcq-exam"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B56D2] hover:bg-[#094bc3] px-7 py-3.5 text-sm font-extrabold text-white transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl"
                    >
                      <span>Launch Exam Simulator</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* Right inside card: Live interactive preview tile */}
                <div className="md:col-span-5 flex flex-col gap-3">
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-5 backdrop-blur-md">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-white">2023 Biology Model Paper #4</span>
                      <span className="text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                        LIVE
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                      <span>Question 14 of 50</span>
                      <span className="font-mono text-blue-300">01:42:15 Left</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#0B56D2] h-full rounded-full w-[68%]" />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/5 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                      <Trophy size={14} className="text-amber-400" />
                      <span>Island Leaderboard Tracked</span>
                    </div>
                    <span className="text-xs font-bold text-blue-400">View Rank &gt;</span>
                  </div>
                </div>

              </div>

              {/* Decorative radial blur */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            </div>

          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE LEARN STEER (4 PILLARS) ────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
              Why Learn Steer
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
              Engineered for Sri Lankan Exam Excellence
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              We remove the guesswork from your preparation with data-driven insights and verified academic materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl ${b.bg} ${b.text} flex items-center justify-center mb-5 shadow-sm`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── STUDENT SUCCESS STORIES / TESTIMONIALS ────────────────────────────── */}
      <section className="py-16 md:py-24 bg-[#F8F9FD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#0B56D2] uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100">
              Student Voices
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">
              Trusted by Top Island Rankers
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed">
              Real feedback from students across Sri Lanka who transformed their study routines with Learn Steer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.district} · {t.stream}</p>
                  </div>
                  <span className="text-xs font-black text-[#0B56D2] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                    {t.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ─── GRAND CTA BANNER ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#0B56D2] via-[#094bc3] to-[#043387] rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle background circles */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block bg-white/15 border border-white/25 px-4 py-1 rounded-full text-xs font-extrabold tracking-widest uppercase mb-4">
              Join 10,000+ Students Today
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Ready to Ace Your A/L Examinations?
            </h2>

            <p className="text-blue-100 mt-4 text-sm sm:text-base leading-relaxed">
              Create your completely free student account now and immediately unlock syllabus video playlists, past paper wiwarana, and full mock exams.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-[#0B56D2] hover:bg-blue-50 px-8 py-4 rounded-full text-sm font-extrabold shadow-lg shadow-blue-900/30 transition-all hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Create Free Account
              </Link>
              <Link
                to="/subjectlist"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-8 py-4 rounded-full text-sm font-bold transition-all"
              >
                Explore Subjects Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}