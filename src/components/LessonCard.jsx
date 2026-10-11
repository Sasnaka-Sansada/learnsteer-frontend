import React from "react";
import ProgressBar from "./Widgets/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faCirclePlay } from "@fortawesome/free-regular-svg-icons";
import { faLock, faRotateRight } from "@fortawesome/free-solid-svg-icons";

function getIcon(stat) {
  if (stat === "Review")
    return <FontAwesomeIcon icon={faCircleCheck} size="xl" className="text-success-fg" />;
  if (stat === "Locked")
    return <FontAwesomeIcon icon={faLock} size="xl" className="text-brand-slate" />;
  if (stat === "Watch Again")
    return <FontAwesomeIcon icon={faRotateRight} size="xl" className="text-coral" />;
  return <FontAwesomeIcon icon={faCirclePlay} size="xl" className="text-sky-2" />;
}

function LessonCard({ lesNumber, lesName, lesDuration, lesType, lesStatus, lesStatText,progressPct }) {
  const locked = lesStatus === "Locked";
  const inProgress = progressPct !== null && progressPct !== "" && !isNaN(progressPct) && progressPct != 100 && progressPct != 0 ;

  return (
    <div
      className={`lesson-card w-full flex flex-col items-center justify-between p-4 gap-4 rounded-[13px] bg-canvas border border-[#C3C6D7] transition-colors duration-200 ${
        locked
          ? "opacity-60 pointer-events-none"
          : "hover:bg-brand-ink/[0.04] cursor-pointer"
      }`}
    >
      <div className="w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="lesson-icon w-9 flex justify-start items-center">
            {getIcon(lesStatText)}
          </div>
          <div className="lesson-text flex flex-col">
            <h3
              className={`text-base font-bold leading-6 tracking-[-0.01em] ${
                locked ? "text-brand-slate" : "text-brand-ink"
              }`}
            >
              Lesson {lesNumber}: {lesName}
            </h3>
            <p className="lesson-info flex items-center gap-1.5 text-xs font-medium text-brand-slate">
              <span>{lesDuration}</span>
              <span aria-hidden="true">·</span>
              <span>{lesType}</span>
            </p>
          </div>
        </div>

        <span
          className={`text-sm font-bold leading-5 whitespace-nowrap ${
            locked ? "text-brand-slate" : "text-sky-2"
          }`}
        >
          {lesStatText === "Locked" ? "Start" : lesStatText}
        </span>
      </div>

      {inProgress && (
        <div className="w-full">
          <ProgressBar progress={progressPct} />
        </div>
      )}
    </div>
  );
}

export default LessonCard;