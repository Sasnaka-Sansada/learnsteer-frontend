import React, { useEffect, useState } from 'react';
import SideBarLayout from '../components/SideBarLayout';
import { Link } from 'react-router-dom';
import { getSubjects, fallbackSubjects } from '../services/subjectService';
import {
  Trophy,
  ArrowRight, 
  ChevronRight,
} from 'lucide-react';



// ─── Subject Card ─────────────────────────────────────────────────────────────
const SubjectCard = ({ subject,stream }) => {
  const Icon = subject.icon;
  const subjectData = {id: subject.id, name: subject.name, stream: stream,color:subject.color}
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 border-t-4 ${subject.accentBorder} shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col p-5 gap-4`}
    >
      {/* Top Row: Icon + Ready Badge */}
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 ${subject.iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
          <Icon size={20} className={subject.iconColor} />
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${subject.readyBadgeBg} ${subject.readyColor}`}>
          {String(subject.readyPct).padStart(2, '0')}% Ready
        </span>
      </div>

      {/* Subject Name */}
      <div>
        <h3 className="text-[15px] font-extrabold text-slate-800">{subject.name}</h3>
        <div className="flex items-center gap-3 mt-1 text-[12px] text-slate-400 font-medium">
          <span>{subject.lessons} Lessons</span>
          {subject.papers && (
            <>
              <span className="w-1 h-1 bg-slate-300 rounded-full inline-block" />
              <span>{subject.papers} Papers</span>
            </>
          )}
        </div>
      </div>

      {/* Completion Bar */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Completion</span>
          <span className="text-[12px] font-bold text-slate-600">{subject.completion}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5">
          <div
            className={`${subject.completionBar} h-1.5 rounded-full transition-all duration-700`}
            style={{ width: `${subject.completion}%` }}
          />
        </div>
      </div>

      {/* Action Link */}
      <Link to={`/subjecthub/${subject.id}`} state={{subject : subjectData}}>
        <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#0B56D2] hover:gap-3 transition-all duration-200 mt-auto group">
          {subject.action}
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </Link>
    </div>
  );
};

// ─── Motivational Banner ──────────────────────────────────────────────────────
const MotivationalBanner = () => (
  <div className="relative bg-gradient-to-br from-[#0B56D2] via-[#1a6cf0] to-[#3b82f6] rounded-2xl p-7 overflow-hidden flex items-center justify-between gap-6">
    {/* Decorative circles */}
    <div className="absolute -top-8 -left-8 w-36 h-36 bg-white/5 rounded-full" />
    <div className="absolute -bottom-10 left-24 w-44 h-44 bg-white/5 rounded-full" />
    <div className="absolute top-0 right-1/3 w-20 h-20 bg-white/5 rounded-full" />

    {/* Left: Quote + CTA */}
    <div className="relative z-10 flex flex-col gap-3 max-w-[55%]">
      <h2 className="text-[1.4rem] font-extrabold text-white leading-snug">
        "The expert in anything was once a beginner."
      </h2>
      <p className="text-blue-100 text-[13px] leading-relaxed">
        Keep pushing! You've completed 5 lessons this week. You're currently on a 12-day streak.
      </p>
      <button className="mt-1 self-start bg-white text-[#0B56D2] hover:bg-blue-50 font-bold text-[13px] px-5 py-2.5 rounded-full shadow-md shadow-blue-900/20 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98]">
        View Study Planner
      </button>
    </div>

    {/* Right: Decorative illustration */}
    <div className="relative z-10 flex-shrink-0 w-36 h-36 rounded-2xl overflow-hidden bg-blue-800/30 border border-white/10 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-1">📚</div>
        <p className="text-blue-200 text-[10px] font-semibold">Study Hard!</p>
      </div>
    </div>
  </div>
);

// ─── Subject List Page ────────────────────────────────────────────────────────
export default function SubjectList() {
  const [subjectList, setSubjectList] = useState(fallbackSubjects);
  const [islandRank, setIslandRank] = useState(null)
  const [stream,setStream] = useState(null);
  useEffect(() => {
    let isMounted = true;

    const fetchSubjects = async () => {
      const result = await getSubjects();
      console.log(result)
      if (isMounted) {
        setSubjectList(result.subjects);
        setIslandRank(result.islandRank)
        setStream(result.stream)
      }
    };

    fetchSubjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SideBarLayout>
      <div className="min-h-screen bg-[#f5f6f8] font-sans">
        <div className="max-w-[1100px] mx-auto px-2 py-2 flex flex-col gap-6">

          {/* Page Header */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              {/* Breadcrumb */}
              <div className="flex items-center gap-1.5 text-[12px] text-slate-400 font-medium mb-2">
                <span>Dashboard</span>
                <ChevronRight size={12} />
                <span className="text-[#0B56D2] font-semibold">My Subjects</span>
              </div>
              {/* Title */}
              <h1 className="text-[1.7rem] font-extrabold text-slate-800 leading-tight">
                {stream} Stream
              </h1>
              <p className="text-slate-400 text-[13px] mt-1">
                Manage your subjects and track your exam readiness.
              </p>
            </div>

            {/* Overall Progress Badge */}
            <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B56D2] to-[#3b82f6] flex items-center justify-center text-white font-extrabold text-sm">
                63
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Overall Progress</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Trophy size={12} className="text-amber-500" />
                  <span className="text-[13px] font-bold text-slate-700">Island Rank #{islandRank}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subject Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {subjectList.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} stream={stream}/>
            ))}
          </div>

          {/* Motivational Banner */}
          <MotivationalBanner />

        </div>
      </div>
    </SideBarLayout>
  );
}
