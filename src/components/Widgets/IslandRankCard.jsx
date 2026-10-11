import React from "react";
import { Trophy } from "lucide-react";

function IslandRankCard({ title = "Island rank goal", description }) {
  return (
    <div className="relative rounded-[26px] p-6 bg-brand-ink overflow-hidden drop-shadow-md">
      <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/[0.04] rounded-full" />
      <div className="relative flex flex-col gap-3">
        <div className="icon w-10 h-10 rounded-[13px] bg-white/[0.08] flex items-center justify-center">
          <Trophy size={19} className="text-white" />
        </div>
        <h4
          className="font-heading font-extrabold text-[22px] leading-tight text-white"
          style={{ letterSpacing: "-0.02em" }}
        >
          {title}
        </h4>
        {description && (
          <p className="text-[15px] font-medium leading-[1.6] text-white/75">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default IslandRankCard;