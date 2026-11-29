import { X, LayoutGrid } from "lucide-react";
import ProgressTrack from "./ProgressTrack";
import { isAnswerCorrect } from "../../utils/examHelpers";
import { insetBox, focusRing, GRID_STYLES } from "../../styles/examTokens";

const LegendItem = ({ boxClass, label, labelClass = "text-brand-slate" }) => (
  <div className="flex items-center gap-2">
    <div className={`w-4 h-4 rounded-[5px] ${boxClass}`} />
    <span className={`text-[12px] font-bold ${labelClass}`}>{label}</span>
  </div>
);

const Legend = () => (
  <div className={`${insetBox} grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 p-3.5 mb-5`}>
    <LegendItem boxClass="bg-sky-2" label="Answered" />
    <LegendItem boxClass="bg-white border border-[#C3C6D7]" label="Unanswered" />
    <LegendItem boxClass="bg-[#FFB25A]/[0.16] border border-[#B05E12]" label="Flagged" />
    <LegendItem boxClass="bg-success-bg border border-success-fg" label="Correct" />
    <LegendItem boxClass="bg-[#D9492F]/10 border border-[#D9492F]" label="Incorrect" />
    <LegendItem boxClass="bg-white border-2 border-sky-2" label="Current" labelClass="text-sky-2" />
  </div>
);

const QuestionGridButton = ({ q, status, isCurrent, onSelect }) => (
  <button
    type="button"
    onClick={onSelect}
    className={`h-11 rounded-xl font-extrabold text-[14px] border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${focusRing} ${GRID_STYLES[status]} ${
      isCurrent ? "ring-2 ring-sky-1 ring-offset-2" : ""
    }`}
  >
    {q.number}
  </button>
);

export default function NavigatorSheet({
  questions, answers, flagged, checked, currentQIndex,
  answeredCount, totalQuestions, answeredPercentage,
  onSelect, onClose,
}) {
  const statusOf = (q) => {
    if (checked[q.id]) return isAnswerCorrect(q, answers[q.id]) ? "correct" : "wrong";
    if (answers[q.id] !== undefined) return "answered";
    if (flagged[q.id]) return "flagged";
    return "unanswered";
  };

  return (
    <div
      className="fixed inset-0 bg-brand-ink/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-xl rounded-t-[26px] sm:rounded-[26px] border border-[#C3C6D7] p-5 md:p-7 shadow-pill-lg max-h-[85vh] flex flex-col anim-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0">
              <LayoutGrid size={18} />
            </div>
            <h3 className="font-heading font-extrabold text-[17px] sm:text-[20px] text-brand-ink tracking-tight">Your progress</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`w-9 h-9 flex items-center justify-center text-brand-slate hover:text-brand-ink bg-[#F8FAFC] border border-[#E2E8F0] rounded-full transition-colors ${focusRing}`}
          >
            <X className="w-4 h-4" strokeWidth={3} />
          </button>
        </div>

        <div className={`${insetBox} p-3.5 mb-5`}>
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="text-brand-ink">{answeredCount} of {totalQuestions} answered</span>
            <span className="text-sky-2">{answeredPercentage}%</span>
          </div>
          <ProgressTrack percentage={answeredPercentage} />
        </div>

        <Legend />

        <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 overflow-y-auto p-1 min-h-0">
          {questions.map((q, idx) => (
            <QuestionGridButton
              key={q.id ?? idx}
              q={q}
              status={statusOf(q)}
              isCurrent={currentQIndex === idx}
              onSelect={() => onSelect(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
