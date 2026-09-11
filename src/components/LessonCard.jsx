import React from "react";
import ProgressBar from "./Widgets/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCirclePlay,
} from "@fortawesome/free-regular-svg-icons";
import { faLock, faRotateRight } from "@fortawesome/free-solid-svg-icons";

function getIcon(stat) {
  if (stat == "Review")
    return (
      <FontAwesomeIcon
        icon={faCircleCheck}
        size="xl"
        className="text-success-fg"
      />
    );

  if (stat == "Locked")
    return (
      <FontAwesomeIcon icon={faLock} size="xl" className="text-brand-slate" />
    );

  if (stat == "Watch Again")
    return (
      <FontAwesomeIcon icon={faRotateRight} size="xl" className="text-coral" />
    );

  return (
    <FontAwesomeIcon icon={faCirclePlay} size="xl" className="text-sky-2" />
  );
}
function LessonCard({
  lesNumber,
  lesName,
  lesDuration,
  lesType,
  link,
  lesStatus,
  lesStatText,
}) {
  const colors = {
    h3Color: "#13243A",
    lesInfoColor: "#475569",
    linkColor: "#1E78C8",
  };
  if (lesStatus === "Locked") {
    let x = "#5A6B80";
    colors.h3Color = x;
    colors.lesInfoColor = x;
    colors.linkColor = x;
  }
  return (
    <div
      className={`lesson-card w-full flex flex-col items-center justify-between p-4 gap-4 rounded-sm bg-canvas ${
        lesStatus === "Locked"
          ? "opacity-60 pointer-events-none"
          : "hover:bg-slate-100 cursor-pointer"
      }`}
      style={{ border: "1px solid #C3C6D7" }}
    >
      <div className="content w-full h-auto flex items-center justify-between  ">
        <div className="container flex  gap-4">
          <div className="lesson-icon  w-9 flex justify-start items-center ">
            {getIcon(lesStatus)}
          </div>
          <div className="lesson-text flex flex-col ">
            <h3
              className="text-base align-middle  font-mediumn leading-6 "
              style={{ color: colors.h3Color }}
            >
              Lesson {lesNumber}: {lesName}
            </h3>
            <p
              className="lesson-info flex font-normal text-xs align-middle "
              style={{ color: colors.lesInfoColor }}
            >
              <span className="duration">{lesDuration}</span>
              <span>.</span>
              <span className="lesson-type">{lesType}</span>
            </p>
          </div>
        </div>
        <div className="button align-middle text-right flex min-w-20 w-44  ">
          <a
            href={{ link }}
            className="w-full text-sm font-semibold leading-5 ]"
            style={{ color: colors.linkColor }}
          >
            <span>{lesStatText == "Locked" ? "Start" : lesStatText}</span>
          </a>
        </div>
      </div>

      {isNaN(lesStatus) ? (
        ""
      ) : (
        <div className=" w-full">
          {" "}
          <ProgressBar progress={lesStatus} />{" "}
        </div>
      )}
    </div>
  );
}

export default LessonCard;
