import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { isAnswerCorrect } from '../utils/examHelpers';
import {
  TrendingUp,
  Award,
  BookOpen,
  CheckCircle,
  XCircle,
  RotateCcw,
  Clock,
  Download,
  Check,
  X,
  Layers,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

const mockUnitPerformance = [
  { unitName: 'Cell Biology', percentage: 95, colorClass: 'bg-emerald-500' },
  { unitName: 'Ecology', percentage: 90, colorClass: 'bg-emerald-500' },
  { unitName: 'Genetics', percentage: 80, colorClass: 'bg-[#009FDF]' },
  { unitName: 'Evolution', percentage: 70, colorClass: 'bg-amber-500' },
];

const mockQuestions = [
  {
    id: 1,
    number: '01',
    content: 'Which of the following cellular organelles is responsible for the synthesis of lipids and steroid hormones?',
    isCorrect: true,
    options: [
      { id: 'A', text: 'Rough Endoplasmic Reticulum', selected: false, correct: false },
      { id: 'B', text: 'Smooth Endoplasmic Reticulum', selected: true, correct: true },
      { id: 'C', text: 'Golgi Apparatus', selected: false, correct: false },
      { id: 'D', text: 'Lysosomes', selected: false, correct: false },
    ],
    explanation: 'The Smooth Endoplasmic Reticulum (SER) is specialized for lipid synthesis, carbohydrate metabolism, and detoxification. Unlike the RER, it lacks ribosomes on its surface.',
  },
  {
    id: 2,
    number: '02',
    content: 'What is the primary role of tRNA during the translation phase of protein synthesis?',
    isCorrect: false,
    options: [
      { id: 'A', text: 'Carrying the genetic code from DNA', selected: true, correct: false },
      { id: 'B', text: 'Transferring specific amino acids to the ribosome', selected: false, correct: true },
      { id: 'C', text: 'Initiating transcription in the nucleus', selected: false, correct: false },
      { id: 'D', text: 'Breaking down mRNA after use', selected: false, correct: false },
    ],
    explanation: 'tRNA (transfer RNA) molecules act as adapters, matching their anticodons to mRNA codons and delivering the correct amino acids to the growing polypeptide chain at the ribosome.',
  },
];

export default function ExamResultsAndReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filter, setFilter] = useState('all'); // 'all' | 'correct' | 'incorrect'

  const reviewState = location.state;
  const hasExamState = Boolean(reviewState?.exam?.questions?.length);

  const reviewData = useMemo(() => {
    if (!hasExamState) {
      return {
        questions: mockQuestions,
        unitPerformance: mockUnitPerformance,
        scorePct: 88,
        correctCount: 35,
        incorrectCount: 5,
        mcqScoreText: '35/40',
        mcqPct: 87.5,
      };
    }

    const { exam, answers = {}, earnedPoints = 0, totalPoints = 0 } = reviewState;
    const mappedQuestions = exam.questions.map((q, idx) => {
      const selectedId = answers[q.id];
      const questionCorrect = isAnswerCorrect(q, selectedId);
      return {
        id: q.id,
        number: String(q.number ?? idx + 1).padStart(2, '0'),
        content: q.content,
        unitName: q.unitName,
        isCorrect: questionCorrect,
        options: (q.options || []).map((opt) => ({
          id: opt.id,
          label: opt.label,
          text: opt.text,
          selected: opt.id === selectedId,
          correct: Boolean(opt.isCorrect || opt.is_correct),
        })),
        explanations: q.explanations || [],
      };
    });

    const unitMap = new Map();
    mappedQuestions.forEach((q) => {
      const unit = q.unitName || 'General';
      const entry = unitMap.get(unit) || { total: 0, correct: 0 };
      entry.total += 1;
      if (q.isCorrect) entry.correct += 1;
      unitMap.set(unit, entry);
    });

    const unitPerformance = Array.from(unitMap.entries()).map(([unitName, stats]) => {
      const pct = Math.round((stats.correct / stats.total) * 100);
      const colorClass = pct >= 90 ? 'bg-emerald-500' : pct >= 80 ? 'bg-[#009FDF]' : 'bg-amber-500';
      return { unitName, percentage: pct, colorClass };
    });

    const totalCount = mappedQuestions.length;
    const correctCount = mappedQuestions.filter((q) => q.isCorrect).length;
    const incorrectCount = totalCount - correctCount;
    const scorePct = totalPoints > 0
      ? Math.round((earnedPoints / totalPoints) * 100)
      : totalCount > 0
      ? Math.round((correctCount / totalCount) * 100)
      : 0;

    return {
      questions: mappedQuestions,
      unitPerformance,
      scorePct,
      correctCount,
      incorrectCount,
      mcqScoreText: totalPoints > 0 ? `${earnedPoints}/${totalPoints}` : `${correctCount}/${totalCount}`,
      mcqPct: scorePct,
    };
  }, [hasExamState, reviewState]);

  const filteredQuestions = reviewData.questions.filter((q) => {
    if (filter === 'correct') return q.isCorrect;
    if (filter === 'incorrect') return !q.isCorrect;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F8F9FD] p-1 md:p-4 font-sans text-slate-800">
      {/* BREADCRUMB */}
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-6 flex-wrap">
        <span className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>
          Dashboard
        </span>
        <ChevronRight size={11} />
        <span className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => navigate('/subjectlist')}>
          My Subjects
        </span>
        <ChevronRight size={11} />
        <span className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => navigate('/subjecthub')}>
          Biology
        </span>
        <ChevronRight size={11} />
        <span className="hover:text-blue-600 cursor-pointer transition-colors" onClick={() => navigate('/pastpapers')}>
          Past Papers
        </span>
        <ChevronRight size={11} />
        <span className="text-[#0B56D2] font-extrabold">Results & Review</span>
      </div>

      {/* MAIN CONTAINER */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
        
        {/* LEFT COLUMN: Performance & Answer Review */}
        <div className="flex flex-col gap-6">
          
          {/* TOP CARD: FINAL SCORE HEADER */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 md:p-5 flex flex-col md:flex-row items-stretch gap-6">
            {/* Score Showcase */}
            <div className="w-full md:w-[220px] bg-gradient-to-br from-[#0B56D2] to-[#0081B5] rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-md shadow-blue-500/10 shrink-0">
              <span className="text-[10px] font-black text-blue-100 uppercase tracking-widest">
                Final Score
              </span>
              <div className="text-5xl font-black text-white mt-2 tracking-tight">
                {reviewData.scorePct}%
              </div>
              <span className="text-[15px] font-extrabold text-white mt-2">
                {reviewData.scorePct >= 80 ? 'Excellent!' : reviewData.scorePct >= 60 ? 'Solid Work!' : 'Keep Practicing!'}
              </span>
            </div>

            {/* MCQ Performance & Essay Performance */}
            <div className="flex-1 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 justify-around py-2">
              {/* MCQ Performance */}
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">
                  MCQ Performance
                </span>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-3xl font-black text-[#0B56D2]">{reviewData.mcqScoreText}</span>
                  <span className="text-xs font-extrabold text-slate-400">Marks</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                  <div className="h-full bg-[#0B56D2] rounded-full" style={{ width: `${reviewData.mcqPct}%` }} />
                </div>
              </div>

              {/* Divider for Desktop */}
              <div className="hidden md:block w-px h-16 bg-slate-100" />

              {/* Essay Performance */}
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">
                  Structured Essay
                </span>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-3xl font-black text-emerald-500">53/60</span>
                  <span className="text-xs font-extrabold text-slate-400">Marks</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '88.3%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* PERFORMANCE BY UNIT SECTION */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0B56D2]">
                <Layers size={16} />
              </div>
              <h2 className="text-[16px] font-extrabold text-slate-800">
                Performance by Unit
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              {reviewData.unitPerformance.map((unit) => (
                <div key={unit.unitName} className="flex flex-col">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-sm font-bold text-slate-700">
                      {unit.unitName}
                    </span>
                    <span className={`text-sm font-extrabold ${unit.percentage >= 90 ? 'text-emerald-500' : unit.percentage >= 80 ? 'text-[#0B56D2]' : 'text-amber-500'}`}>
                      {unit.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${unit.colorClass} rounded-full transition-all duration-500`}
                      style={{ width: `${unit.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ANSWER REVIEW HEADER & FILTERS */}
          <div className="flex items-center justify-between mt-2 flex-wrap gap-3">
            <h2 className="text-xl font-extrabold text-slate-800 font-sans">Answer Review</h2>
            <div className="flex gap-2.5">
              <button
                onClick={() => setFilter('all')}
                className={`text-[12px] font-bold px-3.5 py-1.5 rounded-full transition-all border ${
                  filter === 'all'
                    ? 'bg-slate-800 border-slate-800 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('correct')}
                className={`text-[12px] font-bold px-3.5 py-1.5 rounded-full transition-all border flex items-center gap-1.5 ${
                  filter === 'correct'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100/50'
                }`}
              >
                {reviewData.correctCount} Correct
              </button>
              <button
                onClick={() => setFilter('incorrect')}
                className={`text-[12px] font-bold px-3.5 py-1.5 rounded-full transition-all border flex items-center gap-1.5 ${
                  filter === 'incorrect'
                    ? 'bg-rose-600 border-rose-600 text-white shadow-sm'
                    : 'bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100/50'
                }`}
              >
                {reviewData.incorrectCount} Incorrect
              </button>
            </div>
          </div>

          {/* QUESTIONS LIST */}
          <div className="space-y-6">
            {filteredQuestions.map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 md:p-6 shadow-sm flex flex-col gap-5 relative overflow-hidden"
              >
                {/* Question Info and Status Icon */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {/* Badge Question Number */}
                    <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center font-black text-[#0B56D2] text-xs shrink-0 mt-0.5">
                      {q.number}
                    </div>
                    {/* Question Content */}
                    <div className="text-[14px] md:text-[15px] font-bold text-slate-800 leading-relaxed pt-0.5 [&_p]:mb-1.5 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-1.5">
                      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                        {q.content}
                      </ReactMarkdown>
                    </div>
                  </div>

                  {/* Status Indicator Icon */}
                  {q.isCorrect ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/10">
                      <Check size={14} className="stroke-[3.5px]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-rose-500/10">
                      <X size={14} className="stroke-[3.5px]" />
                    </div>
                  )}
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {q.options.map((opt) => {
                    const isSelected = opt.selected;
                    const isCorrectOption = opt.correct;

                    let optionStyle = 'bg-white border-slate-200 hover:border-slate-300 text-slate-700';
                    let badgeStyle = 'bg-slate-50 text-slate-500 border-slate-200';

                    if (isSelected && isCorrectOption) {
                      // Selected & Correct (Question 1)
                      optionStyle = 'bg-emerald-50/50 border-2 border-emerald-500 text-emerald-800 font-bold shadow-sm shadow-emerald-500/5';
                      badgeStyle = 'bg-emerald-500 text-white border-emerald-500';
                    } else if (isSelected && !isCorrectOption) {
                      // Selected & Incorrect (Question 2)
                      optionStyle = 'bg-rose-50/50 border-2 border-rose-500 text-rose-800 font-bold shadow-sm shadow-rose-500/5';
                      badgeStyle = 'bg-rose-500 text-white border-rose-500';
                    } else if (!isSelected && isCorrectOption) {
                      // Correct but NOT selected (e.g. correct answer when user failed)
                      optionStyle = 'bg-emerald-50/20 border-2 border-emerald-500/60 text-emerald-800 font-semibold';
                      badgeStyle = 'bg-emerald-500/20 text-emerald-700 border-emerald-500/30';
                    }

                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center p-3.5 rounded-2xl border transition-all duration-200 ${optionStyle}`}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black mr-3 border shrink-0 ${badgeStyle}`}>
                          {opt.label ?? opt.id}
                        </div>
                        <span className="text-[13px] leading-tight flex-1">{opt.text}</span>
                        {/* Right side micro check/cross mark inside option card if selected */}
                        {isSelected && isCorrectOption && (
                          <Check size={14} className="text-emerald-600 stroke-[3.5px] ml-2 shrink-0" />
                        )}
                        {isSelected && !isCorrectOption && (
                          <X size={14} className="text-rose-600 stroke-[3.5px] ml-2 shrink-0" />
                        )}
                        {!isSelected && isCorrectOption && (
                          <Check size={14} className="text-emerald-500 stroke-[2px] ml-2 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation Box */}
                <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 md:p-5 text-[12px] md:text-[13px] text-[#1E3A8A] leading-relaxed">
                  <span className="font-extrabold text-[#0B56D2] block mb-1.5">Explanation:</span>
                  {q.explanations?.length > 0 ? (
                    <ul className="space-y-1.5">
                      {q.explanations.map((exp, idx) => (
                        <li key={idx} className={exp.is_correct ? 'font-bold text-emerald-800' : ''}>
                          <span className="font-extrabold mr-1.5">{exp.label}</span>
                          <span>{exp.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span>{q.explanation || 'No explanation provided for this question.'}</span>
                  )}
                </div>
              </div>
            ))}

            {filteredQuestions.length === 0 && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-8 text-center text-slate-400 font-bold text-sm">
                No questions match the current filter.
              </div>
            )}
          </div>

          {/* BOTTOM ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-4 flex-wrap">
            <button
              onClick={() => navigate('/mcq-exam')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0B56D2] hover:bg-[#094bc3] text-white font-extrabold text-[13px] py-3.5 px-6 rounded-xl transition-all shadow-md shadow-blue-500/10 active:scale-[0.98] shrink-0 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Retake Exam</span>
            </button>
            <button
              onClick={() => navigate('/pastpapers')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-[13px] py-3.5 px-6 rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer"
            >
              <Clock size={15} className="text-slate-400" />
              <span>Back to Past Papers</span>
            </button>
            <button
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200 text-[#0B56D2] font-extrabold text-[13px] py-3.5 px-6 rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer"
            >
              <Download size={15} />
              <span>Download Detailed Report</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar Stats (Z-Score, Island Rank, Badges, History Chart) */}
        <div className="flex flex-col gap-6">
          
          {/* PREDICTED Z-SCORE CARD */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-4 right-4 text-slate-200">
              <TrendingUp size={32} className="stroke-[1.5px]" />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Predicted Z-Score
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black text-slate-800">1.842</span>
                <span className="text-[11px] font-black text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center ml-2">
                  +0.05
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-4 leading-relaxed font-semibold">
              Based on current performance trends.
            </p>
          </div>

          {/* ISLAND RANK CARD */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-4 right-4 text-slate-200">
              <Award size={32} className="stroke-[1.5px]" />
            </div>
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Island Rank
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-black text-[#0F9488]">#22</span>
                <span className="text-[11px] font-black text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded ml-2">
                  + 2 Places
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-4 leading-relaxed font-semibold">
              Up from #24 in the last mock exam.
            </p>
          </div>

          {/* BADGE UNLOCKED CARD */}
          <div className="bg-gradient-to-b from-[#EFF6FF] to-[#EBF3FF] border border-blue-200/40 rounded-3xl p-5 shadow-sm text-center flex flex-col items-center relative overflow-hidden">
            {/* Background glowing circle */}
            <div className="absolute -top-12 -left-12 w-28 h-28 bg-white/20 rounded-full blur-2xl" />

            {/* Glowing Orange Badge Circle */}
            <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-full flex items-center justify-center text-white shadow-md relative z-10 border-4 border-white mt-1">
              <Award size={22} className="stroke-[2.5px] fill-amber-100 text-orange-600" />
            </div>

            <span className="bg-orange-500 text-white font-extrabold text-[8px] uppercase tracking-widest px-2.5 py-0.5 rounded-full mt-3 shadow-sm shadow-orange-500/20 z-10">
              NEW BADGE UNLOCKED
            </span>

            <h3 className="text-base font-black text-blue-900 mt-2.5">
              Bio Whiz
            </h3>
            <p className="text-[11px] text-blue-700/80 mt-1 max-w-[200px] leading-relaxed font-medium">
              Achieved 90%+ in 5 consecutive Bio assessments.
            </p>

            <span className="text-[11px] font-extrabold text-[#0B56D2] hover:text-[#094bc3] transition-colors mt-3.5 block cursor-pointer">
              View All Badges &gt;
            </span>
          </div>

          {/* ASSESSMENT HISTORY CARD */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50/50 border-b border-slate-100 px-5 py-3.5 flex items-center gap-2">
              <TrendingUp size={16} className="text-[#0B56D2]" />
              <span className="text-[12px] font-extrabold text-slate-700 uppercase tracking-wider">
                Assessment History
              </span>
            </div>
            
            <div className="p-5 flex flex-col gap-4">
              {/* Custom SVG Line Chart */}
              <div className="relative w-full h-[120px] bg-slate-50/50 rounded-xl border border-slate-100 overflow-hidden flex items-end">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 120" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="300" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="0" y1="60" x2="300" y2="60" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="0" y1="90" x2="300" y2="90" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />

                  {/* Gradient Fill under the line */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0B56D2" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#0B56D2" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* The chart area path */}
                  <path
                    d="M 0 100 Q 60 90 120 75 T 240 50 T 300 35 L 300 120 L 0 120 Z"
                    fill="url(#chartGradient)"
                  />

                  {/* The chart line */}
                  <path
                    d="M 0 100 Q 60 90 120 75 T 240 50 T 300 35"
                    fill="transparent"
                    stroke="#0B56D2"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Data Points / Circles */}
                  <circle cx="120" cy="75" r="4.5" fill="#0B56D2" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="240" cy="50" r="4.5" fill="#0B56D2" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="300" cy="35" r="4.5" fill="#0B56D2" stroke="#ffffff" strokeWidth="1.5" />
                </svg>

                {/* Growth visual indicator chart decoration */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-bold text-emerald-600">
                  <TrendingUp size={11} />
                  <span>+4% Growth</span>
                </div>
              </div>

              {/* History Labels */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-[12px] font-semibold text-slate-500">
                  <span>Last Week</span>
                  <span className="font-extrabold text-slate-700">82%</span>
                </div>
                <div className="flex items-center justify-between text-[12px] font-semibold text-slate-500">
                  <span className="text-[#0B56D2] font-extrabold">Current Week</span>
                  <span className="font-black text-[#0B56D2]">86%</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
