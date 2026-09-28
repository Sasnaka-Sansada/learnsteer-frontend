import React from "react";
import { Link } from "react-router-dom";
import CircularProgress from "./CircularProgress";

function ProgressCard({ lesTotal = 0, lesComplete = 0, lesTime = "0h", color = "#1E78C8" }) {
  const percentage = lesTotal > 0 ? Math.round((lesComplete / lesTotal) * 100) : 0;

  return (
    <div
      className="progress-card w-full max-w-sm sm:max-w-md mx-auto rounded-[26px] p-5 sm:p-6 gap-5 sm:gap-6 border border-[#C3C6D7] flex flex-col bg-white"
      style={{ boxShadow: "0 3px 2px 0 #00000008" }}
    >
      <h4
        className="font-heading font-extrabold text-lg text-brand-ink text-center sm:text-left"
        style={{ letterSpacing: "-0.02em" }}
      >
        Subject progress
      </h4>

      <div className="progress-container flex items-center justify-center py-2">
        <CircularProgress
          progress={percentage}
          size={136}
          strokeWidth={12}
          color={color}
          label="Subject completion"
        />
      </div>

      <div className="progress-items flex flex-col gap-3 w-full">
        <ProgressItem name="Total lessons" value={lesTotal} />
        <ProgressItem name="Completed" value={lesComplete} isHighlighted />
        <ProgressItem name="Study time" value={lesTime} />
      </div>

      <div className="mt-auto pt-2">
        <DetailedStatViewButton text="View detailed stats" link="#" />
      </div>
    </div>
  );
}

function ProgressItem({ name, value, isHighlighted = false }) {
  return (
    <div className="item flex justify-between items-center text-sm border-b border-[#EEF1F5] pb-2 last:border-b-0 last:pb-0">
      <span className="text-brand-slate font-medium">{name}</span>
      <span className={isHighlighted ? "text-success-fg font-bold" : "text-brand-ink font-bold"}>
        {value}
      </span>
    </div>
  );
}

function DetailedStatViewButton({ text, link = "#" }) {
  return (
    <Link
      to={link}
      className="block w-full rounded-full border-2 border-brand-ink py-2.5 px-4 text-center text-sm font-bold text-brand-ink hover:bg-brand-ink hover:text-white transition-colors duration-150"
    >
      {text}
    </Link>
  );
}

export default ProgressCard;