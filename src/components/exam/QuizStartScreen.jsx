import React from "react";
import { Clock, HelpCircle, AlertCircle, ArrowLeft, Play } from "lucide-react";

export function QuizStartScreen({ quiz, onBegin, onBack }) {
  const questionCount = quiz?.questions?.length ?? 0;
  const durationMinutes =
    quiz?.durationMin ??
    (quiz?.durationSeconds ? Math.round(quiz.durationSeconds / 60) : 45);

  return (
    <div className="min-h-[calc(100vh-70px)]  flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-6 sm:p-8">
        {/* Badges & Title */}
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-50 text-sky-2">
              {quiz?.isMock ? "Mock Exam" : "Practice Quiz"}
            </span>
            {quiz?.stream?.[0] && (
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EEF1F5] text-brand-slate">
                {quiz.stream[0]}
              </span>
            )}
            {quiz?.medium && (
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EEF1F5] text-brand-slate">
                {quiz.medium} Medium
              </span>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-ink leading-snug">
            {quiz?.title || "Practice Exam"}
          </h1>

          {quiz?.description && (
            <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
              {quiz.description}
            </p>
          )}
        </div>

        {/* Metadata Pills: Question Count & Time Limit */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EEF1F5]">
            <div className="w-9 h-9 rounded-lg bg-white text-brand-ink flex items-center justify-center flex-shrink-0 shadow-2xs">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-slate">
                Questions
              </p>
              <p className="text-sm font-extrabold text-brand-ink">
                {questionCount} {questionCount === 1 ? "Question" : "Questions"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EEF1F5]">
            <div className="w-9 h-9 rounded-lg bg-white text-brand-ink flex items-center justify-center flex-shrink-0 shadow-2xs">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-slate">
                Time Limit
              </p>
              <p className="text-sm font-extrabold text-brand-ink">
                {durationMinutes} {durationMinutes === 1 ? "Minute" : "Minutes"}
              </p>
            </div>
          </div>
        </div>

        {/* Short Exam Instructions */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 mb-6 space-y-2.5">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="font-semibold">
              Answers are saved only when you submit the exam. Avoid refreshing or closing this tab before finishing.
            </p>
          </div>
          <ul className="pl-6 list-disc text-xs text-brand-slate space-y-1.5">
            <li>
              The <strong>{durationMinutes}:00</strong> countdown timer starts as soon as you click <strong>Begin</strong>.
            </li>
            <li>
              You can move freely between questions and flag items to review before submitting.
            </li>
            <li>
              The exam will automatically submit when the time limit expires.
            </li>
          </ul>
        </div>

        {/* Actions: Back & Begin */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-brand-slate hover:text-brand-ink bg-[#EEF1F5] hover:bg-[#E3E8EF] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onBegin}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-brand-ink hover:opacity-95 active:scale-[0.99] transition-all shadow-xs cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Begin</span>
          </button>
        </div>
      </div>
    </div>
  );
}
