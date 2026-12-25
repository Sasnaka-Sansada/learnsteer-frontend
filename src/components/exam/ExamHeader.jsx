import { Clock, Pause, Play, X, Volume2, VolumeX, Flame, Check } from "lucide-react";
import ProgressTrack from "./ProgressTrack";
import { formatTime } from "../../utils/examHelpers";
import { focusRing, lift } from "../../styles/examTokens";

const TimerBadge = ({ timeLeft }) => (
  <div className="inline-flex shrink-0 items-center gap-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/10 px-2.5 sm:px-3 py-1.5 text-white font-heading font-extrabold text-[12px] sm:text-sm tabular-nums">
    <Clock className="w-4 h-4 text-sky-1 hidden sm:block" />
    <span>{formatTime(timeLeft)}</span>
  </div>
);

const StreakBadge = ({ streak }) => (
  <div
    key={streak}
    title="Correct answers in a row"
    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 sm:px-2.5 py-1.5 font-heading font-extrabold text-[12px] sm:text-sm anim-pop ${
      streak > 0 ? "bg-coral/15 border-coral/30 text-[#FFB25A]" : "bg-white/10 border-white/10 text-white/50"
    }`}
  >
    <Flame className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${streak > 0 ? "fill-[#FFB25A]" : ""}`} />
    <span>{streak}</span>
  </div>
);

const IconButton = ({ onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center text-white bg-white/12 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-full ${lift} ${focusRing}`}
  >
    {children}
  </button>
);

export default function ExamHeader({
  examTitle, handleEndExam, timeLeft, isPaused, setIsPaused,
  answeredCount, totalQuestions, answeredPercentage,
  streak, soundOn, setSoundOn,
}) {
  return (
    <header className="px-3 sm:px-4 md:px-6 pt-3 sm:pt-6 sticky top-0 z-40">
      <div className="md:max-w-6xl max-w-3xl mx-auto relative overflow-hidden rounded-2xl sm:rounded-[26px] bg-brand-ink text-white shadow-pill-lg p-3 sm:p-5">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-sky-2/20 via-sky-1/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-brand-navy/60 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-2.5 sm:gap-3">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-3">
            {/* Row 1 below lg: Close button + right controls */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 lg:contents">
              <button
                type="button"
                onClick={handleEndExam}
                aria-label="End exam"
                className={`w-8 h-8 min-[360px]:w-9 min-[360px]:h-9 sm:w-10 sm:h-10 shrink-0 lg:order-1 flex items-center justify-center text-white/70 hover:text-white bg-white/10 hover:bg-[#D9492F] border border-white/10 rounded-full transition-colors ${focusRing}`}
              >
                <X className="w-4 h-4" strokeWidth={3} />
              </button>

              <div className="flex-1 lg:hidden" />

              <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0 lg:order-5">
                <StreakBadge streak={streak} />
                <TimerBadge timeLeft={timeLeft} />

                <IconButton onClick={() => setSoundOn((v) => !v)} label={soundOn ? "Mute sounds" : "Unmute sounds"}>
                  {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </IconButton>
                <IconButton onClick={() => setIsPaused((v) => !v)} label={isPaused ? "Resume exam" : "Pause exam"}>
                  {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
                </IconButton>
              </div>
            </div>

            {/* Row 2 below lg: Answered count + quiz title */}
            <div className="flex items-center gap-2 min-w-0 lg:contents">
              <div className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-md rounded-full pl-1.5 pr-2.5 sm:pl-2 sm:pr-3.5 py-1 sm:py-1.5 border border-white/10 lg:order-2">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-white" strokeWidth={3} />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap">
                  {answeredCount} of {totalQuestions} answered
                </span>
              </div>

              {examTitle && (
                <span className="min-w-0 flex-1 text-[11px] sm:text-xs font-bold text-white/75 truncate text-right lg:text-left lg:max-w-[280px] lg:order-3">
                  {examTitle}
                </span>
              )}

              <div className="hidden lg:block lg:flex-1 lg:min-w-0 lg:order-4" />
            </div>
          </div>

          <ProgressTrack percentage={answeredPercentage} dark />
        </div>
      </div>
    </header>
  );
}
