import React, { useState } from "react";
import { Link } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import {
  ChevronRight,
  ChevronDown,
  FlaskConical,
  SlidersHorizontal,
  Clock,
  FileText,
  Eye,
  RotateCcw,
  Play,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

// ─── Score Circle Component ───────────────────────────────────────────
const ScoreCircle = ({ score }) => {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const isHigh = score >= 75;
  const colorClass = isHigh ? "stroke-emerald-500" : "stroke-rose-400";
  const textColorClass = isHigh ? "text-emerald-600 font-bold" : "text-rose-500 font-bold";

  return (
    <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
      <svg className="w-12 h-12 transform -rotate-90">
        <circle
          cx="24"
          cy="24"
          r={radius}
          className="stroke-slate-100"
          strokeWidth="3.5"
          fill="transparent"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          className={colorClass}
          strokeWidth="3.5"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span className={`absolute text-[11px] font-extrabold ${textColorClass}`}>
        {score}%
      </span>
    </div>
  );
};

// ─── Dropdown Component ────────────────────────────────────────────────
const CustomSelect = ({ label, value, onChange, options }) => (
  <div className="flex flex-col gap-1.5 flex-1 min-w-[125px]">
    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
      {label}
    </span>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl pl-4 pr-10 py-2.5 text-[12px] font-extrabold text-slate-700 outline-none transition-colors cursor-pointer appearance-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
      />
    </div>
  </div>
);

// ─── Past Papers Mock Data ────────────────────────────────────────────
const initialPapers = [
  {
    id: 1,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: 88,
    title: "2023 G.C.E. A/L Biology",
    year: 2023,
    duration: "3h 00m",
    structure: "MCQ & Essay",
    infoText: "50 MCQ",
    attempted: true,
  },
  {
    id: 2,
    badge: "MODEL PAPER",
    isModel: true,
    score: null,
    title: "2024 Provincial Mock",
    year: 2024,
    duration: "2h 30m",
    structure: "MCQ & Essay",
    infoText: "Mixed Part",
    attempted: false,
  },
  {
    id: 3,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: 62,
    title: "2022 G.C.E. A/L Biology",
    year: 2022,
    duration: "2 Days ago",
    structure: "MCQ & Essay",
    infoText: "Below Avg",
    attempted: true,
  },
  {
    id: 4,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: null,
    title: "2021 G.C.E. A/L Biology",
    year: 2021,
    duration: "High Weightage",
    structure: "MCQ & Essay",
    infoText: "High Weightage",
    attempted: false,
  },
];

const olderPapersData = [
  {
    id: 5,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: 79,
    title: "2020 G.C.E. A/L Biology",
    year: 2020,
    duration: "3h 00m",
    structure: "MCQ & Essay",
    infoText: "50 MCQ",
    attempted: true,
  },
  {
    id: 6,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: null,
    title: "2019 G.C.E. A/L Biology",
    year: 2019,
    duration: "3h 00m",
    structure: "MCQ & Essay",
    infoText: "50 MCQ",
    attempted: false,
  },
  {
    id: 7,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: 85,
    title: "2018 G.C.E. A/L Biology",
    year: 2018,
    duration: "3h 00m",
    structure: "MCQ & Essay",
    infoText: "50 MCQ",
    attempted: true,
  },
  {
    id: 8,
    badge: "A/L PAST PAPER",
    isModel: false,
    score: null,
    title: "2017 G.C.E. A/L Biology",
    year: 2017,
    duration: "3h 00m",
    structure: "MCQ & Essay",
    infoText: "50 MCQ",
    attempted: false,
  },
];

export default function PastPaperPage() {
  const [yearRange, setYearRange] = useState("2023 - 2015");
  const [paperType, setPaperType] = useState("All Types");
  const [structure, setStructure] = useState("MCQ & Essay");

  const [papersList, setPapersList] = useState(initialPapers);
  const [showOlder, setShowOlder] = useState(false);

  // Apply filters logic
  const handleApplyFilters = () => {
    let filtered = [...initialPapers];
    if (showOlder) {
      filtered = [...initialPapers, ...olderPapersData];
    }

    // Filter by type
    if (paperType === "Past Papers") {
      filtered = filtered.filter((p) => !p.isModel);
    } else if (paperType === "Model Papers") {
      filtered = filtered.filter((p) => p.isModel);
    }

    // Filter by structure
    if (structure === "MCQ Only") {
      filtered = filtered.filter((p) => p.infoText.includes("MCQ"));
    } else if (structure === "Essay Only") {
      filtered = filtered.filter((p) => p.infoText.includes("Mixed") || p.infoText.includes("Essay"));
    }

    // Filter by year range (if specific selected)
    if (yearRange !== "2023 - 2015" && yearRange !== "All Years") {
      if (yearRange === "2023") filtered = filtered.filter((p) => p.year === 2023);
      if (yearRange === "2022") filtered = filtered.filter((p) => p.year === 2022);
      if (yearRange === "2021") filtered = filtered.filter((p) => p.year === 2021);
    }

    setPapersList(filtered);
  };

  const handleToggleOlderPapers = () => {
    if (!showOlder) {
      setPapersList([...initialPapers, ...olderPapersData]);
      setShowOlder(true);
    } else {
      setPapersList(initialPapers);
      setShowOlder(false);
    }
  };

  return (
    <SideBarLayout>

      <div className="flex flex-row">
        <div className="min-h-screen font-sans p-6 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-5 flex-wrap">
            <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
            <ChevronRight size={11} />
            <Link to="/subjectlist" className="hover:text-blue-600 transition-colors">
              My Subjects
            </Link>
            <ChevronRight size={11} />
            <Link to="/subjecthub" className="hover:text-blue-600 transition-colors">
              Biology
            </Link>
            <ChevronRight size={11} />
            <span className="text-[#0B56D2] font-extrabold">Past Papers</span>
          </div>

          {/* Layout Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_310px] gap-6">
            {/* ── LEFT COLUMN ──────────────────────────────────────── */}
            <div className="flex flex-col gap-6">
              {/* Header Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 relative overflow-hidden flex gap-4 items-start">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-emerald-500 rounded-l-2xl" />
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-1 border border-emerald-100">
                  <FlaskConical size={24} className="stroke-[2.5px]" />
                </div>
                <div>
                  <h1 className="text-[20px] font-extrabold text-slate-800">
                    Biology Past Papers
                  </h1>
                  <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed">
                    Practice with actual G.C.E. A/L past papers and high-quality model papers. Every attempt helps refine your Z-Score prediction and builds exam-day confidence.
                  </p>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap gap-4 items-end justify-between">
                <div className="flex flex-wrap gap-4 flex-1">
                  <CustomSelect
                    label="Year Range"
                    value={yearRange}
                    onChange={setYearRange}
                    options={["2023 - 2015", "All Years", "2023", "2022", "2021"]}
                  />
                  <CustomSelect
                    label="Paper Type"
                    value={paperType}
                    onChange={setPaperType}
                    options={["All Types", "Past Papers", "Model Papers"]}
                  />
                  <CustomSelect
                    label="Structure"
                    value={structure}
                    onChange={setStructure}
                    options={["MCQ & Essay", "MCQ Only", "Essay Only"]}
                  />
                </div>
                <button
                  onClick={handleApplyFilters}
                  className="flex items-center justify-center gap-2 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#475569] font-extrabold text-[12px] px-5 py-2.5 rounded-xl transition-all duration-200"
                >
                  <SlidersHorizontal size={14} />
                  Apply
                </button>
              </div>

              {/* Past Papers List / Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {papersList.map((card) => {
                  const isModel = card.isModel;
                  return (
                    <div
                      key={card.id}
                      className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
                    >
                      {/* Top Row: Tag and Score Indicator */}
                      <div className="flex justify-between items-start">
                        <span
                          className={`text-[9px] font-black px-2 py-0.5 rounded ${isModel
                            ? "bg-orange-50 text-orange-600 border border-orange-100"
                            : "bg-indigo-50 text-indigo-600 border border-indigo-100"
                            }`}
                        >
                          {card.badge}
                        </span>
                        {card.attempted ? (
                          <ScoreCircle score={card.score} />
                        ) : (
                          <span className="text-[10px] font-extrabold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                            Not Attempted
                          </span>
                        )}
                      </div>

                      {/* Middle Section: Title & Details */}
                      <div className="mt-3">
                        <h3 className="text-[15px] font-extrabold text-slate-800 leading-tight">
                          {card.title}
                        </h3>
                        <div className="flex items-center gap-4 text-slate-400 text-[12px] font-medium mt-3.5">
                          <div className="flex items-center gap-1">
                            <Clock size={13} />
                            <span>{card.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText size={13} />
                            <span>{card.infoText}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Section: Buttons */}
                      <div className="flex gap-2.5 mt-5">
                        {card.attempted ? (
                          card.id === 1 ? (
                            <>
                              <Link to="/mcq-exam" className="flex-grow flex items-center justify-center bg-[#F1F5F9] hover:bg-[#E2E8F0] text-slate-700 text-[12px] font-extrabold py-2.5 rounded-xl transition-all duration-200">
                                Retake Exam
                              </Link>
                              <Link to="/mcq-exam" className="flex-grow bg-[#015C3E] hover:bg-[#014730] text-white text-[12px] font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200">
                                <Eye size={14} />
                                Review
                              </Link>
                            </>
                          ) : (
                            <>
                              <button className="flex-1 bg-[#0B56D2] hover:bg-[#094bc3] text-white text-[12px] font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm">
                                <RotateCcw size={14} />
                                Retake
                              </button>
                              <button className="flex-1 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-slate-700 text-[12px] font-extrabold py-2.5 rounded-xl transition-all duration-200">
                                Review
                              </button>
                            </>
                          )
                        ) : (
                          <button className="w-full bg-[#0B56D2] hover:bg-[#094bc3] text-white text-[12px] font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm shadow-blue-500/10">
                            <Play size={12} className="fill-white" />
                            Start Exam
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Button */}
              <div className="flex justify-center mt-4">
                <button
                  onClick={handleToggleOlderPapers}
                  className="border-2 border-blue-600 hover:bg-blue-50 text-blue-600 text-[12px] font-extrabold px-8 py-2.5 rounded-full transition-all duration-200"
                >
                  {showOlder ? "Hide Older Papers" : "Show Older Papers (2015-2020)"}
                </button>
              </div>
            </div>


          </div>
        </div>
        {/* ── RIGHT SIDEBAR ─────────────────────────────────────── */}
        <div className="flex flex-col gap-5">
          {/* Target Achievement Card */}
          <div className="bg-gradient-to-br from-[#0B56D2] to-[#043387] rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full translate-x-4 -translate-y-4" />
            <p className="text-[9px] font-bold text-blue-200 uppercase tracking-widest">
              Target Achievement
            </p>
            <h3 className="text-[14px] font-extrabold text-white mt-1">
              Island Rank Context
            </h3>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-[28px] font-black leading-none">Top 15%</span>
              <span className="text-[9px] text-blue-200 font-bold bg-white/10 px-2 py-0.5 rounded-full">
                Current Goal
              </span>
            </div>
            <div className="h-1.5 w-full bg-blue-900/60 rounded-full overflow-hidden mt-3.5 border border-white/5">
              <div className="bg-emerald-400 h-full w-[78%] rounded-full" />
            </div>
            <p className="text-[10px] text-blue-100/90 leading-relaxed mt-4 border-t border-white/10 pt-3">
              You need an average of 78% in Biology to maintain this trajectory. Keep practicing!
            </p>
          </div>

          {/* Performance Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-2.5">
              <TrendingUp size={16} className="text-blue-600" />
              <h3 className="text-[13px] font-extrabold text-slate-800">
                Performance
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-slate-500 font-medium">MCQ Average</span>
                <span className="font-extrabold text-emerald-600">82%</span>
              </div>
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-slate-500 font-medium">Essay Average</span>
                <span className="font-extrabold text-amber-500">64%</span>
              </div>
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-slate-500 font-medium">Overall Stability</span>
                <span className="bg-emerald-50 text-emerald-600 font-bold text-[9px] px-2 py-0.5 rounded-full border border-emerald-100">
                  STRONG
                </span>
              </div>
            </div>

            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mt-6 mb-3">
              Score History
            </div>
            {/* Mini Bar Chart */}
            <div className="flex items-end justify-between h-20 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100">
              {[
                { h: 30, c: "bg-blue-200 hover:bg-blue-300" },
                { h: 50, c: "bg-blue-300 hover:bg-blue-400" },
                { h: 42, c: "bg-blue-400 hover:bg-blue-500" },
                { h: 75, c: "bg-blue-500 hover:bg-blue-600" },
                { h: 90, c: "bg-blue-700 hover:bg-blue-800" },
              ].map((bar, i) => (
                <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
                  <div
                    style={{ height: `${bar.h}%` }}
                    className={`w-4.5 rounded-t-sm transition-all duration-300 relative cursor-pointer ${bar.c}`}
                  >
                    {/* Tooltip */}
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-sm z-10">
                      {bar.h}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exam Tips Card */}
          <div className="border-dashed border-2 border-slate-200 bg-slate-50/50 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3.5">
              <Lightbulb size={16} className="text-amber-500 fill-amber-300/10" />
              <h3 className="text-[13px] font-extrabold text-slate-800">
                Exam Tips
              </h3>
            </div>
            <ul className="space-y-3.5 text-[11px] text-slate-600 leading-relaxed font-medium">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <span>
                  Always read the <strong className="font-extrabold text-slate-800">Structured Essay</strong> questions before starting the MCQ.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <span>
                  Allocate exactly <strong className="font-extrabold text-slate-800">1.8 minutes</strong> per MCQ question to stay on track.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <span>
                  Use highlighters for key terms in the long-form essay descriptions.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </SideBarLayout>
  );
}
