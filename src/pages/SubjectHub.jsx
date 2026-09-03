import React from "react";
// Subject Hub Page

import SideBarLayout from "../components/SideBarLayout";

import HeaderCard from "../components/HeaderCard";
import ModuleCard from "../components/ModuleCard";
import { modules, Subject } from "../data/dummyData";
function SubjectHub() {
  return (
    <div className="w-full text-brand-navy">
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
              color={Subject.color}
            />
          </div>
          <div className="module-cards-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
            {modules.map((module) => {
              return (
                <ModuleCard
                  key={module.id || module.title}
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
