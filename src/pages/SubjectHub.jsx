import React from "react";
// Subject Hub Page
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import SideBarLayout from "../components/SideBarLayout";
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
function HeaderCard({ name, label, desc, color }) {
  return (
    <div className="header-card w-full h-auto p-6 pt-11 rounded-xl bg-sky-2 bg-opacity-90 ">
      <div className="container  ">
        {/* label shows Stream ex: BIO Science STREAM */}
        <span
          className="label pb-1  pt-1 pl-3 pr-3 rounded-xl text-xs uppercase font-bold align-middle tracking-wider"
          style={{ backgroundColor: color }}
        >
          {label}
        </span>

        {/* name show Subject ex: Biology  */}
        <h1 className="subject font-heading font-bold text-5xl align-middle leading-10 text-white pt-1 pb-2">
          {name} Subject Hub
        </h1>

        {/* desc shows Description about subject ex:Master the complecity of living... */}
        <p className="description font-normal text-lg leading-7 align-middle text-white pb-[1px]">
          {desc}
        </p>
      </div>
    </div>
  );
}


function ModuleCard({icon,title,desc,btntxt,url,color}) {
  console.log(color)
  return (
   <div 
  style={{ borderTopColor: color }} 
  className="module-card rounded-sm p-4 sm:p-6 pt-4 border-t-4 flex flex-col justify-between h-full  bg-white shadow-pill-sm hover:shadow-pill-sm-hover  transition-shadow duration-200"
>
  {/* Top Section: Icon & Title */}
  <div>
    {/* Icon Container */}
    <div className="icon-container mb-4">
      <div 
        className="icon rounded-lg flex justify-center items-center h-12 w-12" 
        style={{ backgroundColor: color + "26" }}
      >
        <FontAwesomeIcon icon={icon} size="xl" style={{ color }} />
      </div>
    </div>

    {/* Title */}
    <h3 className="module-title text-xl sm:text-2xl font-semibold text-brand-ink mb-3 leading-tight">
      {title}
    </h3>

    {/* Description */}
    <div className="content mb-6">
      <p className="module-desc text-sm sm:text-base font-normal text-brand-ink leading-relaxed">
        {desc}
      </p>
    </div>
  </div>

  {/* Button pinned to bottom */}
  <Link to={url} className="module-action-link block w-full mt-auto">
    <button 
      style={{ backgroundColor: color }} 
      className="module-action w-full text-white rounded-lg py-3 px-4 gap-2 font-bold text-sm leading-4 hover:opacity-90 transition-opacity shadow-pill-sm"
    >
      {btntxt}
    </button>
  </Link>
</div>
  )
}
export default SubjectHub;
