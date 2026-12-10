import { useState } from "react";
import {
  CheckCircle, XCircle, ArrowRight, Lock, Sparkles, Lightbulb, FileText,
  Users, TrendingUp, Trophy, Target, Check, X, GraduationCap, UserPlus, RotateCcw,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import CircularProgress from "../CircularProgress";
import { getCorrectIds, isAnswerCorrect, hasAnswerKey, examHasAnswerKeys } from "../../utils/examHelpers";
import { formatQuizMarkdown } from "../../utils/quizFormat";
import { btnBase, btn, insetBox, pillBadge } from "../../styles/examTokens";
import BrandCard from "../BrandCard";

// ─── Shared: dashboard-style section card with icon header ────────────────────
const SectionCard = ({ icon, title, subtitle, children }) => {
  const Icon = icon;
  return (
    <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] p-6 sm:p-7 shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300 text-left">
      <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
        <div className="w-9 h-9 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0">
          <Icon size={18} />
        </div>
        <div className="min-w-0">
          <h3 className="text-[17px] sm:text-[20px] font-extrabold text-brand-ink tracking-tight leading-tight">{title}</h3>
          {subtitle && <p className="text-[11.5px] sm:text-xs font-semibold text-brand-slate">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
};

// ─── 1. Hero text (sits on the dark header card) ──────────────────────────────
const ResultHero = ({ examTitle = "Practice MCQ Exam", examDescription }) => (
  <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full pl-2 pr-3.5 sm:pr-4 py-1.5 mb-3 sm:mb-4 border border-white/10 max-w-full">
      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
        <CheckCircle size={11} className="text-white" strokeWidth={3} />
      </div>
      <span className="text-[11px] sm:text-xs font-semibold text-white truncate">Submitted · Answers saved</span>
    </div>

    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-white mb-3 sm:mb-3.5 shadow-xs max-w-full"
      style={{ backgroundColor: "#1E78C8" }}
    >
      <GraduationCap size={12} className="flex-shrink-0" />
      <span className="truncate">{examTitle}</span>
    </span>

    <h1 className="font-heading font-extrabold mb-2.5 sm:mb-3 text-white tracking-tight leading-[1.12] text-2xl sm:text-3xl lg:text-[40px]">
      Test complete!
      <br />
      <span className="text-sky-1">Here&apos;s how you did</span>
    </h1>
    <p className="text-xs sm:text-[14px] md:text-[15px] font-medium leading-[1.6] text-white/80 max-w-[520px]">
      {examDescription
        ? `${examDescription} — Review your score below and see what you can unlock next.`
        : "Your answers are saved. Review your score below and see what you can unlock next."}
    </p>
  </div>
);

// ─── 2. Score ─────────────────────────────────────────────────────────────────
const scoreTier = (pct) => {
  if (pct >= 80) return { label: "Outstanding", color: "text-emerald-700 bg-emerald-50 border-emerald-100" };
  if (pct >= 60) return { label: "Solid work", color: "text-sky-2 bg-sky-2/10 border-sky-2/20" };
  if (pct >= 40) return { label: "Good start", color: "text-[#B05E12] bg-[#FFB25A]/20 border-[#B05E12]/20" };
  return { label: "Room to grow", color: "text-[#D9492F] bg-[#D9492F]/10 border-[#D9492F]/20" };
};

const ScoreSummary = ({
  correctCount,
  answeredCount,
  totalQuestions,
  earnedPoints = 0,
  totalPoints = 0,
  hasAnswerKeys = true,
  serverScore = null,
  serverCorrectCount = null,
}) => {
  const hasServerScore = serverScore !== null && serverScore !== undefined;
  const isGraded = hasAnswerKeys || hasServerScore;

  if (!isGraded) {
    const completionPct = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
    return (
      <div className={`${insetBox} p-3.5 sm:p-4 w-full flex items-center justify-between gap-3`}>
        <div className="text-left min-w-0">
          <span className={`${pillBadge} text-sky-2 bg-sky-2/10 border-sky-2/20 mb-2`}>Submitted</span>
          <p className="text-xl sm:text-2xl font-extrabold text-brand-ink leading-none">
            {answeredCount} / {totalQuestions} answered
          </p>
          <p className="text-[11.5px] sm:text-[12px] font-bold text-brand-slate mt-1">
            {totalPoints > 0 ? `${totalPoints} total marks` : "Answers recorded"}
          </p>
        </div>
        <CircularProgress pct={completionPct} color="#1E78C8" size={72} />
      </div>
    );
  }

  const pct =
    totalPoints > 0
      ? Math.round((earnedPoints / totalPoints) * 100)
      : totalQuestions > 0
      ? Math.round((correctCount / totalQuestions) * 100)
      : 0;
  const tier = scoreTier(pct);
  const showCorrectCount = hasAnswerKeys || serverCorrectCount !== null;

  return (
    <div className={`${insetBox} p-3.5 sm:p-4 w-full flex items-center justify-between gap-3`}>
      <div className="text-left min-w-0">
        <span className={`${pillBadge} ${tier.color} mb-2`}>{tier.label}</span>
        <p className="text-xl sm:text-2xl font-extrabold text-brand-ink leading-none">
          {showCorrectCount
            ? `${correctCount} correct`
            : `${earnedPoints}${totalPoints > 0 ? ` / ${totalPoints}` : ""} marks`}
        </p>
        <p className="text-[11.5px] sm:text-[12px] font-bold text-brand-slate mt-1">
          Answered {answeredCount} / {totalQuestions}
          {totalPoints > 0 && showCorrectCount && ` · ${earnedPoints}/${totalPoints} marks`}
        </p>
      </div>
      <CircularProgress pct={pct} color="#10B981" size={72} />
    </div>
  );
};

// ─── 3. Unlock banner (dark sidebar card) ─────────────────────────────────────
const UnlockBanner = ({ wrongCount, totalQuestions }) => (
  <div className="relative overflow-hidden rounded-2xl sm:rounded-[26px] bg-brand-ink text-white shadow-pill-lg hover:shadow-pill-lg transition-all duration-300 p-5 sm:p-6 text-left">
    <div className="absolute -top-16 -right-16 w-52 h-52 bg-gradient-to-br from-sky-2/25 via-sky-1/10 to-transparent rounded-full blur-3xl pointer-events-none" />
    <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-brand-navy/60 rounded-full blur-2xl pointer-events-none" />
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-xl bg-white/10 text-sky-1 flex items-center justify-center flex-shrink-0">
          <Lock size={16} />
        </div>
        <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-white/80">Free account</span>
      </div>
      <h3 className="font-heading font-extrabold text-[19px] sm:text-[22px] tracking-tight leading-tight mb-2">
        {wrongCount > 0
          ? `You missed ${wrongCount} question${wrongCount > 1 ? "s" : ""}. Find out why.`
          : "Perfect run. Keep the momentum going."}
      </h3>
      <p className="text-xs sm:text-[13px] font-medium text-white/80 leading-relaxed">
        Create a free account to unlock explanations for every answer, the full past paper library, and a community of A/L students.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/10 rounded-full px-3 py-1.5 text-[11.5px] font-bold">
          <Lock className="w-3.5 h-3.5 text-sky-1" />
          {totalQuestions} explanations waiting
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-sky-1">
          <Sparkles className="w-3.5 h-3.5" />
          Under a minute. No tuition fees.
        </span>
      </div>
    </div>
  </div>
);

// ─── 4. Locked explanation preview ────────────────────────────────────────────
const LockedExplanationPreview = ({
  question = "",
  explanation = "",
  onRegister,
}) => (
  <SectionCard icon={Lightbulb} title="Sneak peek: explanations" subtitle="See what you unlock after signing up">
    <div className="relative bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl sm:rounded-[20px] overflow-hidden">
      <div className="p-3.5 sm:p-5">
        {question && <p className="text-[13.5px] font-bold text-brand-ink mb-3 line-clamp-2">{question}</p>}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 select-none" aria-hidden="true">
          <div className="flex items-center gap-2 mb-2 text-amber-600">
            <Lightbulb className="w-4 h-4" />
            <span className="text-xs font-extrabold uppercase tracking-wider">Explanation</span>
          </div>
          <p className="text-[13px] font-medium text-brand-slate leading-relaxed blur-[5px] line-clamp-3">
            {explanation || "Detailed step-by-step explanation is locked for guest accounts."}
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[44%] bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/90 to-transparent flex flex-col items-center justify-end pb-4 gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-slate">
          <Lock className="w-3.5 h-3.5" />
          Locked for guests
        </span>
        <button onClick={onRegister} className={`${btnBase} ${btn.primary} px-5 py-2.5`}>
          <span>Register to unlock</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  </SectionCard>
);

// ─── 5. Benefit card ──────────────────────────────────────────────────────────
const BenefitCard = ({ icon, title, description, color = "#1E78C8" }) => {
  const Icon = icon;
  return (
    <div className="group p-3.5 sm:p-4 rounded-xl sm:rounded-[20px] border border-[#E2E8F0] hover:border-sky-2/50 bg-[#F8FAFC] hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 text-left">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] flex items-center justify-center group-hover:scale-105 transition-transform"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <Lock className="w-3.5 h-3.5 text-brand-slate/60" />
      </div>
      <h4 className="text-[14.5px] sm:text-[15px] font-extrabold text-brand-ink tracking-tight leading-tight mb-1">{title}</h4>
      <p className="text-[12px] sm:text-[12.5px] font-medium text-brand-slate leading-relaxed">{description}</p>
    </div>
  );
};

// ─── 6. Benefits grid ─────────────────────────────────────────────────────────
const BENEFITS = [
  { icon: Lightbulb,  color: "#F59E0B", title: "Answer explanations",     description: "Understand why each option is right or wrong, question by question." },
  { icon: FileText,   color: "#1E78C8", title: "Full past paper library", description: "Practice every year's MCQ and essay papers, not just this one." },
  { icon: Users,      color: "#8B5CF6", title: "Peer circles",            description: "Connect with other A/L students, share notes and study together." },
  { icon: Target,     color: "#10B981", title: "Z-score estimate",        description: "See where your marks could place you island-wide." },
  { icon: TrendingUp, color: "#FF6F47", title: "Progress tracking",       description: "Track weak topics and improvement across every attempt." },
  { icon: Trophy,     color: "#EAB308", title: "Weekly leaderboard",      description: "Earn XP, keep your streak and climb the weekly rankings." },
];

const BenefitsGrid = () => (
  <SectionCard icon={Sparkles} title="What you unlock for free" subtitle="Everything included, no tuition fees">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {BENEFITS.map((b) => (
        <BenefitCard key={b.title} {...b} />
      ))}
    </div>
  </SectionCard>
);

// ─── 7. Guest vs member table ─────────────────────────────────────────────────
const COMPARE_ROWS = [
  { label: "Your score",              guest: true,  member: true },
  { label: "Answer explanations",     guest: false, member: true },
  { label: "Full past paper library", guest: false, member: true },
  { label: "Progress tracking",       guest: false, member: true },
  { label: "Peer circles",            guest: false, member: true },
  { label: "Z-score estimate",        guest: false, member: true },
  { label: "Weekly leaderboard",      guest: false, member: true },
];

const CompareCell = ({ on }) =>
  on ? (
    <span className="inline-flex w-6 h-6 rounded-full bg-emerald-500 items-center justify-center">
      <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
    </span>
  ) : (
    <span className="inline-flex w-6 h-6 rounded-full bg-[#EEF1F5] items-center justify-center">
      <X className="w-3.5 h-3.5 text-brand-slate/60" strokeWidth={3} />
    </span>
  );

const GuestVsMemberTable = () => (
  <SectionCard icon={Check} title="Guest vs free member" subtitle="What changes when you create an account">
    <div className="border border-[#E2E8F0] rounded-xl sm:rounded-2xl overflow-hidden">
      <div className="grid grid-cols-[1fr_56px_56px] sm:grid-cols-[1fr_72px_72px] bg-[#F8FAFC] border-b border-[#E2E8F0] px-3.5 py-2.5 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[1.2px] text-brand-slate">
        <span>Feature</span>
        <span className="text-center">Guest</span>
        <span className="text-center text-sky-2">Member</span>
      </div>
      {COMPARE_ROWS.map((r, i) => (
        <div
          key={r.label}
          className={`grid grid-cols-[1fr_56px_56px] sm:grid-cols-[1fr_72px_72px] items-center px-3.5 py-3 ${i % 2 ? "bg-[#F8FAFC]/60" : ""}`}
        >
          <span className="text-[12.5px] sm:text-[13px] font-bold text-brand-ink">{r.label}</span>
          <span className="text-center"><CompareCell on={r.guest} /></span>
          <span className="text-center"><CompareCell on={r.member} /></span>
        </div>
      ))}
    </div>
  </SectionCard>
);

// ─── 8. How it works ──────────────────────────────────────────────────────────
const STEPS = [
  { icon: UserPlus,  title: "Sign up free",        text: "Create your account in under a minute." },
  { icon: Lightbulb, title: "Learn from mistakes", text: "Unlock explanations and every past paper." },
  { icon: Users,     title: "Rise with peers",     text: "Join peer circles and climb the leaderboard." },
];

const HowItWorks = () => (
  <SectionCard icon={Target} title="Three steps to your best score" subtitle="From sign-up to better marks">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      {STEPS.map(({ icon, title, text }, i) => {
        const Icon = icon;
        return (
          <div
            key={title}
            className="group p-3.5 sm:p-4 rounded-xl sm:rounded-[20px] border border-[#E2E8F0] hover:border-sky-2/50 bg-[#F8FAFC] hover:bg-white hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 flex sm:flex-col gap-3 items-start"
          >
            <div className="relative shrink-0">
              <div className="w-11 h-11 rounded-[14px] bg-sky-2/10 text-sky-2 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon size={20} />
              </div>
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-ink text-white text-[10.5px] font-extrabold flex items-center justify-center">
                {i + 1}
              </span>
            </div>
            <div>
              <h4 className="text-[14.5px] sm:text-[15px] font-extrabold text-brand-ink tracking-tight leading-tight mb-1">{title}</h4>
              <p className="text-[12px] sm:text-[12.5px] font-medium text-brand-slate leading-relaxed">{text}</p>
            </div>
          </div>
        );
      })}
    </div>
  </SectionCard>
);

// ─── 9. Register CTA ──────────────────────────────────────────────────────────
const RegisterCTA = ({ onRegister, onLogin, onSkip }) => (
  <div className="bg-white border border-[#C3C6D7] rounded-2xl sm:rounded-[26px] shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-300 p-5 sm:p-6 w-full flex flex-col items-center gap-2.5">
    <h3 className="font-heading font-extrabold text-[18px] sm:text-[20px] text-brand-ink tracking-tight text-center leading-tight">
      Ready to turn this score into a better one?
    </h3>
    <p className="text-[12.5px] sm:text-[13px] font-medium text-brand-slate text-center mb-1">
      Free account. No credit card. No tuition fees.
    </p>
    <button onClick={onRegister} className={`${btnBase} ${btn.primary} w-full py-3.5 px-5`}>
      <span>Unlock my explanations, free</span>
      <ArrowRight size={14} />
    </button>
    <button onClick={onLogin} className={`${btnBase} ${btn.neutral} w-full py-3.5 px-5`}>
      I already have an account
    </button>
    <button
      onClick={onSkip}
      className="text-[12px] font-bold text-brand-slate hover:text-sky-2 transition-colors mt-1 cursor-pointer"
    >
      Maybe later
    </button>
  </div>
);

// ─── Mobile sticky register bar ───────────────────────────────────────────────
const MobileRegisterBar = ({ onRegister }) => (
  <div className="md:hidden fixed bottom-0 inset-x-0 z-[60] bg-white/90 backdrop-blur-md border-t border-[#C3C6D7] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
    <button onClick={onRegister} className={`${btnBase} ${btn.primary} w-full py-3.5 px-5`}>
      <span>Unlock my explanations, free</span>
      <ArrowRight size={14} />
    </button>
  </div>
);

// ─── 10. Member explanations (shown after results when logged in) ────────────
const MarkdownBlock = ({ text, className = "" }) => {
  if (!text) return null;
  const formatted = formatQuizMarkdown(text);
  return (
    <div className={`font-sinhala [&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2 [&_ol]:space-y-1 [&_li]:leading-relaxed [&_strong]:font-extrabold ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {formatted}
      </ReactMarkdown>
    </div>
  );
};

const MemberExplanationsSection = ({ questions = [], answers = {} }) => {
  const [filter, setFilter] = useState("all"); // "all" | "correct" | "missed" | "answered"

  if (!questions.length) return null;

  const anyAnswerKey = examHasAnswerKeys({ questions });
  const correctTotal = questions.filter((q) => isAnswerCorrect(q, answers[q.id])).length;
  const missedTotal = questions.length - correctTotal;
  const answeredTotal = questions.filter((q) => answers[q.id] !== undefined).length;

  const visibleQuestions = questions.filter((q) => {
    const answered = answers[q.id] !== undefined;
    const correct = isAnswerCorrect(q, answers[q.id]);
    if (filter === "correct") return correct;
    if (filter === "missed") return !correct;
    if (filter === "answered") return answered;
    return true;
  });

  const filterBtn = (id, label) => {
    const active = filter === id;
    return (
      <button
        type="button"
        onClick={() => setFilter(id)}
        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
          active
            ? "bg-brand-ink text-white border-brand-ink shadow-2xs"
            : "bg-[#F8FAFC] text-brand-slate border-[#E2E8F0] hover:border-sky-2/40 hover:text-brand-ink"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <SectionCard
      icon={Lightbulb}
      title="Answer explanations"
      subtitle="Review each question, your selected choice, and detailed explanations"
    >
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {filterBtn("all", `All (${questions.length})`)}
        {anyAnswerKey ? (
          <>
            {filterBtn("correct", `Correct (${correctTotal})`)}
            {filterBtn("missed", `Missed (${missedTotal})`)}
          </>
        ) : (
          filterBtn("answered", `Answered (${answeredTotal})`)
        )}
      </div>

      <div className="flex flex-col gap-5">
        {visibleQuestions.map((q) => {
          const selectedId = answers[q.id];
          const answered = selectedId !== undefined;
          const qHasKey = hasAnswerKey(q);
          const isCorrect = isAnswerCorrect(q, selectedId);
          const correctIds = getCorrectIds(q);
          const hasAnyExplanation =
            (q.explanations && q.explanations.length > 0) ||
            Boolean(q.explanation) ||
            Boolean(q.wiwaranaImageUrl);

          return (
            <article
              key={q.id}
              className="border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 bg-[#F8FAFC]/60 flex flex-col gap-4"
            >
              {/* Question top row */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-brand-ink text-white text-xs font-extrabold">
                    Q{q.number}
                  </span>
                  {q.unitName && (
                    <span className={`${pillBadge} text-brand-slate bg-white border-[#E2E8F0] normal-case tracking-normal`}>
                      {q.unitName}
                    </span>
                  )}
                  <span className={`${pillBadge} text-sky-2 bg-sky-2/10 border-sky-2/20`}>
                    {q.points} {Number(q.points) === 1 ? "mark" : "marks"}
                  </span>
                </div>

                {qHasKey ? (
                  isCorrect ? (
                    <span className={`${pillBadge} text-emerald-700 bg-emerald-50 border-emerald-200`}>
                      <CheckCircle className="w-3.5 h-3.5" />
                      Correct
                    </span>
                  ) : answered ? (
                    <span className={`${pillBadge} text-[#D9492F] bg-[#D9492F]/10 border-[#D9492F]/25`}>
                      <XCircle className="w-3.5 h-3.5" />
                      Incorrect
                    </span>
                  ) : (
                    <span className={`${pillBadge} text-[#B05E12] bg-[#FFB25A]/20 border-[#B05E12]/30`}>
                      Unanswered
                    </span>
                  )
                ) : answered ? (
                  <span className={`${pillBadge} text-sky-2 bg-sky-2/10 border-sky-2/20`}>
                    <CheckCircle className="w-3.5 h-3.5" />
                    Answered
                  </span>
                ) : (
                  <span className={`${pillBadge} text-[#B05E12] bg-[#FFB25A]/20 border-[#B05E12]/30`}>
                    Unanswered
                  </span>
                )}
              </div>

              {/* Question text & optional image */}
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 text-[14px] sm:text-[15px] font-bold text-brand-ink leading-relaxed">
                <MarkdownBlock text={q.content} />
                {q.imageUrl && (
                  <img
                    src={q.imageUrl}
                    alt={`Question ${q.number} diagram`}
                    className="mt-3 max-h-56 w-auto rounded-lg border border-[#E2E8F0] object-contain"
                  />
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {(q.options || []).map((opt) => {
                  const isSelected = opt.id === selectedId;
                  const isCorrectOpt = correctIds.includes(opt.id);

                  let cardClass = "bg-white border-[#E2E8F0] text-brand-ink";
                  let badgeClass = "bg-[#F8FAFC] border-[#E2E8F0] text-brand-slate";

                  if (qHasKey) {
                    if (isSelected && isCorrectOpt) {
                      cardClass = "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold";
                      badgeClass = "bg-emerald-500 border-emerald-500 text-white";
                    } else if (isSelected && !isCorrectOpt) {
                      cardClass = "bg-[#FDF0ED] border-[#D9492F] text-[#B02A14] font-bold";
                      badgeClass = "bg-[#D9492F] border-[#D9492F] text-white";
                    } else if (isCorrectOpt) {
                      cardClass = "bg-emerald-50/50 border-emerald-400 text-emerald-900 font-semibold";
                      badgeClass = "bg-emerald-100 border-emerald-300 text-emerald-800";
                    }
                  } else if (isSelected) {
                    cardClass = "bg-sky-2/10 border-sky-2 text-brand-ink font-bold";
                    badgeClass = "bg-sky-2 border-sky-2 text-white";
                  }

                  return (
                    <div
                      key={opt.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border text-[13px] leading-snug ${cardClass}`}
                    >
                      <span className={`font-quiz-answer w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-extrabold shrink-0 ${badgeClass}`}>
                        {opt.label}
                      </span>
                      <div className="flex-1 min-w-0">
                        <MarkdownBlock text={opt.text} className="font-quiz-answer" />
                        {opt.imageUrl && (
                          <img
                            src={opt.imageUrl}
                            alt={`Option ${opt.label}`}
                            className="mt-2 max-h-24 rounded border border-[#E2E8F0] object-contain bg-white"
                          />
                        )}
                        {(isSelected || isCorrectOpt) && (
                          <span className="inline-block mt-1 text-[11px] font-extrabold uppercase tracking-wide opacity-80">
                            {isSelected && isCorrectOpt
                              ? "Your answer · Correct"
                              : isSelected
                              ? "Your answer"
                              : "Correct answer"}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed explanations & wiwarana image */}
              <div className="bg-sky-2/[0.06] border border-sky-2/20 rounded-xl p-4">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-2 mb-2.5">
                  <Lightbulb className="w-4 h-4" />
                  <span>Explanations</span>
                </div>
                {hasAnyExplanation ? (
                  <div className="flex flex-col gap-3">
                    {q.explanations?.length > 0 ? (
                      <div className="flex flex-col gap-2">
                        {q.explanations.map((exp, idx) => (
                          <div
                            key={idx}
                            className={`rounded-lg px-3 py-2 text-[12.5px] sm:text-[13px] leading-relaxed border ${
                              exp.is_correct
                                ? "bg-emerald-50/90 border-emerald-200 text-emerald-950 font-semibold"
                                : "bg-white border-[#E2E8F0] text-brand-slate"
                            }`}
                          >
                            {exp.label && (
                              <span className={`font-extrabold mr-1.5 ${exp.is_correct ? "text-emerald-700" : "text-brand-ink"}`}>
                                {exp.label}
                              </span>
                            )}
                            <MarkdownBlock text={exp.text} className="inline [&_p]:inline" />
                          </div>
                        ))}
                      </div>
                    ) : q.explanation ? (
                      <div className="rounded-lg px-3 py-2.5 text-[12.5px] sm:text-[13px] leading-relaxed border bg-white border-[#E2E8F0] text-brand-slate">
                        <MarkdownBlock text={q.explanation} />
                      </div>
                    ) : null}

                    {q.wiwaranaImageUrl && (
                      <div className="bg-white border border-[#E2E8F0] rounded-xl p-3 flex flex-col gap-2">
                        <a
                          href={q.wiwaranaImageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="block"
                        >
                          <img
                            src={q.wiwaranaImageUrl}
                            alt={`Question ${q.number} wiwarana explanation`}
                            className="max-h-96 w-auto mx-auto rounded-lg object-contain"
                          />
                        </a>
                        <a
                          href={q.wiwaranaImageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="self-end text-[11.5px] font-bold text-sky-2 hover:underline"
                        >
                          Open full explanation image
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs font-medium text-brand-slate">
                    No detailed explanation was provided for this question.
                  </p>
                )}
              </div>
            </article>
          );
        })}

        {visibleQuestions.length === 0 && (
          <div className={`${insetBox} p-8 text-center text-sm font-bold text-brand-slate`}>
            No questions match this filter.
          </div>
        )}
      </div>
    </SectionCard>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ResultScreen({
  exam, answers, correctCount, answeredCount, totalQuestions,
  earnedPoints = 0, totalPoints = 0,
  hasAnswerKeys = true, serverScore = null, serverCorrectCount = null,
  navigate, isLoggedIn = false, onRetake,
}) {
  const wrongCount = Math.max(0, totalQuestions - correctCount);
  const goRegister = () => navigate("/register");
  const goLogin = () => navigate("/login");

  const previewQuestion = exam?.questions?.[0];
  const previewExplanation =
    previewQuestion?.explanations?.find((e) => e.is_correct)?.text ||
    previewQuestion?.explanations?.[0]?.text ||
    previewQuestion?.explanation;

  const openReview = () => {
    navigate("/exam-results", {
      state: {
        exam,
        answers,
        correctCount,
        answeredCount,
        earnedPoints,
        totalPoints,
        hasAnswerKeys,
        serverScore,
        serverCorrectCount,
      },
    });
  };

  return (
    <div className="w-full min-h-full bg-white overflow-y-auto selection:bg-sky-1/25 selection:text-sky-deep">
      <div className="max-w-2xl lg:max-w-full mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-8 lg:pt-10 pb-28 md:pb-10 flex flex-col gap-5 sm:gap-6 lg:gap-8 anim-pop">
        {/* Brand */}
        {isLoggedIn ? "" : <BrandCard />}

        {/* Header card */}
        <div className="header-card w-full p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[26px] bg-brand-ink relative overflow-hidden shadow-pill-lg text-white">
          <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-br from-sky-2/20 via-sky-1/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 sm:w-80 h-64 sm:h-80 bg-brand-navy/60 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
            <div className="flex-1 min-w-0">
              <ResultHero examTitle={exam?.title} examDescription={exam?.description} />

              {isLoggedIn && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 mt-5 sm:mt-7 flex-wrap">
                  {/* <button
                    onClick={openReview}
                    className="inline-flex items-center justify-center gap-2 bg-white text-brand-ink rounded-full py-2.5 sm:py-3 px-5 sm:px-6 font-bold text-xs sm:text-sm shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    <span>Review results</span>
                    <ArrowRight size={15} />
                  </button> */}
                  {exam?.markingSchemeUrl && (
                    <a
                      href={exam.markingSchemeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-white/12 hover:bg-white/20 text-white rounded-full py-2.5 sm:py-3 px-4 sm:px-5 font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                    >
                      <FileText size={15} />
                      <span>Marking scheme</span>
                    </a>
                  )}
                  {onRetake && (
                    <button
                      onClick={onRetake}
                      className="inline-flex items-center justify-center gap-2 bg-white text-brand-ink rounded-full py-2.5 sm:py-3 px-5 sm:px-6 font-bold text-xs sm:text-sm shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                    >
                      <RotateCcw size={15} />
                      <span>Retake quiz</span>
                    </button>
                  )}
                  <button
                    onClick={() => navigate("/pastpapers")}
                    className="inline-flex items-center justify-center gap-2 bg-white/12 hover:bg-white/20 text-white rounded-full py-2.5 sm:py-3 px-4 sm:px-5 font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    Back to past papers
                  </button>
                </div>
              )}
            </div>

            <div className="w-full lg:w-[360px] shrink-0 flex flex-col items-center gap-3">
              <div className="w-full bg-white rounded-2xl sm:rounded-[22px] p-2 shadow-pill-lg">
                <ScoreSummary
                  correctCount={correctCount}
                  answeredCount={answeredCount}
                  totalQuestions={totalQuestions}
                  earnedPoints={earnedPoints}
                  totalPoints={totalPoints}
                  hasAnswerKeys={hasAnswerKeys}
                  serverScore={serverScore}
                  serverCorrectCount={serverCorrectCount}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Logged-in explanations section */}
        {isLoggedIn && (
          <MemberExplanationsSection questions={exam?.questions} answers={answers} />
        )}

        {/* Guest upsell: main column + sticky sidebar */}
        {!isLoggedIn && (
          <div className="flex flex-col gap-5 sm:gap-6 xl:grid xl:grid-cols-[1fr_360px] xl:grid-rows-[auto_1fr] xl:items-start">
            <div className="xl:col-start-2 xl:row-start-1 min-w-0">
              <UnlockBanner wrongCount={wrongCount} totalQuestions={totalQuestions} />
            </div>

            <div className="flex flex-col gap-5 sm:gap-6 min-w-0 xl:col-start-1 xl:row-start-1 xl:row-span-2">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-start">
                <LockedExplanationPreview
                  question={previewQuestion?.content}
                  explanation={previewExplanation}
                  onRegister={goRegister}
                />
                <GuestVsMemberTable />
              </div>
              <HowItWorks />
              <BenefitsGrid />
            </div>

            <div className="min-w-0 xl:col-start-2 xl:row-start-2 xl:sticky xl:top-6">
              <RegisterCTA onRegister={goRegister} onLogin={goLogin} onSkip={() => navigate("/")} />
            </div>
          </div>
        )}
      </div>

      {!isLoggedIn && <MobileRegisterBar onRegister={goRegister} />}
    </div>
  );
}
