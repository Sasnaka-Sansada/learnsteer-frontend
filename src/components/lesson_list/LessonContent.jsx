import React from "react";
import UnitCard from "./UnitCard";

function LessonContent({ title, details,units }) {
  return (
    <>
      <div className="header">
        <h3 className="text-base leading-6 font-normal text-[#0F172A]"> {title}  Units </h3>
        <p className="font-normal text-lg leading-7 align-middle text-[#475569] pb-1">{details}</p>
      </div>
      <div className="units-container flex flex-col gap-4">
        {
          units.map(unit =>   <UnitCard uniProgress={unit.uniProgress} uniName={unit.name} uniNum={unit.id} lessons={unit.lessons} uniColor={unit.color} ></UnitCard> )
        }
      
      </div>
    </>
  );
}

export default LessonContent;
