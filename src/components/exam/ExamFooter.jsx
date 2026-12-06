import { ChevronLeft, CheckCircle, XCircle, LayoutGrid, ArrowRight } from "lucide-react";
import { btnBase, btn } from "../../styles/examTokens";

export function FooterBar({
  currentQIndex, totalQuestions, disabled,
  handlePrev, handleNext, openGrid,
}) {
  return (
    <footer className="sticky bottom-0 z-30 bg-white/90 backdrop-blur-md border-t border-[#C3C6D7] px-4 md:px-6 py-3 sm:py-4">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-2 md:gap-3">
        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentQIndex === 0 || disabled}
            aria-label="Previous question"
            className={`${btnBase} ${btn.neutral} px-4 md:px-5 py-2.5 sm:py-3`}
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={3} />
            <span className="hidden md:inline">Previous</span>
          </button>
          <button
            type="button"
            onClick={openGrid}
            disabled={disabled}
            aria-label="All questions"
            className={`${btnBase} ${btn.neutral} px-4 md:px-5 py-2.5 sm:py-3`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span className="hidden md:inline">All</span>
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={handleNext}
            disabled={disabled}
            className={`${btnBase} ${btn.primary} px-6 md:px-9 py-2.5 sm:py-3`}
          >
            <span>{currentQIndex === totalQuestions - 1 ? "Finish" : "Next"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export function FeedbackBar({
  isCorrect,
  correctOptions = [],
  explanations = [],
  explanation = "",
  wiwaranaImageUrl = null,
  isLast,
  onContinue,
}) {
  const answerSummary = correctOptions
    .map((opt) => (opt.text ? `${opt.label}. ${opt.text}` : opt.label))
    .join(" / ");

  const correctExplanation =
    explanations.find((exp) => exp.is_correct)?.text || explanation;

  return (
    <footer
      role="status"
      aria-live="polite"
      className={`sticky bottom-0 z-30 border-t px-4 md:px-6 py-4 md:py-5 anim-slide-up backdrop-blur-md ${
        isCorrect ? "bg-success-bg border-success-fg/40" : "bg-[#FDF0ED] border-[#D9492F]/40"
      }`}
    >
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className={`w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-[14px] bg-white border border-[#E2E8F0] shadow-2xs flex items-center justify-center ${
            isCorrect ? "text-success-fg" : "text-[#D9492F]"
          }`}>
            {isCorrect ? <CheckCircle className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
          </div>
          <div className="min-w-0">
            <p className={`font-heading font-extrabold text-[17px] md:text-[20px] tracking-tight leading-tight ${
              isCorrect ? "text-success-fg" : "text-[#D9492F]"
            }`}>
              {isCorrect ? "Nicely done!" : "Not quite"}
            </p>
            {!isCorrect && answerSummary && (
              <p className="text-[12.5px] md:text-[13.5px] font-semibold text-[#D9492F] leading-snug">
                Correct answer: {answerSummary}
              </p>
            )}
            {correctExplanation && (
              <p className="text-[12px] font-medium text-brand-ink/80 leading-snug mt-1 line-clamp-2">
                {correctExplanation}
              </p>
            )}
            {wiwaranaImageUrl && (
              <a
                href={wiwaranaImageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-1 text-[11.5px] font-bold text-sky-2 underline"
              >
                View wiwarana explanation image
              </a>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onContinue}
          autoFocus
          className={`${btnBase} ${isCorrect ? btn.success : btn.danger} px-6 md:px-9 py-2.5 sm:py-3 shrink-0`}
        >
          <span>{isLast ? "Finish" : "Continue"}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </footer>
  );
}
