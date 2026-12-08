import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, selectCurrentUser } from "../store/authSlice";
import useDashboardData from "../hooks/useDashboardData";
import { api } from "../services/api";
import {
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  CalendarDays,
  Sparkles,
  Flame,
  Trophy,
  GraduationCap,
  BookOpen,
  FlaskConical,
  Zap,
  TrendingUp,
  RotateCcw,
  Award,
  Shapes,
} from "lucide-react";
import SideBarLayout from "../components/SideBarLayout";
import LottiePlayer from "../components/LottiePlayer";

// ─── Header Card Animated Lotties (Lazy Loaded) ─────────────────────────────
const HEADER_ANIMATIONS = [
  { id: "reading", loader: () => import("../assets/lottie/reading.json"), title: "Deep Focus Reading", badge: "Study Mode" },
  { id: "gaming", loader: () => import("../assets/lottie/gaming.json"), title: "Interactive Gaming & Quizzes", badge: "Play & Practice" },
  { id: "sunglaz", loader: () => import("../assets/lottie/sun_glaz.json"), title: "Exam Mastery & Vision", badge: "Smart Focus" },
];

// ─── Circular Progress ────────────────────────────────────────────────────────
const CircularProgress = ({ pct = 68, color = "#10b981", trackColor = "#EEF1F5", size = 68 }) => {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 76 76" className="-rotate-90">
        <circle cx="38" cy="38" r={r} fill="none" stroke={trackColor} strokeWidth="6" />
        <circle
          cx="38"
          cy="38"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <span className="absolute text-[13.5px] font-extrabold text-brand-ink">{pct}%</span>
    </div>
  );
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name = "Student User", picture, size = "w-8 h-8", textSize = "text-xs", bg = "bg-sky-2/15 text-sky-2" }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [picture]);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "ST";

  if (picture && !imgError) {
    return (
      <img
        src={picture}
        alt={name}
        onError={() => setImgError(true)}
        className={`${size} rounded-full object-cover border border-[#C3C6D7] flex-shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${size} ${bg} rounded-full flex items-center justify-center font-bold ${textSize} flex-shrink-0 shadow-2xs`}
    >
      {initials}
    </div>
  );
};

// ─── Header Card (Matching SubjectHub Theme) ──────────────────────────────────
const DashboardHeaderCard = ({ user }) => {
  const displayName = user?.first_name
    ? `${user.first_name}`.trim()
    : user?.name || "Student";
  const stream = user?.stream && user.stream !== "N/A" ? user.stream : "Science Stream";
  const batchYear = user?.al_year || user?.exam_year || user?.al_batch || "2024";

  const [activeAnimIndex, setActiveAnimIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animData, setAnimData] = useState(null);

  useEffect(() => {
    let isMounted = true;
    HEADER_ANIMATIONS[activeAnimIndex].loader().then((mod) => {
      if (isMounted) setAnimData(mod.default);
    });
    return () => {
      isMounted = false;
    };
  }, [activeAnimIndex]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveAnimIndex((prev) => (prev + 1) % HEADER_ANIMATIONS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div className="header-card w-full p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[26px] bg-brand-ink relative overflow-hidden shadow-pill-lg text-white animate-modal-in transition-all duration-300">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-br from-sky-2/20 via-sky-1/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 sm:w-80 h-64 sm:h-80 bg-brand-navy/60 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
        <div className="flex-1 min-w-0 max-w-2xl">
          {/* Stream badge */}
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-white mb-3 sm:mb-3.5 shadow-xs"
              style={{ backgroundColor: "#1E78C8" }}
            >
              {stream} · {batchYear} Batch
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading font-extrabold mb-2.5 sm:mb-3 text-white tracking-tight leading-[1.12] text-2xl sm:text-3xl lg:text-[40px]">
            <span className="text-white">Welcome back {displayName}!</span>
          </h1>

          {/* Quote / Subtitle */}
          <p className="text-xs sm:text-[14px] md:text-[15px] font-medium leading-[1.6] text-white/80 max-w-[560px] mb-5 sm:mb-7">
            Empower Your A/L Exam Journey with Learn-Steer.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
            <Link to="/mcq-exam" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-ink rounded-full py-2.5 sm:py-3 px-5 sm:px-6 font-bold text-xs sm:text-sm shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer">
                <span>Start Quiz</span>
                <ArrowUpRight size={15} />
              </button>
            </Link>
            <Link to="/subjectlist" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/12 hover:bg-white/20 text-white rounded-full py-2.5 sm:py-3 px-4 sm:px-5 font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer">
                <Shapes size={14} />
                <span>Learning Resources</span>
              </button>
            </Link>
          </div>
        </div>

        {/* Responsive Lottie Carousel with Smooth Transition */}
        <div
          className="flex-shrink-0 flex flex-col items-center justify-center self-center lg:self-auto -my-2 sm:-my-4 lg:-my-6 group select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main animated container with gentle float & interactive click-to-cycle */}
          <div
            onClick={() => setActiveAnimIndex((prev) => (prev + 1) % HEADER_ANIMATIONS.length)}
            title="Click to switch animation"
            className="animate-float-gentle cursor-pointer relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
          >
            {HEADER_ANIMATIONS.map((anim, idx) => {
              const isActive = idx === activeAnimIndex;
              return (
                <div
                  key={anim.id}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${isActive
                      ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 scale-90 translate-y-3 pointer-events-none"
                    }`}
                >
                  {isActive && animData && (
                    <LottiePlayer
                      animationData={animData}
                      className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                      loop={true}
                      autoplay={true}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Smooth Indicator Dots */}
          <div className="flex items-center justify-center gap-2 mt-1 sm:mt-2 z-20">
            {HEADER_ANIMATIONS.map((anim, idx) => {
              const isActive = idx === activeAnimIndex;
              return (
                <button
                  key={anim.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveAnimIndex(idx);
                  }}
                  className={`transition-all duration-300 rounded-full h-1.5 cursor-pointer ${isActive
                      ? "w-6 bg-sky-1 shadow-[0_0_10px_rgba(59,169,224,0.7)]"
                      : "w-1.5 bg-white/30 hover:bg-white/70"
                    }`}
                  title={`${anim.badge} · ${anim.title}`}
                  aria-label={anim.badge}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Syllabus Card (ModuleCard Theme) ─────────────────────────────────────────
const SyllabusCard = ({ coverage, stream }) => {
  const pct = Number.isFinite(coverage?.percentage) ? coverage.percentage : 0;
  const completed = coverage?.completed_lessons ?? 0;
  const total = coverage?.total_lessons ?? 0;
  const streamLabel = stream || "A/L";

  return (
    <div
      style={{ borderTopColor: "#10B981" }}
      className="module-card rounded-2xl sm:rounded-[26px] p-5 sm:p-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-1 transition-all duration-300 group"
    >
      <div>
        <div className="flex items-start justify-between mb-3.5 sm:mb-4">
          <div
            className="icon rounded-[13px] flex justify-center items-center h-11 w-11 sm:h-12 sm:w-12 group-hover:scale-110 transition-transform duration-300"
            style={{ backgroundColor: "#10B98126" }}
          >
            <CheckCircle2 size={22} style={{ color: "#10B981" }} />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            {streamLabel}
          </span>
        </div>

        <h3 className="text-[18px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
          Syllabus Coverage
        </h3>
        <p className="text-xs sm:text-[13.5px] font-medium text-brand-slate leading-relaxed mb-3.5 sm:mb-4">
          {total > 0
            ? `You have completed ${completed} of ${total} lessons across your ${streamLabel} syllabus.`
            : `Track your lesson mastery across your ${streamLabel} syllabus units.`}
        </p>

        <div className="flex items-center justify-between bg-[#F8FAFC] rounded-xl sm:rounded-2xl p-3 sm:p-3.5 border border-[#E2E8F0] mb-4 sm:mb-5">
          <div>
            <p className="text-xl sm:text-2xl font-extrabold text-brand-ink leading-none">{pct}%</p>
            <p className="text-[11.5px] sm:text-[12px] font-bold text-brand-slate mt-1">
              {total > 0 ? `${completed}/${total} Lessons Done` : "Syllabus Progress"}
            </p>
          </div>
          <CircularProgress pct={pct} color="#10B981" size={62} />
        </div>
      </div>

      <Link to="/subjectlist" className="block w-full mt-auto">
        <button className="w-full bg-brand-ink hover:bg-brand-navy text-white rounded-full py-2.5 sm:py-3 px-4 font-bold text-xs sm:text-sm shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <span>View Subjects</span>
          <ArrowRight size={14} />
        </button>
      </Link>
    </div>
  );
};

// ─── Mock Exam Card (ModuleCard Theme) ────────────────────────────────────────
const MockExamCard = ({ nextMock }) => {
  const examNumber = nextMock?.exam_number || "Next Mock Exam";
  const title = nextMock?.title || "Timed A/L Practice Paper";
  const priority = nextMock?.priority || "Recommended";
  const unitsProgress = nextMock?.units_progress || "Ready to attempt";
  const progressPct = Number.isFinite(nextMock?.progress_pct) ? Math.min(100, Math.max(0, nextMock.progress_pct)) : 0;
  const durationMin = nextMock?.duration_min || 0;
  const targetPath = nextMock?.id ? `/mcq-exam/${nextMock.id}` : "/mock-exams";

  return (
    <div
      style={{ borderTopColor: "#8B5CF6" }}
      className="module-card rounded-2xl sm:rounded-[26px] p-5 sm:p-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-1 transition-all duration-300 group"
    >
      <div>
        <div className="flex items-start justify-between mb-3.5 sm:mb-4">
          <div
            className="icon rounded-[13px] flex justify-center items-center h-11 w-11 sm:h-12 sm:w-12 group-hover:scale-110 transition-transform duration-300"
            style={{ backgroundColor: "#8B5CF626" }}
          >
            <GraduationCap size={22} style={{ color: "#8B5CF6" }} />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-[#B05E12] bg-[#FF8A6518] px-2.5 py-1 rounded-full border border-coral/20">
            <span className="w-1.5 h-1.5 rounded-full bg-coral animate-soft-pulse" />
            {priority}
          </span>
        </div>

        <h3 className="text-[18px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
          {examNumber}
        </h3>
        <p className="text-xs sm:text-[13.5px] font-medium text-brand-slate leading-relaxed mb-3.5 sm:mb-4">
          <span className="font-semibold text-brand-ink">{title}</span>
          {durationMin > 0 ? ` · ${durationMin} min timed session.` : ". Test your speed and accuracy."}
        </p>

        <div className="bg-[#F8FAFC] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-[#E2E8F0] mb-4 sm:mb-5">
          <div className="flex justify-between items-center text-xs font-bold text-brand-ink mb-2">
            <span>Readiness</span>
            <span className="text-[#8B5CF6]">{unitsProgress}</span>
          </div>
          <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
            <div className="bg-[#8B5CF6] h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <Link to={targetPath} className="block w-full mt-auto">
        <button className="w-full bg-brand-ink hover:bg-brand-navy text-white rounded-full py-2.5 sm:py-3 px-4 font-bold text-xs sm:text-sm shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <span>Take Mock Paper</span>
          <ArrowRight size={14} />
        </button>
      </Link>
    </div>
  );
};

// ─── Study Target Card (ModuleCard Theme) ──────────────────────────────────────
const StudyTargetCard = ({ stats }) => {
  const streak = stats?.day_streak ?? 0;
  const xp = stats?.xp ?? 0;
  const rank = stats?.island_rank ?? "—";
  const weeklyGoalDays = 7;
  const streakPct = Math.min(100, Math.round((streak / weeklyGoalDays) * 100));

  return (
    <div
      style={{ borderTopColor: "#FF6F47" }}
      className="module-card rounded-2xl sm:rounded-[26px] p-5 sm:p-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-1 transition-all duration-300 group"
    >
      <div>
        <div className="flex items-start justify-between mb-3.5 sm:mb-4">
          <div
            className="icon rounded-[13px] flex justify-center items-center h-11 w-11 sm:h-12 sm:w-12 group-hover:scale-110 transition-transform duration-300"
            style={{ backgroundColor: "#FF6F4726" }}
          >
            <Flame size={22} style={{ color: "#FF6F47" }} />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-coral bg-[#FF8A6518] px-2.5 py-1 rounded-full border border-coral/20">
            {streak}-Day Streak
          </span>
        </div>

        <h3 className="text-[18px] sm:text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
          Weekly Study Goal
        </h3>
        <p className="text-xs sm:text-[13.5px] font-medium text-brand-slate leading-relaxed mb-3.5 sm:mb-4">
          You&apos;ve earned <span className="font-semibold text-brand-ink">{xp.toLocaleString()} XP</span> and currently hold Island Rank <span className="font-semibold text-brand-ink">#{rank}</span>.
        </p>

        <div className="bg-[#F8FAFC] rounded-xl sm:rounded-2xl p-3.5 sm:p-4 border border-[#E2E8F0] mb-4 sm:mb-5">
          <div className="flex justify-between items-center text-xs font-bold text-brand-ink mb-2">
            <span>7-Day Streak Target</span>
            <span className="text-coral">{streakPct}% Complete</span>
          </div>
          <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
            <div className="bg-coral h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${streakPct}%` }} />
          </div>
        </div>
      </div>

      <Link to="/mcq-exam" className="block w-full mt-auto">
        <button className="w-full bg-brand-ink hover:bg-brand-navy text-white rounded-full py-2.5 sm:py-3 px-4 font-bold text-xs sm:text-sm shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <span>Start Daily Quiz</span>
          <ArrowRight size={14} />
        </button>
      </Link>
    </div>
  );
};

// ─── Subject Progress Card ────────────────────────────────────────────────────
const SubjectProgressCard = () => {
  const subjects = [
    {
      name: "Biology",
      pct: 82,
      lessons: "11 Units · 45 Lessons",
      color: "#1E78C8",
      icon: BookOpen,
      path: "/subjecthub/biology/lessonlist",
      nextTopic: "Cell Division: Mitosis",
    },
    {
      name: "Chemistry",
      pct: 64,
      lessons: "14 Units · 52 Lessons",
      color: "#8B5CF6",
      icon: FlaskConical,
      path: "/subjectlist",
      nextTopic: "Reaction Kinetics & Equilibrium",
    },
    {
      name: "Physics",
      pct: 58,
      lessons: "10 Units · 38 Lessons",
      color: "#FF6F47",
      icon: Zap,
      path: "/subjectlist",
      nextTopic: "Rotational Motion & Inertia",
    },
  ];

  return (
    <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-5 sm:p-7 shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300">
      <div className="flex items-center justify-between mb-5 sm:mb-6 flex-wrap gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0">
            <TrendingUp size={18} />
          </div>
          <div>
            <h3 className="text-[17px] sm:text-[20px] font-extrabold text-brand-ink tracking-tight">
              Subject Progress & Hubs
            </h3>
            <p className="text-[11.5px] sm:text-xs font-semibold text-brand-slate">
              Active learning pathways across core subjects
            </p>
          </div>
        </div>
        <Link
          to="/subjectlist"
          className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-sky-2 hover:text-sky-deep transition-colors"
        >
          View All Subjects
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {subjects.map(({ name, pct, lessons, color, icon: Icon, path, nextTopic }) => (
          <div
            key={name}
            className="group p-3.5 sm:p-5 rounded-xl sm:rounded-[20px] border border-[#E2E8F0] hover:border-sky-2/50 bg-[#F8FAFC] hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-[14.5px] sm:text-[15px] font-extrabold text-brand-ink tracking-tight">
                    {name}
                  </h4>
                  <span className="text-[10.5px] sm:text-[11px] font-bold text-brand-slate">
                    • {lessons}
                  </span>
                </div>
                <p className="text-[12px] sm:text-[12.5px] font-medium text-brand-slate mt-0.5 truncate">
                  Next: <span className="font-semibold text-brand-ink">{nextTopic}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto sm:min-w-[220px]">
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1 text-xs font-bold">
                  <span className="text-brand-slate uppercase tracking-wider text-[10px]">
                    Mastery
                  </span>
                  <span style={{ color }}>{pct}%</span>
                </div>
                <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
              </div>

              <Link to={path} className="flex-shrink-0">
                <button
                  className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-xs text-white flex items-center gap-1.5 shadow-xs hover:opacity-90 active:scale-95 transition-all duration-150 cursor-pointer"
                  style={{ backgroundColor: color }}
                >
                  <span>Hub</span>
                  <ArrowRight size={12} />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Weekly Leaderboard ───────────────────────────────────────────────────────
const WeeklyLeaderboard = ({ entries = [], loading = false }) => {
  const mappedEntries = entries.map((item) => {
    const isGold = item.rank === 1;
    const isUser = Boolean(item.is_current);
    return {
      rank: item.rank,
      userId: item.user_id,
      name: item.name || item.nickname || "Student",
      picture: item.picture || "",
      xp: Number(item.xp) || 0,
      isGold,
      isUser,
      bg: isUser
        ? "bg-[#EBF5FF]"
        : isGold
        ? "bg-amber-50/70"
        : "bg-white",
      border: isUser
        ? "border-sky-2/30"
        : isGold
        ? "border-amber-200/80"
        : "border-[#E2E8F0]",
      rankColor: isUser
        ? "text-sky-2"
        : isGold
        ? "text-amber-600"
        : "text-brand-slate",
    };
  });

  return (
    <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-5 sm:p-6 shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300 content-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <Trophy size={16} />
          </div>
          <h3 className="text-[15px] sm:text-[16px] font-extrabold text-brand-ink tracking-tight">
            Weekly Leaderboard
          </h3>
        </div>
        <span className="text-[11px] font-bold text-coral flex items-center gap-1 bg-coral/10 px-2 py-0.5 rounded-full">
          <Flame size={12} />
          XP Race
        </span>
      </div>

      <div className="space-y-2">
        {loading && mappedEntries.length === 0 ? (
          [1, 2, 3, 4].map((skeleton) => (
            <div
              key={skeleton}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl sm:rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] animate-pulse"
            >
              <div className="w-5 h-3.5 rounded bg-slate-200" />
              <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="h-2.5 w-16 rounded bg-slate-200" />
              </div>
            </div>
          ))
        ) : mappedEntries.length === 0 ? (
          <div className="text-center py-6 px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <p className="text-xs font-bold text-brand-ink">No leaderboard activity yet</p>
            <p className="text-[11px] text-brand-slate mt-1">
              Complete a quiz this week to claim the #1 spot!
            </p>
          </div>
        ) : (
          mappedEntries.map(({ rank, userId, name, picture, xp, isGold, isUser, bg, border, rankColor }) => (
            <div
              key={`${rank}-${userId ?? name}`}
              className={`flex items-center gap-2.5 sm:gap-3 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl sm:rounded-[16px] border ${bg} ${border} hover:scale-[1.01] transition-transform duration-200`}
            >
              <span className={`text-[12px] font-extrabold w-5 text-center flex-shrink-0 ${rankColor}`}>
                #{rank}
              </span>
              <Avatar
                name={name}
                picture={picture}
                size="w-7 h-7 sm:w-8 sm:h-8"
                textSize="text-[10px] sm:text-[11px]"
                bg={isUser ? "bg-sky-2 text-white" : isGold ? "bg-amber-200 text-amber-900" : "bg-[#EEF2F6] text-brand-slate"}
              />
              <div className="flex-1 min-w-0">
                <p className={`text-[12.5px] sm:text-[13px] font-bold truncate ${isUser ? "text-sky-2" : "text-brand-ink"}`}>
                  {name}
                </p>
                <p className="text-[10.5px] sm:text-[11px] font-semibold text-brand-slate mt-0.5">
                  {xp.toLocaleString()} XP
                </p>
              </div>
              {isGold && <Award size={16} className="text-amber-500 flex-shrink-0" />}
            </div>
          ))
        )}
      </div>

      <Link
        to="/progress"
        className="w-full mt-3.5 sm:mt-4 bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#EEF1F5] hover:border-slate-300 text-brand-ink rounded-full py-2.5 text-xs font-bold transition-all block text-center shadow-2xs active:scale-[0.98]"
      >
        View Full Leaderboard
      </Link>
    </div>
  );
};

// ─── Smart Revision Card ──────────────────────────────────────────────────────
const SmartRevision = () => (
  <div className="bg-brand-ink text-white rounded-2xl sm:rounded-[26px] p-5 sm:p-6 shadow-pill-sm relative overflow-hidden group hover:shadow-pill-lg transition-all duration-300">
    <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-emerald-500/20 to-transparent rounded-full blur-2xl pointer-events-none" />

    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
          <RotateCcw size={16} />
        </div>
        <h3 className="font-heading font-extrabold text-white text-[15px] sm:text-[16px] tracking-tight">
          Smart Revision
        </h3>
      </div>

      <p className="text-xs sm:text-[13px] font-medium text-white/80 leading-relaxed mb-4 sm:mb-5">
        Target <span className="text-emerald-400 font-bold">Cell Biology</span> today. Your last quiz indicated 42% accuracy in Mitochondria questions.
      </p>

      <Link to="/revision" className="block w-full">
        <button className="w-full bg-white text-brand-ink hover:bg-sky-50 rounded-full py-2.5 px-4 font-bold text-xs shadow-pill-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
          <span>Resume Revision</span>
          <ArrowRight size={13} />
        </button>
      </Link>
    </div>
  </div>
);

// ─── Upcoming Deadlines Card ──────────────────────────────────────────────────
const UpcomingDeadlines = () => {
  const items = [
    { month: "OCT", day: 18, title: "Physics Unit 04 Submission", time: "8:00 PM", place: "Online Portal" },
    { month: "OCT", day: 21, title: "Chemistry Mock Paper", time: "2:30 PM", place: "Main Hall / Online" },
  ];

  return (
    <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-5 sm:p-6 shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300 content-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0">
            <CalendarDays size={16} />
          </div>
          <h3 className="text-[15px] sm:text-[16px] font-extrabold text-brand-ink tracking-tight">
            Upcoming Deadlines
          </h3>
        </div>
        <Link
          to="/mock-exams"
          className="text-[11px] font-bold text-sky-2 hover:text-sky-deep transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        {items.map(({ month, day, title, time, place }) => (
          <Link
            key={day}
            to="/mock-exams"
            className="flex gap-2.5 sm:gap-3 items-center hover:bg-[#F8FAFC] p-2.5 rounded-xl sm:rounded-[16px] border border-[#E2E8F0] hover:border-sky-2/40 hover:translate-x-0.5 transition-all duration-200 group"
          >
            <div className="flex-shrink-0 text-center bg-[#EEF2F6] border border-[#E2E8F0] rounded-[13px] px-2.5 sm:px-3 py-1.5 min-w-[46px] sm:min-w-[50px] group-hover:border-sky-2 transition-colors">
              <p className="text-[9px] sm:text-[9.5px] text-brand-slate font-extrabold tracking-wider">
                {month}
              </p>
              <p className="text-[15px] sm:text-[17px] font-heading font-extrabold text-brand-ink leading-tight">
                {day}
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] sm:text-[13px] font-bold text-brand-ink leading-snug truncate group-hover:text-sky-2 transition-colors">
                {title}
              </p>
              <p className="text-[10.5px] sm:text-[11.5px] font-medium text-brand-slate mt-0.5 flex items-center gap-1.5 truncate">
                <Clock size={11} className="flex-shrink-0" />
                <span className="truncate">{time} · {place}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => {
  const links = [
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
  ];

  return (
    <footer className="border-t border-[#C3C6D7] pt-5 sm:pt-6 pb-4 mt-4 sm:mt-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
        <div>
          <p className="text-sky-2 font-extrabold text-sm tracking-tight">
            Learn Steer 2.0
          </p>
          <p className="text-[11px] sm:text-[11.5px] text-brand-slate mt-0.5">
            © 2026 Learn Steer. Empowering Sri Lankan A/L Students.
          </p>
        </div>
        <nav className="flex items-center flex-wrap justify-center sm:justify-end gap-3.5 sm:gap-5">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-[11.5px] sm:text-[12px] font-semibold text-brand-slate hover:text-sky-2 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

// ─── Root Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const { data: dashboardResponse, loading: dashboardLoading } = useDashboardData();
  const weeklyLeaderboard = dashboardResponse?.data?.weekly_leaderboard || [];

  useEffect(() => {
    const token = localStorage.getItem("sasnaka_token");
    if (!token) {
      navigate("/login");
      return;
    }

    dispatch(fetchCurrentUser());
  }, [navigate, dispatch]);

  return (
    <div className="w-full text-brand-navy selection:bg-sky-1/25 selection:text-sky-deep">
      <SideBarLayout>
        <div className="main-content-area w-full text-base flex flex-col gap-5 sm:gap-8 animate-modal-in">
          {/* Breadcrumb matching SubjectHub */}
          <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-brand-slate">
            <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
              Dashboard
            </Link>
            <ChevronRight size={12} />
            <span className="text-sky-2 font-bold">Student Overview</span>
          </div>

          {/* Header Card matching SubjectHub */}
          <DashboardHeaderCard user={user} />

          {/* Main Grid: Left Column + Right Sidebar */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-5 sm:gap-6 w-full">
            {/* Left Column */}
            <div className="flex flex-col gap-5 sm:gap-6 min-w-0">
              {/* Stat / Module Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                <SyllabusCard
                  coverage={dashboardResponse?.data?.syllabus_coverage}
                  stream={dashboardResponse?.data?.user?.stream || user?.stream}
                />
                <MockExamCard nextMock={dashboardResponse?.data?.next_mock_exam} />
                <StudyTargetCard stats={dashboardResponse?.data?.user} />
              </div>

              {/* Subject Progress Section */}
              {/* <SubjectProgressCard /> */}
            </div>

            {/* Right Sidebar */}
            <div className="flex flex-col gap-5 sm:gap-6 min-w-0">
              <WeeklyLeaderboard entries={weeklyLeaderboard} loading={dashboardLoading} />
              {/* <SmartRevision /> */}
              {/* <UpcomingDeadlines /> */}
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </SideBarLayout>
    </div>
  );
}
