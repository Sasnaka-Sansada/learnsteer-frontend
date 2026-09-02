import React from "react";
// Subject Hub Page

import SideBarLayout from "../components/SideBarLayout";

import HeaderCard from "../components/subject_hubs/HeaderCard";
import ModuleCard from "../components/subject_hubs/ModuleCard";
import "../components/subject_hubs/SubjectHub.css";
import { modules,Subject } from "../components/subject_hubs/dummyData";
function SubjectHub() {
  return (
    <div className="w-full">
      <SideBarLayout>
        {/* <SubjectHub
          Hname={Subject.name}
          Hlabel={Subject.label}
          Hdesc={Subject.desc}
          Himg={Subject.img}
        /> */}
        <div className="main-content-area w-full text-[16px] p-12 flex flex-col gap-12">
          <div
            className="subject-header w-full rounded-xl"
            style={{ backgroundImage: `url(${modules.Himg})` }}
          >
            <HeaderCard
              name={Subject.name}
              label={Subject.label}
              desc={Subject.desc}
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
      </SideBarLayout>
    </div>
  );
}

export default SubjectHub;
