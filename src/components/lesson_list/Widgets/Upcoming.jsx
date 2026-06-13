import React from "react";

function Upcoming({mockName,mockDetails,extraDetails}) {
  return (
    <div className="rounded-xl p-6 flex flex-col gap-4 bg-white border-[#C3C6D7] border-2 drop-shadow ">
      <div className="header flex gap-2"> 
          <div className="icon"></div>
          <h4>Upcoming Mock</h4>
         </div>
         <div className="upcoming-item rounded-lg border-2 border-[#C3C6D7] p-3 bg-[#F3F3FE]">
          <span className="mock-name font-bold text-base leading-6 align-middle text-[##0F172A]">
            {mockName}
          </span>
          <p className="mock-details font-normal text-xs leading-4 align-middle text-[#475569]">
            {mockDetails} 
          </p>
         </div>
         <div className="item-details ">
          <p className="text-xs font-normal leading-5 color-[#475569] align-middle">{extraDetails}</p>
         </div>
    </div>
  );
}
function Item(){
    return (
        <>
        <div className="item">
            
        </div>
        </>
    )
}

export default Upcoming;
