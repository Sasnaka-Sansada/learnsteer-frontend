import React from "react";
import { Link } from "react-router-dom";
import ProgressBar from "./Widgets/ProgressBar";

function LessonCard({
  lesNumber,
  lesName,
  lesDuration,
  lesType,
  link,
  lesStatus,
  lesStatText,
}) {
  const colors ={ h3Color : '#0F172A',lesInfoColor : '#475569',linkColor: '#004AC6'};
  if(lesStatus === 'Locked'){
    colors.h3Color = "#0F172A"
    colors.lesInfoColor = "#475569"
    colors.linkColor = "#737686"
  }
  return (
    <div
      className="lesson-card w-full h-auto flex flex-col items-center justify-between p-4 gap-4 rounded-lg "
      style={{ border: "1px solid #C3C6D7" }}
    >
      <div className="content w-full h-auto flex items-center justify-between  ">
        <div className="container flex  gap-4">
          <div className="lesson-icon  w-2"></div>
          <div className="lesson-text flex flex-col ">
            <h3 className="text-base align-middle  font-mediumn leading-6 " style={{color : colors.h3Color}}>
              Lesson {lesNumber}: {lesName}
            </h3>
            <p className="lesson-info flex font-normal text-xs align-middle " style={{color: colors.lesInfoColor}}>
              <span className="duration">{lesDuration}</span>
              <span>.</span>
              <span className="lesson-type">{lesType}</span>
            </p>
            
          </div>
        </div>
        <div className="button align-middle text-right flex min-w-20 w-44  ">
          <Link
            to={typeof link === 'string' && link ? link : '/lessonview'}
            className="w-full text-sm font-medium  leading-5" style={{color: colors.linkColor}}
          >
            <span>{lesStatText === "Locked" ? "Start" : lesStatText}</span>
          </Link>
          
        </div>
        
      </div>
      
        {isNaN(lesStatus) ? "" :<div className=" w-full"> <ProgressBar progress={lesStatus} /> </div>}
     
    </div>
  );
}

export default LessonCard;
