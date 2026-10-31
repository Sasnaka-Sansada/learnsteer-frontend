import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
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
} from "lucide-react";
import SideBarLayout from "../components/SideBarLayout";

// ─── Circular Progress ────────────────────────────────────────────────────────
const CircularProgress = ({ pct = 68, color = "#10b981", trackColor = "#EEF1F5", size = 80 }) => {
  const r = 32;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 88 88" className="-rotate-90">
        <circle cx="44" cy="44" r={r} fill="none" stroke={trackColor} strokeWidth="7" />
        <circle
          cx="44"
          cy="44"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute text-[15px] font-extrabold text-brand-ink">{pct}%</span>
    </div>
  );
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name = "Student User", picture, size = "w-9 h-9", textSize = "text-xs", bg = "bg-sky-2/15 text-sky-2" }) => {
  if (picture) {
    return (
      <img
        src={picture}
        alt={name}
        className={`${size} rounded-full object-cover border border-[#C3C6D7] flex-shrink-0`}
      />
    );
  }
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className={`${size} ${bg} rounded-full flex items-center justify-center font-bold ${textSize} flex-shrink-0 shadow-2xs`}
    >
      {initials || "ST"}
    </div>
  );
};

// ─── Header Card (Matching SubjectHub Theme) ──────────────────────────────────
const DashboardHeaderCard = ({ user }) => {
  const displayName = user?.first_name
    ? `${user.first_name} ${user.last_name || ""}`.trim()
    : user?.name || "Student";
  const stream = user?.stream && user.stream !== "N/A" ? user.stream : "Science Stream";
  const batchYear = user?.al_year || user?.exam_year || user?.al_batch || "2024";

  return (
    <div className="header-card w-full p-8 pt-9 sm:p-10 rounded-[26px] bg-brand-ink relative overflow-hidden shadow-pill-lg text-white">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-sky-2/20 via-sky-1/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-navy/60 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10">
        {/* Progress pill matching SubjectHub */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full pl-2 pr-4 py-1.5 mb-4 border border-white/10">
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
            <Check size={11} className="text-white" strokeWidth={3} />
          </div>
          <span className="text-xs font-semibold text-white">
            68% Syllabus Covered · On Schedule for Exam
          </span>
        </div>

        {/* Stream badge */}
        <div>
          <span
            className="inline-block rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-white mb-3.5 shadow-xs"
            style={{ backgroundColor: "#1E78C8" }}
          >
            {stream} · {batchYear} Batch
          </span>
        </div>

        {/* Heading */}
        <h1
          className="font-heading font-extrabold mb-3 text-white tracking-tight"
          style={{
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            fontSize: "clamp(28px, 4.5vw, 42px)",
          }}
        >
          <span className="text-white">Welcome back, {displayName}!</span>
          <br />
          <span className="text-sky-1">Empower Your A/L Exam Journey</span>
        </h1>

        {/* Quote / Subtitle */}
        <p className="text-[15px] font-medium leading-[1.6] text-white/80 max-w-[560px] mb-7">
          “The expert in anything was once a beginner.” Continue your structured preparation with today’s recommended goals and practice papers.
        </p>

        {/* Actions */}
        <div className="flex items-center gap-3.5 flex-wrap">
          <Link to="/subjectlist">
            <button className="inline-flex items-center gap-2 bg-white text-brand-ink rounded-full py-3 px-6 font-bold text-sm shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all">
              Continue learning
              <ArrowUpRight size={16} />
            </button>
          </Link>
          <Link to="/revision">
            <button className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 text-white rounded-full py-3 px-5 font-bold text-sm border border-white/20 backdrop-blur-sm active:scale-[0.98] transition-all">
              <RotateCcw size={15} />
              Smart Revision
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

// ─── Syllabus Card (ModuleCard Theme) ─────────────────────────────────────────
const SyllabusCard = () => (
  <div
    style={{ borderTopColor: "#10B981" }}
    className="module-card rounded-[26px] p-6 pt-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 transition-all duration-200"
  >
    <div>
      <div className="flex items-start justify-between mb-4">
        <div
          className="icon rounded-[13px] flex justify-center items-center h-12 w-12"
          style={{ backgroundColor: "#10B98126" }}
        >
          <CheckCircle2 size={22} style={{ color: "#10B981" }} />
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
          Overall
        </span>
      </div>

      <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
        Syllabus Coverage
      </h3>
      <p className="text-[13.5px] font-medium text-brand-slate leading-relaxed mb-4">
        Biology, Chemistry, and Physics topic mastery across all core A/L units.
      </p>

      <div className="flex items-center justify-between bg-[#F8FAFC] rounded-2xl p-3.5 border border-[#E2E8F0] mb-5">
        <div>
          <p className="text-2xl font-extrabold text-brand-ink leading-none">68%</p>
          <p className="text-[12px] font-bold text-brand-slate mt-1">Modules Finished</p>
        </div>
        <CircularProgress pct={68} color="#10B981" size={68} />
      </div>
    </div>

    <Link to="/subjectlist" className="block w-full mt-auto">
      <button className="w-full bg-brand-ink text-white rounded-full py-3 px-4 font-bold text-sm shadow-pill-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
        <span>View Details</span>
        <ArrowRight size={14} />
      </button>
    </Link>
  </div>
);

// ─── Mock Exam Card (ModuleCard Theme) ────────────────────────────────────────
const MockExamCard = () => (
  <div
    style={{ borderTopColor: "#8B5CF6" }}
    className="module-card rounded-[26px] p-6 pt-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 transition-all duration-200"
  >
    <div>
      <div className="flex items-start justify-between mb-4">
        <div
          className="icon rounded-[13px] flex justify-center items-center h-12 w-12"
          style={{ backgroundColor: "#8B5CF626" }}
        >
          <GraduationCap size={22} style={{ color: "#8B5CF6" }} />
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-[#B05E12] bg-[#FF8A6518] px-2.5 py-1 rounded-full border border-coral/20">
          <span className="w-1.5 h-1.5 rounded-full bg-coral animate-soft-pulse" />
          High Priority
        </span>
      </div>

      <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
        Mock Exam #04
      </h3>
      <p className="text-[13.5px] font-medium text-brand-slate leading-relaxed mb-4">
        Next exam: <span className="font-semibold text-brand-ink">Organic Chemistry</span>. Test your speed and structured question depth.
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] mb-5">
        <div className="flex justify-between items-center text-xs font-bold text-brand-ink mb-2">
          <span>Readiness Target</span>
          <span className="text-[#8B5CF6]">3 of 4 Units Ready</span>
        </div>
        <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
          <div className="bg-[#8B5CF6] h-full rounded-full transition-all duration-500" style={{ width: "75%" }} />
        </div>
      </div>
    </div>

    <Link to="/mock-exams" className="block w-full mt-auto">
      <button className="w-full bg-brand-ink text-white rounded-full py-3 px-4 font-bold text-sm shadow-pill-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
        <span>Take Mock Paper</span>
        <ArrowRight size={14} />
      </button>
    </Link>
  </div>
);

// ─── Study Target Card (ModuleCard Theme) ──────────────────────────────────────
const StudyTargetCard = () => (
  <div
    style={{ borderTopColor: "#FF6F47" }}
    className="module-card rounded-[26px] p-6 pt-6 border-t-4 flex flex-col justify-between h-full bg-white border border-[#C3C6D7] shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 transition-all duration-200"
  >
    <div>
      <div className="flex items-start justify-between mb-4">
        <div
          className="icon rounded-[13px] flex justify-center items-center h-12 w-12"
          style={{ backgroundColor: "#FF6F4726" }}
        >
          <Flame size={22} style={{ color: "#FF6F47" }} />
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-coral bg-[#FF8A6518] px-2.5 py-1 rounded-full border border-coral/20">
          5-Day Streak 🔥
        </span>
      </div>

      <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-brand-ink mb-1.5 leading-tight">
        Weekly Study Goal
      </h3>
      <p className="text-[13.5px] font-medium text-brand-slate leading-relaxed mb-4">
        You have achieved <span className="font-semibold text-brand-ink">14 of 18 hours</span> planned for this week's revision cycles.
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#E2E8F0] mb-5">
        <div className="flex justify-between items-center text-xs font-bold text-brand-ink mb-2">
          <span>Weekly Target</span>
          <span className="text-coral">78% Complete</span>
        </div>
        <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
          <div className="bg-coral h-full rounded-full transition-all duration-500" style={{ width: "78%" }} />
        </div>
      </div>
    </div>

    <Link to="/mcq-exam" className="block w-full mt-auto">
      <button className="w-full bg-brand-ink text-white rounded-full py-3 px-4 font-bold text-sm shadow-pill-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
        <span>Start Daily Quiz</span>
        <ArrowRight size={14} />
      </button>
    </Link>
  </div>
);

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
    <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-6 sm:p-7 shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center">
            <TrendingUp size={18} />
          </div>
          <div>
            <h3 className="text-[18px] sm:text-[20px] font-extrabold text-brand-ink tracking-tight">
              Subject Progress & Hubs
            </h3>
            <p className="text-xs font-semibold text-brand-slate">
              Active learning pathways across core subjects
            </p>
          </div>
        </div>
        <Link
          to="/subjectlist"
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-sky-2 hover:text-sky-deep transition-colors"
        >
          View All Subjects
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="space-y-4">
        {subjects.map(({ name, pct, lessons, color, icon: Icon, path, nextTopic }) => (
          <div
            key={name}
            className="group p-4 sm:p-5 rounded-[20px] border border-[#E2E8F0] hover:border-sky-2/50 bg-[#F8FAFC] hover:bg-white transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-[15px] font-extrabold text-brand-ink tracking-tight">
                    {name}
                  </h4>
                  <span className="text-[11px] font-bold text-brand-slate">
                    • {lessons}
                  </span>
                </div>
                <p className="text-[12.5px] font-medium text-brand-slate mt-0.5 truncate">
                  Next: <span className="font-semibold text-brand-ink">{nextTopic}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 min-w-[200px]">
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1 text-xs font-bold">
                  <span className="text-brand-slate uppercase tracking-wider text-[10px]">
                    Mastery
                  </span>
                  <span style={{ color }}>{pct}%</span>
                </div>
                <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
              </div>

              <Link to={path}>
                <button
                  className="px-4 py-2 rounded-full font-bold text-xs text-white flex items-center gap-1.5 shadow-xs hover:opacity-90 transition-opacity"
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
const WeeklyLeaderboard = () => {
  const entries = [
    { rank: 1, name: "Amara S.", xp: 2450, isGold: true, bg: "bg-amber-50/70", border: "border-amber-200/80", rankColor: "text-amber-600" },
    { rank: 2, name: "Dilini M.", xp: 2380, bg: "bg-white", border: "border-[#E2E8F0]", rankColor: "text-brand-slate" },
    { rank: 3, name: "Sandun T.", xp: 2310, bg: "bg-white", border: "border-[#E2E8F0]", rankColor: "text-brand-slate" },
    { rank: 24, name: "You (Student)", xp: 1840, isUser: true, bg: "bg-[#EBF5FF]", border: "border-sky-2/30", rankColor: "text-sky-2" },
  ];

  return (
    <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-6 shadow-pill-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Trophy size={16} />
          </div>
          <h3 className="text-[16px] font-extrabold text-brand-ink tracking-tight">
            Weekly Leaderboard
          </h3>
        </div>
        <span className="text-[11px] font-bold text-coral flex items-center gap-1">
          <Flame size={13} />
          XP Race
        </span>
      </div>

      <div className="space-y-2">
        {entries.map(({ rank, name, xp, isGold, isUser, bg, border, rankColor }) => (
          <div
            key={rank}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[16px] border ${bg} ${border} transition-all`}
          >
            <span className={`text-[12px] font-extrabold w-6 text-center ${rankColor}`}>
              #{rank}
            </span>
            <Avatar
              name={name}
              size="w-8 h-8"
              textSize="text-[11px]"
              bg={isUser ? "bg-sky-2 text-white" : isGold ? "bg-amber-200 text-amber-900" : "bg-[#EEF2F6] text-brand-slate"}
            />
            <div className="flex-1 min-w-0">
              <p className={`text-[13px] font-bold truncate ${isUser ? "text-sky-2" : "text-brand-ink"}`}>
                {name}
              </p>
              <p className="text-[11px] font-semibold text-brand-slate mt-0.5">
                {xp.toLocaleString()} XP
              </p>
            </div>
            {isGold && <Award size={18} className="text-amber-500 flex-shrink-0" />}
          </div>
        ))}
      </div>

      <Link
        to="/progress"
        className="w-full mt-4 bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#EEF1F5] text-brand-ink rounded-full py-2.5 text-[12px] font-bold transition-all block text-center shadow-2xs"
      >
        View Full Leaderboard
      </Link>
    </div>
  );
};

// ─── Smart Revision Card ──────────────────────────────────────────────────────
const SmartRevision = () => (
  <div className="bg-brand-ink text-white rounded-[26px] p-6 shadow-pill-sm relative overflow-hidden">
    <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-emerald-500/20 to-transparent rounded-full blur-2xl pointer-events-none" />

    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center">
          <RotateCcw size={16} />
        </div>
        <h3 className="font-heading font-extrabold text-white text-[16px] tracking-tight">
          Smart Revision
        </h3>
      </div>

      <p className="text-[13px] font-medium text-white/80 leading-relaxed mb-5">
        Target <span className="text-emerald-400 font-bold">Cell Biology</span> today. Your last quiz indicated 42% accuracy in Mitochondria questions.
      </p>

      <Link to="/revision" className="block w-full">
        <button className="w-full bg-white text-brand-ink rounded-full py-2.5 px-4 font-bold text-xs shadow-pill-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2">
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
    <div className="bg-white border border-[#C3C6D7] rounded-[26px] p-6 shadow-pill-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center">
            <CalendarDays size={16} />
          </div>
          <h3 className="text-[16px] font-extrabold text-brand-ink tracking-tight">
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

      <div className="space-y-3">
        {items.map(({ month, day, title, time, place }) => (
          <Link
            key={day}
            to="/mock-exams"
            className="flex gap-3 items-center hover:bg-[#F8FAFC] p-2.5 rounded-[16px] border border-[#E2E8F0] transition-colors block group"
          >
            <div className="flex-shrink-0 text-center bg-[#EEF2F6] border border-[#E2E8F0] rounded-[13px] px-3 py-1.5 min-w-[50px] group-hover:border-sky-2 transition-colors">
              <p className="text-[9.5px] text-brand-slate font-extrabold tracking-wider">
                {month}
              </p>
              <p className="text-[17px] font-heading font-extrabold text-brand-ink leading-tight">
                {day}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-brand-ink leading-snug truncate group-hover:text-sky-2 transition-colors">
                {title}
              </p>
              <p className="text-[11.5px] font-medium text-brand-slate mt-0.5 flex items-center gap-1.5">
                <Clock size={11} />
                <span>{time} · {place}</span>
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
    <footer className="border-t border-[#C3C6D7] pt-6 pb-4 mt-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sky-2 font-extrabold text-sm tracking-tight">
            Learn Steer 2.0
          </p>
          <p className="text-[11.5px] text-brand-slate mt-0.5">
            © 2026 Learn Steer. Empowering Sri Lankan A/L Students.
          </p>
        </div>
        <nav className="flex items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-[12px] font-semibold text-brand-slate hover:text-sky-2 transition-colors"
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
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem("sasnaka_user");
      return cached ? JSON.parse(cached) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    const token = localStorage.getItem("sasnaka_token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchUser = async () => {
      try {
        const profile = await api.getMe();
        if (profile) setUser(profile);
      } catch (err) {
        console.warn("Could not fetch profile details:", err);
      }
    };

    fetchUser();
  }, [navigate]);

  return (
    <div className="w-full text-brand-navy">
      <SideBarLayout>
        <div className="main-content-area w-full text-base flex flex-col gap-8">
          {/* Breadcrumb matching SubjectHub */}
          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-slate">
            <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
              Dashboard
            </Link>
            <ChevronRight size={12} />
            <span className="text-sky-2 font-bold">Student Overview</span>
          </div>

          {/* Header Card matching SubjectHub */}
          <DashboardHeaderCard user={user} />

          {/* Main Grid: Left Column + Right Sidebar */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 w-full">
            {/* Left Column */}
            <div className="flex flex-col gap-6">
              {/* Stat / Module Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <SyllabusCard />
                <MockExamCard />
                <StudyTargetCard />
              </div>

              {/* Subject Progress Section */}
              <SubjectProgressCard />
            </div>

            {/* Right Sidebar */}
            <div className="flex flex-col gap-6">
              <WeeklyLeaderboard />
              <SmartRevision />
              <UpcomingDeadlines />
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </SideBarLayout>
    </div>
  );
}