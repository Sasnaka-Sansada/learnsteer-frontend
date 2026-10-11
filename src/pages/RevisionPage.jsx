import React, { useState } from "react";
import { Link } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import {
  ChevronRight,
  BookOpen,
  FileText,
  Download,
  Zap,
  Target,
  Calendar,
  CheckCircle2,
  RotateCcw,
  Eye,
  Star,
  Crown,
  ArrowRight,
  Clock,
  Video,
  Lightbulb,
} from "lucide-react";

// ─── Mock Data ──────────────────────────────────────────────────────────────
const units = [
  {
    id: 1,
    name: "Cell Biology",
    code: "Unit 02 • 16 Topics",
    icon: "🔬",
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    resources: ["Short Notes (PDF)↗", "Essay Structure Guide↗"],
    popular: true,
    progress: 62,
  },
  {
    id: 2,
    name: "Genetics",
    code: "Unit 09 • 9 Topics",
    icon: "🧬",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    resources: ["Short Notes (PDF)↗", "Punnett Square Practice↗"],
    popular: true,
    progress: 40,
  },
  {
    id: 3,
    name: "Ecology",
    code: "Unit 05 • 12 Topics",
    icon: "🌿",
    color: "from-lime-500 to-green-600",
    bg: "bg-lime-50",
    border: "border-lime-200",
    resources: ["Short Notes (PDF)↗", "Diagram Pack↗"],
    popular: false,
    progress: 25,
  },
  {
    id: 4,
    name: "Biochemistry",
    code: "Unit 03 • 14 Topics",
    icon: "⚗️",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
    resources: ["Short Notes (PDF)↗", "Enzyme Activity Charts↗"],
    popular: false,
    progress: 18,
  },
];

const tomorrowTasks = [
  { id: 1, label: "Attempt 10 MCQ Practice" },
  { id: 2, label: "Watch Genetics Summary Video" },
];

const recallCards = [
  {
    id: 1,
    tag: "BIO QUIZ",
    question: "\"What are the three main steps of translation in protein synthesis?\"",
    answer:
      "Initiation (ribosome assembles at start codon), Elongation (tRNA adds amino acids), and Termination (release factor binds stop codon, polypeptide released).",
  },
  {
    id: 2,
    tag: "BIO QUIZ",
    question: "\"Describe the difference between competitive and non-competitive inhibition.\"",
    answer:
      "Competitive: inhibitor binds active site, overcome by excess substrate. Non-competitive: inhibitor binds allosteric site, changes enzyme shape permanently.",
  },
  {
    id: 3,
    tag: "BIO QUIZ",
    question: "\"What is the role of the Golgi apparatus in the cell?\"",
    answer:
      "Golgi apparatus modifies, packages, and dispatches proteins received from the ER to their final destinations inside or outside the cell.",
  },
];

const essayTopics = [
  {
    id: 1,
    rank: 1,
    topic: "Structure of Cell Membrane",
    sub: "Fluid Mosaic Model & Functions",
    dot: "bg-amber-400",
  },
  {
    id: 2,
    rank: 2,
    topic: "Photosynthesis: Dark Reaction",
    sub: "Calvin Cycle & Enzyme Relay",
    dot: "bg-blue-400",
  },
  {
    id: 3,
    rank: 3,
    topic: "Nervous Coordination",
    sub: "Reflex Action & Synapse Relay",
    dot: "bg-emerald-400",
  },
];

const progressStats = { completed: 6, total: 16, shortNotes: 12, mcqDone: 85, percent: 40 };

// ─── Unit Card Component ────────────────────────────────────────────────────
const UnitCard = ({ unit }) => (
  <div
    className={`relative rounded-2xl border ${unit.border} ${unit.bg} p-4 hover:shadow-md transition-all duration-200 cursor-pointer group overflow-hidden`}
  >
    <div
      className="absolute top-0 left-0 right-0 h-1 bg-white/60 rounded-t-2xl overflow-hidden"
    >
      <div
        className={`h-full bg-gradient-to-r ${unit.color} transition-all duration-500`}
        style={{ width: `${unit.progress}%` }}
      />
    </div>

    <div className="flex items-start justify-between mb-2 mt-1">
      <div>
        <h3 className="text-[14px] font-extrabold text-slate-800">{unit.name}</h3>
        <p className="text-[11px] text-slate-500 mt-0.5">{unit.code}</p>
      </div>
      <div
        className={`w-9 h-9 rounded-xl bg-gradient-to-br ${unit.color} flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform duration-200`}
      >
        {unit.icon}
      </div>
    </div>

    <div className="space-y-1 mt-3">
      {unit.resources.map((r, i) => (
        <p
          key={i}
          className="text-[11px] text-slate-600 hover:text-blue-600 transition-colors cursor-pointer font-medium"
        >
          {r}
        </p>
      ))}
    </div>

    <div className="mt-3 flex items-center justify-between">
      <span className="text-[10px] text-slate-400 font-semibold">{unit.progress}% done</span>
      <span
        className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${unit.color} text-white`}
      >
        {unit.progress < 30 ? "START" : unit.progress < 70 ? "IN PROGRESS" : "REVIEW"}
      </span>
    </div>
  </div>
);

// ─── RevisionPage ────────────────────────────────────────────────────────────
export default function RevisionPage() {
  const [unitTab, setUnitTab] = useState("popular");
  const [todayDone, setTodayDone] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const displayedUnits = unitTab === "popular" ? units.filter((u) => u.popular) : units;
  const currentCard = recallCards[cardIndex];

  const nextCard = () => {
    setShowAnswer(false);
    setCardIndex((prev) => (prev + 1) % recallCards.length);
  };

  return (
    <SideBarLayout>
      <div className="min-h-screen font-sans">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium mb-5 flex-wrap">
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
          <ChevronRight size={11} />
          <Link to="/subjectlist" className="hover:text-blue-600 transition-colors">My Subjects</Link>
          <ChevronRight size={11} />
          <Link to="/subjecthub" className="hover:text-blue-600 transition-colors">Biology</Link>
          <ChevronRight size={11} />
          <span className="text-[#0B56D2] font-semibold">Revision Module</span>
        </div>

        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-7 rounded-full bg-gradient-to-b from-[#0B56D2] to-[#1a6cf0]" />
            <h1 className="text-[1.5rem] font-extrabold text-slate-900 leading-tight">
              Biology Revision Module
            </h1>
          </div>
          <p className="text-[13px] text-slate-500 ml-3 pl-1">
            Focused summaries, essay guides, and your personalised study plan for the G.C.E. A/L exam
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6">

          {/* ── LEFT COLUMN ──────────────────────────────────────── */}
          <div className="flex flex-col gap-5">

            {/* Lesson-Based Revision */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                    <BookOpen size={15} className="text-blue-600" />
                  </div>
                  <h2 className="text-[14px] font-extrabold text-slate-800">Lesson-Based Revision</h2>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 rounded-full p-0.5">
                  {["all", "popular"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setUnitTab(tab)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all duration-200
                        ${unitTab === tab
                          ? "bg-white text-slate-800 shadow-sm"
                          : "text-slate-500 hover:text-slate-700"
                        }`}
                    >
                      {tab === "all" ? "All Units" : "Popular"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {displayedUnits.map((unit) => (
                  <UnitCard key={unit.id} unit={unit} />
                ))}
              </div>
            </div>

            {/* Today Goal + Tomorrows Task */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Today Goal */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Target size={15} className="text-amber-600" />
                  </div>
                  <h2 className="text-[13px] font-extrabold text-slate-800">Today&#39;s Goal</h2>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current Task</p>
                  <p className="text-[13px] font-semibold text-slate-800 leading-snug">
                    Read Cell Division Short Notes
                  </p>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-400">
                    <Clock size={11} />
                    <span>45 Minutes Est.</span>
                  </div>
                </div>

                <button
                  onClick={() => setTodayDone(!todayDone)}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[13px] font-bold transition-all duration-300 shadow-md
                    ${todayDone
                      ? "bg-emerald-500 text-white shadow-emerald-300/30"
                      : "bg-[#0B56D2] text-white hover:bg-[#094bc3] shadow-blue-500/20"
                    }`}
                >
                  <CheckCircle2 size={15} className={todayDone ? "fill-white" : ""} />
                  {todayDone ? "Completed! 🎉" : "Complete Now"}
                </button>
              </div>

              {/* Tomorrows Task */}
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                    <Calendar size={15} className="text-blue-300" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">≡TEXT</p>
                    <h2 className="text-[13px] font-extrabold text-white leading-none">Tomorrow&#39;s Task</h2>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {tomorrowTasks.map((task) => (
                    <div key={task.id} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full border-2 border-slate-500 flex-shrink-0 mt-0.5" />
                      <p className="text-[12px] text-slate-300 leading-snug">{task.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-1.5">
                  <Video size={11} className="text-slate-500" />
                  <p className="text-[11px] text-slate-500">Watch Genetics Summary Video</p>
                </div>
              </div>
            </div>

            {/* Active Recall Widget */}
            <div className="bg-gradient-to-br from-[#0B56D2] to-[#1a6cf0] rounded-2xl p-5 shadow-lg shadow-blue-500/20 relative overflow-hidden">
              <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/5 rounded-full" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-8 -translate-x-4" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
                      <Zap size={15} className="text-white fill-white" />
                    </div>
                    <div>
                      <h2 className="text-[14px] font-extrabold text-white">Active Recall Widget</h2>
                      <p className="text-[10px] text-blue-200">Daily quick questions to solidify your long-term memory.</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-blue-200 font-semibold bg-white/10 px-2.5 py-1 rounded-full">
                    {cardIndex + 1}/{recallCards.length}
                  </span>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold text-blue-200 uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded-full">
                      {currentCard.tag}
                    </span>
                    <button
                      onClick={nextCard}
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      <RotateCcw size={14} />
                    </button>
                  </div>

                  <p className="text-[13px] text-white font-semibold leading-relaxed italic">
                    {currentCard.question}
                  </p>

                  {showAnswer && (
                    <div className="mt-3 pt-3 border-t border-white/20">
                      <p className="text-[11px] text-blue-200 font-bold uppercase tracking-wide mb-1">Answer:</p>
                      <p className="text-[12px] text-blue-100 leading-relaxed">{currentCard.answer}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAnswer(!showAnswer)}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-white text-[#0B56D2] py-2.5 rounded-xl text-[13px] font-bold hover:bg-blue-50 transition-colors shadow-md"
                  >
                    <Eye size={14} />
                    {showAnswer ? "Hide Answer" : "Show Answer"}
                  </button>
                  <button
                    onClick={nextCard}
                    className="flex items-center justify-center gap-1.5 bg-white/20 hover:bg-white/30 text-white py-2.5 px-4 rounded-xl text-[13px] font-bold transition-colors border border-white/20"
                  >
                    Next
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* ── RIGHT SIDEBAR ─────────────────────────────────────── */}
          <div className="flex flex-col gap-4">

            {/* Revision Progress */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-3">
                Revision Progress
              </h3>
              <div className="mb-3">
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                  <span className="font-semibold">{progressStats.completed} Units Completed</span>
                  <span className="font-bold text-[#0B56D2]">{progressStats.percent}% Total</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0B56D2] to-[#1a6cf0] rounded-full transition-all duration-700"
                    style={{ width: `${progressStats.percent}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
                  <p className="text-[22px] font-extrabold text-[#0B56D2] leading-none">{progressStats.shortNotes}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium">Short Notes</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-3 text-center border border-emerald-100">
                  <p className="text-[22px] font-extrabold text-emerald-600 leading-none">{progressStats.mcqDone}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 font-medium">MCQs Done</p>
                </div>
              </div>
            </div>

            {/* Most Important Essay Topics */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Star size={13} className="text-amber-500 fill-amber-500" />
                <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">
                  Most Important Essay Topics
                </h3>
              </div>
              <div className="space-y-2.5">
                {essayTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold text-white flex-shrink-0 mt-0.5 ${topic.dot}`}>
                      {topic.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-bold text-slate-800 leading-snug group-hover:text-[#0B56D2] transition-colors">
                        {topic.topic}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">{topic.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
              <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">
                Quick Actions
              </h3>
              <Link to="/mcq-exam" id="start-daily-quiz-btn" className="w-full flex items-center gap-3 bg-[#0B56D2] hover:bg-[#094bc3] text-white py-2.5 px-3.5 rounded-xl transition-all duration-200 text-[13px] font-bold shadow-md shadow-blue-500/20 hover:shadow-lg group">
                <Zap size={15} className="fill-white flex-shrink-0" />
                <span className="flex-1 text-left">Start Daily Quiz</span>
                <ArrowRight size={14} className="opacity-70 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <button id="download-notes-btn" onClick={() => alert("Downloading Biology Short Notes Pack (PDF)...")} className="w-full flex items-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 px-3.5 rounded-xl transition-all duration-200 text-[13px] font-semibold cursor-pointer">
                <Download size={15} className="text-slate-500 flex-shrink-0" />
                <div className="flex-1 text-left">
                  <p className="text-[13px] font-semibold">Download All Short Notes</p>
                  <p className="text-[10px] text-slate-400">52.4 MB</p>
                </div>
              </button>
              <Link to="/lessonview" id="exam-tips-btn" className="w-full flex items-center gap-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 py-2.5 px-3.5 rounded-xl transition-all duration-200 text-[13px] font-semibold group">
                <Lightbulb size={15} className="text-amber-500 flex-shrink-0" />
                <span className="flex-1 text-left">Exam Tips Spotlight</span>
                <ArrowRight size={14} className="text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Premium Upgrade Banner */}
            <div className="relative rounded-2xl overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(99,102,241,0.3),_transparent_60%)]" />
              <div className="relative h-20 flex items-center justify-center overflow-hidden">
                <div className="text-4xl opacity-30 absolute">🔭</div>
                <div className="relative z-10 text-3xl">🧬</div>
              </div>
              <div className="relative z-10 px-4 pb-4">
                <div className="flex items-center gap-1.5 mb-1">
                  <Crown size={13} className="text-amber-400 fill-amber-400" />
                  <p className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest">Premium</p>
                </div>
                <h4 className="text-[13px] font-extrabold text-white leading-snug mb-1">
                  Upgrade to Premium for Z-Score Prediction
                </h4>
                <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                  Get AI-powered Z-score estimates based on your performance.
                </p>
                <button id="upgrade-premium-btn" className="w-full py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 text-[12px] font-extrabold rounded-xl hover:from-amber-300 hover:to-orange-400 transition-all duration-200 shadow-md shadow-amber-500/20">
                  Upgrade Now →
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </SideBarLayout>
  );
}
