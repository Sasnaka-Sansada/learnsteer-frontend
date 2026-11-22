import React, { useEffect, useState } from "react";
import SideBarLayout from "../components/SideBarLayout";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import {
  Trophy,
  ArrowRight,
  ChevronRight,
  BookOpen,
  FlaskConical,
  Zap,
  Calculator,
  Monitor,
  Globe,
} from "lucide-react";
import PageLoading from "../components/PageLoading";

// API sends icon names as strings. Add new ones here as the backend adds them.
const ICONS = { FlaskConical, Zap, BookOpen, Calculator, Monitor, Globe };

const normalize = (s) => {
  const completion = s.completion_pct ?? s.completion ?? 0;
  return {
    ...s,
    icon:
      typeof s.icon === "string"
        ? (ICONS[s.icon] ?? BookOpen)
        : (s.icon ?? BookOpen),
    lessons: s.total_lessons ?? s.lessons ?? 0,
    papers: s.total_papers ?? s.papers ?? 0,
    completion,
    readyPct: s.ready_pct ?? s.readyPct,
    action: s.action ?? (completion > 0 ? "Continue" : "Start learning"),
  };
};
// Readiness isn't a brand-identity color — it's status. Not in DESIGN.md yet (see flag below).
const readinessTone = (pct) => {
  if (pct >= 70) return { bg: "#0C7A4326", fg: "#0C7A43" };
  if (pct >= 40) return { bg: "#FF8A6526", fg: "#B05E12" };
  return { bg: "#EEF1F5", fg: "#5A6B80" };
};

const SubjectCard = ({ subject, stream }) => {
  const Icon = subject.icon;
  const tone = readinessTone(subject.readyPct);
  const subjectData = {
    id: subject.id,
    name: subject.name,
    stream,
    color: subject.color,
    desc: subject.desc,
  };

  return (
    <div
      style={{ "--accent": subject.color }}
      className="bg-white rounded-[26px] border border-[#C3C6D7] hover:border-[var(--accent)] shadow-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col p-6 gap-8 "
    >
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-[13px] flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: subject.color + "26" }}
        >
          <Icon size={19} style={{ color: subject.color }} />
        </div>
        {typeof subject.readyPct === "number" && (
          <span
            className="text-[11px] font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: tone.bg, color: tone.fg }}
          >
            {String(subject.readyPct).padStart(2, "0")}% ready
          </span>
        )}
      </div>

      <div>
        <h3 className="font-heading text-[17px] font-extrabold tracking-[-0.02em] text-brand-ink">
          {subject.name}
        </h3>
        <div className="flex items-center gap-3 mt-1 text-xs text-brand-slate font-medium">
          <span>{subject.lessons} lessons</span>
          {subject.papers > 0 && (
            <>
              <span className="w-1 h-1 bg-brand-slate rounded-full inline-block" />
              <span>{subject.papers} papers</span>
            </>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-bold text-brand-slate uppercase tracking-[1.2px]">
            Completion
          </span>
          <span className="text-xs font-bold text-brand-ink">
            {subject.completion}%
          </span>
        </div>
        <div className="w-full bg-[#EEF1F5] rounded-full h-1.5">
          <div
            className="h-1.5 rounded-full transition-all duration-700"
            style={{
              width: `${subject.completion}%`,
              backgroundColor: subject.color,
            }}
          />
        </div>
      </div>

      <Link
        to={`/subjecthub/${subject.id}`}
        state={{ subject: subjectData }}
        className="mt-auto"
      >
        <button className="flex items-center gap-1.5 text-[13px] font-bold text-sky-2 hover:gap-2.5 transition-all duration-200 group rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1">
          {subject.action}
          <ArrowRight
            size={14}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </button>
      </Link>
    </div>
  );
};
// Same dark-hero recipe as HeaderCard — reused deliberately, not a second style.
const MotivationalBanner = ({ streakDays = 12, lessonsThisWeek = 5 }) => (
  <div className=" relative mt-auto w-full bg-brand-ink rounded-[26px] p-7 overflow-hidden flex items-center justify-between gap-6">
    <div className="absolute -top-8 -left-8 w-36 h-36 bg-white/[0.04] rounded-full" />
    <div className="absolute -bottom-10 left-24 w-44 h-44 bg-white/[0.04] rounded-full" />

    <div className="relative z-10 flex flex-col gap-3 max-w-[55%]">
      <h2
        className="font-heading font-extrabold text-white leading-snug"
        style={{ fontSize: 22, letterSpacing: "-0.02em" }}
      >
        "The expert in anything was once a beginner."
      </h2>
      <p className="text-white/75 text-[13px] leading-relaxed">
        You've completed {lessonsThisWeek} lessons this week — a {streakDays}
        -day streak.
      </p>
      <Link to="/mock-exams" className="mt-1 self-start inline-flex items-center gap-2 bg-white text-brand-ink font-bold text-[13px] px-5 py-2.5 rounded-full shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 transition-all">
        View study planner
      </Link>
    </div>

    <div className="relative z-10 flex-shrink-0 w-22 h-22 rounded-[13px] bg-white/[0.08] flex items-center justify-center">
      <BookOpen size={34} className="text-white" />
    </div>
  </div>
);

export default function SubjectList() {
  const [subjectList, setSubjectList] = useState([]);
  const [islandRank, setIslandRank] = useState(null);
  const [stream, setStream] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let isMounted = true;
    const fetchSubjects = async () => {
      try {
        const result = await api.subjects();
        const payload = result?.data ?? result;
        console.log(result);
        if (!isMounted || !payload) return;
        setSubjectList((payload.subjects ?? []).map(normalize));
        setIslandRank(payload.island_rank ?? payload.islandRank ?? null);
        setStream(payload.stream ?? null);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSubjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const overall = subjectList.length
    ? Math.round(
        subjectList.reduce((sum, s) => sum + s.completion, 0) /
          subjectList.length,
      )
    : 0;
  return (
    <SideBarLayout>
      <div className="min-h-[85vh] flex flex-col h-full font-sans">
        <div className=" px-2 py-2 flex flex-1 flex-col gap-6  ">

          <div className="flex items-start justify-between flex-wrap gap-4=">
            <div>
              <div className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-slate mb-2">
                <span>Dashboard</span>
                <ChevronRight size={12} />
                <span className="text-sky-2 font-bold">My subjects</span>
              </div>
              <h1
                className="font-heading font-extrabold text-brand-ink leading-tight"
                style={{ fontSize: 26, letterSpacing: "-0.02em" }}
              >
                {stream ? `${stream} stream` : "My subjects"}
              </h1>
              <p className="text-brand-slate text-[13px] mt-1 font-medium">
                Manage your subjects and track your exam readiness.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-[13px] px-4 py-3 shadow-pill-sm">
              <div className="w-10 h-10 rounded-full bg-brand-ink flex items-center justify-center text-white font-extrabold text-sm">
                {overall}
              </div>
              <div>
                <p className="text-[10px] font-bold text-brand-slate uppercase tracking-[1.2px]">
                  Overall Progress
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[13px] font-bold text-brand-ink">
                    {islandRank != null && (
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Trophy size={12} className="text-[#D99A2B]" />
                        <span className="text-[13px] font-bold text-brand-ink">
                          Island rank #{islandRank}
                        </span>
                      </div>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
                                  {isLoading ? (
              <PageLoading message={"Subject Data is Loading Please Wait"} className="h-50" />
            ) : (
              <><div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {subjectList.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    stream={stream}
                  />
                ))}
                </div>
              </>
            )}
          

          <MotivationalBanner />
        </div>
      </div>
    </SideBarLayout>
  );
}
