import React from "react";
import CircularProgress from "./CircularProgress";

function ProgressCard({ lesTotal = 0, lesComplete = 0, lesTime = "0h" }) {
  const percentage = lesTotal > 0 ? Math.round((lesComplete / lesTotal) * 100) : 0;

  return (
    <div
      className="progress-card w-full max-w-sm sm:max-w-md mx-auto rounded-xl p-4 sm:p-6 gap-4 sm:gap-6 border border-[#C3C6D7] flex flex-col bg-white"
      style={{ boxShadow: "0 3px 2px 0 #00000008" }}
    >
      <h4 className="font-semibold text-base sm:text-lg text-[#0F172A] text-center sm:text-left">
        Subject Progress
      </h4>

      {/* Centered responsive progress container */}
      <div className="progress-container flex items-center justify-center py-2">
        <div className="progress-round w-28 h-28 sm:w-36 sm:h-36 relative flex items-center justify-center">
          <CircularProgress
            progress={percentage}
            strokeWidth={12}
            color="#059669"
          />
        </div>
      </div>

      {/* Progress detail items */}
      <div className="progress-items flex flex-col gap-3 sm:gap-4 w-full py-1">
        <ProgressItem name="Total Lessons" value={lesTotal} />
        <ProgressItem name="Completed" value={lesComplete} isHighlighted={true} />
        <ProgressItem name="Study Time" value={lesTime} />
      </div>

      {/* Action button */}
      <div className="mt-auto pt-2">
        <DetailedStatViewButton text="View Detailed Stats" link="#" />
      </div>
    </div>
  );
}

function ProgressItem({ name, value, isHighlighted = false }) {
  return (
    <div className="item flex justify-between items-center text-sm sm:text-base border-b border-slate-100 pb-2 last:border-b-0">
      <span className="text-slate-600 font-medium">{name}</span>
      <span className={isHighlighted ? "text-emerald-600 font-bold" : "text-slate-900 font-semibold"}>
        {value}
      </span>
    </div>
  );
}

function DetailedStatViewButton({ text, link = "#" }) {
  return (
    <a
      href={link}
      className="block w-full rounded-lg border-2 py-2.5 px-4 text-center text-sm sm:text-base font-semibold text-[#004AC6] border-[#004AC6] hover:bg-[#004AC6] hover:text-white transition-colors duration-150 active:scale-[0.99]"
    >
      {text}
    </a>
  );
}

export default ProgressCard;