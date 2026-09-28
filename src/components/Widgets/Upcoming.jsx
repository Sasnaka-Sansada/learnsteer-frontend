import React from "react";
import { CalendarClock } from "lucide-react";

function Upcoming({ mockName, mockDetails, extraDetails }) {
  return (
    <div className="rounded-[26px] p-6 flex flex-col gap-4 bg-white border border-[#C3C6D7] drop-shadow">
      <div className="header flex items-center gap-3">
        <div className="icon w-10 h-10 rounded-[13px] bg-sky-2/15 flex items-center justify-center flex-shrink-0">
          <CalendarClock size={19} className="text-sky-2" />
        </div>
        <h4
          className="font-heading font-extrabold text-lg text-brand-ink"
          style={{ letterSpacing: "-0.02em" }}
        >
          Upcoming mock
        </h4>
      </div>

      <div className="upcoming-item rounded-[13px] border border-[#C3C6D7] p-4 bg-[#F3F3FE]">
        <span className="mock-name block font-bold text-base leading-6 text-brand-ink">
          {mockName}
        </span>
        {mockDetails && (
          <p className="mock-details text-xs font-medium leading-4 text-brand-slate mt-1">
            {mockDetails}
          </p>
        )}
      </div>

      {extraDetails && (
        <p className="item-details text-xs font-medium leading-5 text-brand-slate">
          {extraDetails}
        </p>
      )}
    </div>
  );
}

export default Upcoming;