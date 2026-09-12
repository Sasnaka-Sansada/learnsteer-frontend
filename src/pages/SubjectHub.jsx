import React, { useMemo } from "react";
// Subject Hub Page
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useLocation, useParams } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import { modules } from "../data/dummyData";
import { fallbackSubjects } from "../services/subjectService";
import { ChevronRight,
} from 'lucide-react';
function ModuleCard(
  { module, id },
  // { icon, title, desc, btntxt, url, color }
) {
  return (
    <div
      style={{ borderTopColor: module.color }}
      className="module-card rounded-sm p-4 sm:p-6 pt-4 border-t-4 flex flex-col justify-between h-full  bg-white shadow-pill-sm hover:shadow-pill-sm-hover  transition-shadow duration-200"
    >

      {/* Top Section: Icon & Title */}
      <div>
        {/* Icon Container */}
        <div className="icon-container mb-4">
          <div
            className="icon rounded-lg flex justify-center items-center h-12 w-12"
            style={{ backgroundColor: module.color + "26" }}
          >
            <FontAwesomeIcon
              icon={module.icon}
              size="xl"
              style={{ color: module.color }}
            />
          </div>
        </div>

        {/* Title */}
        <h3 className="module-title text-xl sm:text-2xl font-semibold text-brand-ink mb-3 leading-tight">
          {module.title}
        </h3>

        {/* Description */}
        <div className="content mb-6">
          <p className="module-desc text-sm sm:text-base font-normal text-brand-ink leading-relaxed">
            {module.desc}
          </p>
        </div>
      </div>
      {/* Button pinned to bottom */}
      <Link
        to={`/subjecthub/${id}/${module.url}`}
        className="module-action-link block w-full mt-auto"
      >
        <button
          style={{ backgroundColor: module.color }}
          className="module-action w-full text-white rounded-lg py-3 px-4 gap-2 font-bold text-sm leading-4 hover:opacity-90 transition-opacity shadow-pill-sm"
        >
          {module.btntxt}
        </button>
      </Link>
    </div>
  );
}

function HeaderCard({ subject }) {
  return (
    <div className="header-card w-full h-auto p-6 pt-11 rounded-xl bg-sky-2 bg-opacity-90 ">
      <div className="container  ">
        {/* label shows Stream ex: BIO Science STREAM */}
        <span
          className="label pb-1  pt-1 pl-3 pr-3 rounded-xl text-xs uppercase font-bold align-middle tracking-wider"
          style={{ backgroundColor: subject.color }}
        >
          {subject.stream}
        </span>

        {/* name show Subject ex: Biology  */}
        <h1 className="subject font-heading font-bold text-5xl align-middle leading-10 text-white pt-1 pb-2">
          {subject.name} Subject Hub
        </h1>

        {/* desc shows Description about subject ex:Master the complecity of living... */}
        <p className="description font-normal text-lg leading-7 align-middle text-white pb-[1px]">
          {/* {subject.desc} */}
        </p>
      </div>
    </div>
  );
}
function SubjectHub() {
  const location = useLocation();
  const { subjectId } = useParams();

  const subject = useMemo(() => {
    const stateSubject = location.state?.subject;

    if (stateSubject) {
      return stateSubject;
    }

    const matchedSubject = fallbackSubjects.find(
      (item) => item.id === subjectId,
    );

    if (matchedSubject) {
      return {
        ...matchedSubject,
        stream: matchedSubject.stream ?? "Science Stream",
      };
    }

    return {
      id: subjectId,
      name: subjectId ? subjectId.replace(/-/g, " ") : "Subject",
      stream: "Science Stream",
      color: "#0B56D2",
    };
  }, [location.state, subjectId]);

  return (
    <div className="w-full text-brand-navy">
      <SideBarLayout>
        {/* <SubjectHub
          Hname={Subject.name}
          Hlabel={Subject.label}
          Hdesc={Subject.desc}
          Himg={Subject.img}
        /> */}
        <div className="main-content-area w-full text-[16px]  flex flex-col gap-12">
           <div className="flex items-center gap-1.5 text-[12px] text-slate-400 font-medium mb-2">
                <span>Dashboard</span>
                <ChevronRight size={12} />
                <span >My Subjects</span>
                <ChevronRight size={12} />
                <span className="text-[#0B56D2] font-semibold">{subject.name}</span>
              </div>
          <div
            className="subject-header w-full rounded-xl"
            style={{ backgroundImage: `url(${modules.Himg})` }}
          >
            <HeaderCard
              subject={subject}
              // name={Subject.name}
              // label={Subject.label}
              // desc={Subject.desc}
              // color={Subject.color}
            />
          </div>
          <div className="module-cards-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
            {modules.map((module) => {
              return (
                <ModuleCard
                  key={module.id || module.title}
                  module={module}
                  // icon={module.icon}
                  // title={module.title}
                  // desc={module.desc}
                  // btntxt={module.btntxt}
                  id={subjectId}
                  // color={module.color}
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
