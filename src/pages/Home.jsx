import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import img1 from '../assets/images/home-img1.png';
import bg from '../assets/images/LearnSteerNewHero.jpg';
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
    bg: 'bg-white',
    border: 'border-[#C3C6D7]',
    text: 'text-sky-2',
    badge: 'Popular',
    link: '/subjecthub'
  },
  {
    id: 'maths',
    name: 'Physical Science',
    icon: Calculator,
    subjects: 'Combined Maths, Physics, Chemistry, IT',
    bg: 'bg-white',
    border: 'border-[#C3C6D7]',
    text: 'text-sky-2',
    badge: 'Comprehensive',
    link: '/subjectlist'
  },
  {
    id: 'tech',
    name: 'Technology Stream',
    icon: Zap,
    subjects: 'Engineering Tech, Bio Systems, SFT',
    bg: 'bg-white',
    border: 'border-[#C3C6D7]',
    text: 'text-sky-2',
    badge: 'Expanding',
    link: '/subjectlist'
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: '100% Free Forever',
    desc: 'No paywalls, hidden subscriptions, or premium locks. An initiative by Sasnaka Sansada to democratize education for every Sri Lankan student.',
    bg: 'bg-sky-2/10',
    text: 'text-sky-2'
  },
  {
    icon: TrendingUp,
    title: 'Predicted Z-Score Analytics',
    desc: 'Receive statistical Z-Score estimates and percentile benchmarks based on official past grade curves and peer examination performance.',
    bg: 'bg-sky-2/10',
    text: 'text-sky-2'
  },
  {
    icon: BookOpen,
    title: 'Step-by-Step Wiwarana',
    desc: 'Every single past paper MCQ and structured question includes deep scientific explanations highlighting common pitfalls and exam tips.',
    bg: 'bg-sky-2/10',
    text: 'text-sky-2'
  },
  {
    icon: Flame,
    title: 'Active Recall & Daily Streaks',
    desc: 'Form high-retention study habits with spaced-repetition flashcards, daily 10-minute quiz sprints, and island leaderboard rankings.',
    bg: 'bg-sky-2/10',
    text: 'text-sky-2'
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
    <div className="min-h-screen bg-white flex flex-col font-sans text-brand-navy antialiased selection:bg-sky-2/15 selection:text-sky-2">
      <Navbar />

         {/* ─── HERO SECTION ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-12 md:pt-16 border-b border-[#C3C6D7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto flex flex-col text-center items-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#E3E8EF] px-4 py-1.5 rounded-full mb-6 text-[11px] font-bold text-brand-ink uppercase tracking-[1.2px] shadow-proof">
              <Sparkles size={14} className="text-sky-2" />
              <span>Official Platform for Sri Lankan A/L Students</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-extrabold text-brand-ink tracking-[-0.03em] leading-[1.02] text-[clamp(32px,8vw,48px)] md:text-[clamp(32px,5.4vw,68px)]">
              Learn Smarter.
              <br />
              <span className="text-sky-2">Score Higher.</span>
              <br />
              <span className='text-[clamp(16px,2vw,24px)] md:text-[clamp(16px,3.4vw,34px)]'>
                Master Your G.C.E. A/Ls.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-base font-medium text-brand-slate leading-[1.6] max-w-xl">
              The all-in-one free digital learning ecosystem for Sri Lankan Advanced Level students. Access 1,000+ syllabus video lessons, 20+ years of past papers with wiwarana, smart revision modules & timed mock exams.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="flex items-center justify-center gap-2 bg-brand-ink text-white px-8 py-4 rounded-full text-sm font-bold shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
              >
                <span>Start Learning Free</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/lessonlist"
                className="flex items-center justify-center gap-2 bg-white hover:bg-[#EEF1F5] text-brand-ink border border-[#C3C6D7] px-7 py-4 rounded-full text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
              >
                <Play size={15} className="text-sky-2 fill-sky-2" />
                <span>Watch Free Lessons</span>
              </Link>
            </div>

          </div>
        </div>

        <img src={bg} alt="" className="relative block w-full h-auto -mt-6 lg:-mt-96 md:-mt-32  sm:-mt-32 pointer-events-none select-none" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />
      </section>

      {/* ─── STATS STRIP ───────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-[#C3C6D7] py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-[-0.02em]">
                  {s.value}
                </span>
                {s.isRating && <Star size={16} className="text-coral fill-coral" />}
              </div>
              <span className="text-[13px] font-semibold text-brand-ink mt-0.5">{s.label}</span>
              <span className="text-[11.5px] font-medium text-brand-slate mt-0.5">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── STREAM QUICK ACCESS STRIP ────────────────────────────────────────── */}
      <section className="py-12 bg-white border-b border-[#C3C6D7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-[11px] font-bold text-sky-2 uppercase tracking-[1.2px] bg-sky-2/10 px-3 py-1 rounded-full">
                Curriculum Streams
              </span>
              <h2 className="font-heading text-[26px] font-extrabold text-brand-ink tracking-[-0.02em] mt-2">
                Choose Your Study Stream
              </h2>
            </div>
            <Link
              to="/subjectlist"
              className="text-sm font-bold text-sky-2 hover:text-brand-ink flex items-center gap-1 group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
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
                  className={`p-6 rounded-[26px] border ${stream.border} ${stream.bg} hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-[13px] bg-sky-2/10 flex items-center justify-center">
                        <Icon size={24} className={stream.text} />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF1F5] text-brand-ink">
                        {stream.badge}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-extrabold text-brand-ink group-hover:text-sky-2 transition-colors">
                      {stream.name}
                    </h3>
                    <p className="text-[13px] text-brand-slate mt-1.5 leading-relaxed font-medium">
                      {stream.subjects}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C3C6D7] flex items-center justify-between text-[13px] font-bold text-sky-2">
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
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-sky-2 uppercase tracking-[1.2px] bg-sky-2/10 px-3.5 py-1 rounded-full">
              Core Study Hubs
            </span>
            <h2 className="font-heading text-[26px] font-extrabold text-brand-ink mt-3 tracking-[-0.02em]">
              Everything You Need to Ace Your A/Ls
            </h2>
            <p className="text-brand-slate font-medium mt-2 text-sm sm:text-base leading-relaxed">
              Tailored specifically for the Sri Lankan syllabus — no generic content, strictly aligned with NIE examination guidelines.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Bento 1: Video Lessons (Span 2) */}
            <Link
              to="/lessonlist"
              className="relative overflow-hidden rounded-[26px] bg-white p-8 md:p-10 border border-[#C3C6D7] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 md:col-span-2 flex flex-col justify-between group min-h-[320px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <div className="relative z-10 max-w-lg">
                <div className="w-14 h-14 rounded-[13px] bg-sky-2/10 text-sky-2 flex items-center justify-center mb-6">
                  <Clapperboard size={26} />
                </div>
                <h3 className="font-heading text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] group-hover:text-sky-2 transition-colors leading-snug">
                  Curated Video Lessons
                </h3>
                <p className="mt-3 text-[13.5px] text-brand-slate leading-relaxed">
                  Access 1,000+ high-definition lessons covering Biology, Chemistry, Physics, and Combined Maths. Master difficult concepts through visual models and step-by-step practical walk-throughs.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 relative z-10">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#EEF1F5] px-3 py-1 text-xs font-bold text-brand-ink">
                    1000+ Videos
                  </span>
                  <span className="rounded-full bg-[#EEF1F5] px-3 py-1 text-xs font-bold text-brand-ink">
                    Unit-by-Unit
                  </span>
                  <span className="rounded-full bg-[#EEF1F5] px-3 py-1 text-xs font-bold text-brand-ink">
                    Practical Guides
                  </span>
                </div>
                <span className="text-sm font-bold text-sky-2 flex items-center gap-1 group-hover:gap-2 transition-all">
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
              className="rounded-[26px] bg-white p-8 border border-[#C3C6D7] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 md:col-span-1 flex flex-col justify-between group min-h-[320px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <div>
                <div className="w-14 h-14 rounded-[13px] bg-sky-2/10 text-sky-2 flex items-center justify-center mb-6">
                  <FileText size={26} />
                </div>
                <h3 className="font-heading text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] group-hover:text-sky-2 transition-colors leading-snug">
                  A/L Past Papers
                </h3>
                <p className="mt-3 text-[13.5px] text-brand-slate leading-relaxed">
                  Over 500+ structured and MCQ papers from 2000-2023 with step-by-step marking schemes and model answers.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E3E8EF] flex items-center justify-between">
                <div>
                  <p className="font-heading text-xl font-extrabold text-brand-ink">500+ Papers</p>
                  <p className="text-[11px] text-brand-slate font-semibold">2000 - 2023 Archive</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-sky-2/10 flex items-center justify-center text-sky-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>

            {/* Bento 3: Revision Modules (Span 1) */}
            <Link
              to="/revision"
              className="rounded-[26px] bg-white p-8 border border-[#C3C6D7] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 md:col-span-1 flex flex-col justify-between group min-h-[320px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <div>
                <div className="w-14 h-14 rounded-[13px] bg-sky-2/10 text-sky-2 flex items-center justify-center mb-6">
                  <Notebook size={26} />
                </div>
                <h3 className="font-heading text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] group-hover:text-sky-2 transition-colors leading-snug">
                  Smart Revision
                </h3>
                <p className="mt-3 text-[13.5px] text-brand-slate leading-relaxed">
                  Concise short notes, active recall flashcards, and essay blueprint guides designed for high-efficiency memory retention.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E3E8EF] flex items-center justify-between">
                <div>
                  <p className="font-heading text-xl font-extrabold text-brand-ink">25 Key Sets</p>
                  <p className="text-[11px] text-brand-slate font-semibold">Active Recall Ready</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-sky-2/10 flex items-center justify-center text-sky-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>

            {/* Bento 4: Exam Simulator (Span 2) */}
            <div className="rounded-[26px] bg-white border border-[#C3C6D7] p-8 md:p-10 text-brand-ink shadow-sm md:col-span-2 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full relative z-10">
                
                {/* Left inside card */}
                <div className="md:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-14 h-14 rounded-[13px] bg-sky-2/10 text-sky-2 flex items-center justify-center mb-6">
                      <FileQuestion size={26} />
                    </div>
                    <h3 className="font-heading text-[24px] font-extrabold tracking-[-0.02em] leading-snug">
                      Real-Time Exam Simulator
                    </h3>
                    <p className="mt-3 text-[13.5px] text-brand-slate leading-relaxed">
                      Timed examination interface with automated countdowns, question flagging, and instant predicted Z-Scores to test your true potential before exam day.
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/mcq-exam"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-ink px-7 py-3.5 text-sm font-bold text-white transition-all shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
                    >
                      <span>Launch Exam Simulator</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                {/* Right inside card: Live interactive preview tile */}
                <div className="md:col-span-5 flex flex-col gap-3">
                  <div className="rounded-[13px] bg-[#EEF1F5] border border-[#C3C6D7] p-5">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-brand-ink">2023 Biology Model Paper #4</span>
                      <span className="text-[11px] font-bold uppercase bg-success-bg text-success-fg px-2 py-0.5 rounded-full">
                        LIVE
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-brand-slate mb-2">
                      <span>Question 14 of 50</span>
                      <span className="font-mono text-sky-2">01:42:15 Left</span>
                    </div>
                    <div className="w-full bg-[#C3C6D7]/50 h-2 rounded-full overflow-hidden">
                      <div className="bg-sky-2 h-full rounded-full w-[68%]" />
                    </div>
                  </div>

                  <div className="rounded-[13px] bg-[#EEF1F5] border border-[#C3C6D7] p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-slate">
                      <Trophy size={14} className="text-[#B05E12]" />
                      <span>Island Leaderboard Tracked</span>
                    </div>
                    <span className="text-xs font-bold text-sky-2">View Rank &gt;</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE LEARN STEER (4 PILLARS) ────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white border-y border-[#C3C6D7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-sky-2 uppercase tracking-[1.2px] bg-sky-2/10 px-3.5 py-1 rounded-full">
              Why Learn Steer
            </span>
            <h2 className="font-heading text-[26px] font-extrabold text-brand-ink mt-3 tracking-[-0.02em]">
              Engineered for Sri Lankan Exam Excellence
            </h2>
            <p className="text-brand-slate font-medium mt-2 text-sm sm:text-base leading-relaxed">
              We remove the guesswork from your preparation with data-driven insights and verified academic materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#C3C6D7] rounded-[26px] p-6 flex flex-col justify-between hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-[13px] ${b.bg} ${b.text} flex items-center justify-center mb-5`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="font-heading text-base font-extrabold text-brand-ink leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-[13.5px] text-brand-slate mt-2 leading-relaxed">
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
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-sky-2 uppercase tracking-[1.2px] bg-sky-2/10 px-3.5 py-1 rounded-full">
              Student Voices
            </span>
            <h2 className="font-heading text-[26px] font-extrabold text-brand-ink mt-3 tracking-[-0.02em]">
              Trusted by Top Island Rankers
            </h2>
            <p className="text-brand-slate font-medium mt-2 text-sm sm:text-base leading-relaxed">
              Real feedback from students across Sri Lanka who transformed their study routines with Learn Steer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[26px] p-7 border border-[#C3C6D7] shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex gap-1 text-coral mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[15px] font-medium text-brand-ink leading-relaxed not-italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E3E8EF] flex items-center justify-between">
                  <div>
                    <h4 className="font-heading text-sm font-extrabold text-brand-ink">{t.name}</h4>
                    <p className="text-[13px] font-medium text-brand-slate">{t.district} · {t.stream}</p>
                  </div>
                  <span className="text-xs font-bold text-sky-2 bg-sky-2/10 px-2.5 py-1 rounded-full">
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
        <div className="max-w-5xl mx-auto bg-white border border-[#C3C6D7] rounded-[26px] p-10 md:p-16 text-center text-brand-ink shadow-sm relative overflow-hidden">

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-block bg-sky-2/10 text-sky-2 px-4 py-1 rounded-full text-[11px] font-bold tracking-[1.2px] uppercase mb-4">
              Join 10,000+ Students Today
            </span>

            <h2 className="font-heading font-extrabold text-brand-ink tracking-[-0.03em] leading-[1.02] text-[clamp(32px,5.4vw,48px)]">
              Ready to Ace Your A/L Examinations?
            </h2>

            <p className="text-brand-slate font-medium mt-4 text-sm sm:text-base leading-relaxed">
              Create your completely free student account now and immediately unlock syllabus video playlists, past paper wiwarana, and full mock exams.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                to="/register"
                className="bg-brand-ink text-white px-8 py-4 rounded-full text-sm font-bold shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
              >
                Create Free Account
              </Link>
              <Link
                to="/subjectlist"
                className="bg-white hover:bg-[#EEF1F5] text-brand-ink border border-[#C3C6D7] px-8 py-4 rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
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