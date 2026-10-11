import React from "react";
import { Link } from "react-router-dom";
import CircularProgress from "./CircularProgress";

function ProgressCard({ lesTotal, lesComplete, lesTime }) {
  return (
    <div
      className="progress-card rounded-xl p-6 gap-4 border-[#C3C6D7] flex flex-col"
      style={{ boxShadow: "0 3px 2px 0 #00000008 " }}
    >
      <h4 className="font-normal text-lg leading-7 align-middle text-[#0F172A]">
        Subject Progress
      </h4>
      <div className="progress-container flex flex-col items-center">
        <div className="progress-round w-32 h-32">
          <CircularProgress
            progress={Math.round((lesComplete / lesTotal) * 100)}
            size={150}
            strokeWidth={14}
            color="#059669"
          />
        </div>
      </div>
      <div className="progress-items flex flex-col pt-2 pb-2 gap-4 w-full">
        <ProgressItem name="Total Lessons" value={lesTotal} />
        <ProgressItem name="Completed" value={lesComplete} color="green" />
        <ProgressItem name="Study Time" value={lesTime} />
      </div>
      <div>
        <DetailedStatViewButton text="View Detailed Stats" link="/progress" />
      </div>
    </div>
  );
}
function ProgressItem({ name, value }) {
  return (
    <>
      <div className="item flex justify-between ">
        <span>{name}</span>{" "}
        {name === "Completed" ? (
          <span style={{ color: "green" }} className="font-bold">
            {value}
          </span>
        ) : (
          <span>{value}</span>
        )}
      </div>
    </>
  );
}
function DetailedStatViewButton({ text, link }) {
  return (
    <Link
      to={typeof link === 'string' && link ? link : '/progress'}
      className="block rounded-lg border-2 pt-2 pb-2 text-center text-black border-[#004AC6] hover:bg-blue-50 transition-colors font-medium"
    >
      {text}
    </Link>
  );
}
export default ProgressCard;
