import React from "react";

function LessonCard({ lesNumber, lesName,lesDuration,lesType,link,lesStatus }) {
  return (
    <div className="lesson-card w-full h-auto flex items-center justify-between p-4 rounded-lg " style={{border: "1px solid #C3C6D7" }}>
      <div className="container flex  gap-4">
        <div className="lesson-icon"></div>
        <div className="lesson-text flex flex-col ">
          <h3 className="text-base align-middle text-[#0F172A] font-mediumn leading-6 ">
            Lesson {lesNumber}: {lesName}
          </h3>
          <p className="lesson-info flex font-normal text-xs align-middle text-[#475569]">
            <span className="duration">{lesDuration}</span> 
            <span>.</span>
            <span className="lesson-type">{lesType}</span>
          </p>
        </div>
      </div>
      <div className="button align-middle text-right flex min-w-20 w-44  ">
        <a href={{link}} className="w-full text-sm font-medium  leading-5    text-[#004AC6]"><span>{lesStatus == "Locked"? "Start": lesStatus}</span></a>
      </div>
    </div>
  );
}

export default LessonCard;
