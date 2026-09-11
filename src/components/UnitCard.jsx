import React, { useState } from "react";
import LessonCard from "./LessonCard";
import { Link } from 'react-router-dom';
function UnitCard({ uniNum, uniName, uniProgress,lessons,uniColor }) {
  // const [openD,setOpenD] = useState(true)
  return (
    <div className="text-brand-navy">
      <details className="unit-card-container rounded-sm overflow-hidden border-l-[6px]  shadow-md hover:shadow-lg" style={{borderLeftColor:`${uniColor}`}} open >
        <summary className="unit-card p-6 flex  list-none cursor-pointer justify-between items-center align-middle bg-canvas ">
          <div className="content flex gap-6">
            <div className="unit-number w-12 h-12 rounded-full align-middle text-center text-title justify-center flex  gap-5 items-center " style={{backgroundColor:"#6CF8BB"}}>{uniNum}</div>
                <div className="content">
                  <h2 className="unit-name"> {uniName} </h2>
                  <p className="unit-progres">{uniProgress} Lessons Completed</p>
                </div>
          </div>
          <div className="expand-btn"></div>
        </summary>
        <div className="lesson-card-container p-6 pt-2 bg-success-bg">
            <Link to="/lessonview" className="lesson-card-link">
                <div className="lesson-cards flex gap-3 flex-col ">
                        {lessons.map((lesson) => (
              <LessonCard
                lesNumber={lesson.number}
                lesName={lesson.name}
                lesDuration={lesson.duration}
                lesType={lesson.type}
                lesStatus = {lesson.status}
                lesStatText = {lesson.lesStatText}
              />
            ))}
              </div>
            </Link>
        </div>
      </details>
    </div>
  );
}

export default UnitCard;
