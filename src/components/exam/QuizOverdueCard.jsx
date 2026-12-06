import React, { useState, useEffect } from "react";
import LottiePlayer from "../LottiePlayer";
import eduLottie from "../../assets/lottie/edu.json";

const ONE_HOUR_SECONDS = 3600;

const QuizOverdueCard = ({ onRetry, onBack }) => {
  const [secondsLeft, setSecondsLeft] = useState(ONE_HOUR_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft > 0]);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white rounded-[26px] border border-[#C3C6D7]/70 shadow-modal overflow-hidden p-6 sm:p-12 text-center relative animate-modal-in">
        {/* Ambient Background Decorative Glow */}
        <div
          className="absolute -top-20 -right-20 w-72 h-72 bg-sky-1/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-20 w-72 h-72 bg-coral/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Lottie Animation Display */}
          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-0 bg-gradient-to-tr from-sky-1/20 via-transparent to-coral/15 rounded-full blur-2xl transform scale-110"
              aria-hidden="true"
            />
            <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
              <LottiePlayer
                animationData={eduLottie}
                className="w-full h-full object-contain"
                loop={true}
                autoplay={true}
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-brand-ink tracking-tight font-heading mt-4 max-w-xl leading-tight">
            Next Quiz{" "}
            <span className="text-sky-2 block sm:inline">
              Launches in 1 hr
            </span>
          </h1>

          {/* Subtitle Description */}
          <p className="mt-3 text-sm sm:text-base text-brand-slate max-w-lg leading-relaxed font-normal">
            All of our quizzes are overdue at the moment. Our next G.C.E. A/L quiz is being prepared and will launch shortly. Check back soon!
          </p>

          {/* Countdown Timer */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4" aria-live="polite">
            {[
              { label: "Hours", value: hours },
              { label: "Minutes", value: minutes },
              { label: "Seconds", value: seconds },
            ].map((unit, idx) => (
              <React.Fragment key={unit.label}>
                <div className="flex flex-col items-center min-w-[68px] sm:min-w-[80px] px-3 py-2.5 rounded-2xl bg-[#F8FAFC] border border-[#C3C6D7]/70 shadow-sm">
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-ink tabular-nums leading-none">
                    {unit.value}
                  </span>
                  <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-brand-slate">
                    {unit.label}
                  </span>
                </div>
                {idx < 2 && (
                  <span className="font-heading text-xl sm:text-2xl font-extrabold text-sky-2 -mt-4">
                    :
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="px-5 py-2.5 rounded-full bg-brand-ink text-white text-sm font-bold cursor-pointer hover:opacity-90 transition-opacity"
              >
                Check Again
              </button>
            )}
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="px-5 py-2.5 rounded-full bg-[#F8FAFC] border border-[#C3C6D7] text-brand-ink text-sm font-bold cursor-pointer hover:bg-[#EEF2F7] transition-colors"
              >
                Go Back
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizOverdueCard;
