import React from "react";
import HeaderCard from "./HeaderCard";
import ModuleCard from "./ModuleCard";
import "./SubjectHub.css";
import { modules } from "./dummyData";

// Reusable Componet for each Subject Hub Pages

// full page of Subject hub 
function SubjectHub(props) {
  return (
    <>
    {/* Container of Subject Hub */}
      <div className="main-content-area w-full text-[16px] p-12 flex flex-col gap-12">
        <div className="subject-header w-full rounded-xl" style={{backgroundImage: `url(${props.Himg})`}}>
          <HeaderCard
            name={props.Hname}
            label={props.Hlabel}
            desc={props.Hdesc}
          />
        </div>
        <div className="module-cards-grid grid grid-cols-3 grid-rows-2 gap-6">
          {modules.map((module) => {
            return (
              <ModuleCard
                icon={module.icon}
                title={module.title}
                desc={module.desc}
                btntxt={module.btntxt}
                url={module.url}
                color={module.color}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default SubjectHub;
