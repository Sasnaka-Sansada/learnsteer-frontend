import React, { useMemo } from "react";
// Subject Hub Page
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useLocation, useParams } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import { modules } from "../data/dummyData";

import { ChevronRight } from "lucide-react";
function ModuleCard({ module, id }) {
  return (
    <div
      style={{ borderTopColor: module.color }}
      className="module-card rounded-[26px] p-6 pt-6 border-t-4 flex flex-col justify-between h-full bg-white shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 transition-all duration-200"
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <div
            className="icon rounded-[13px] flex justify-center items-center h-12 w-12"
            style={{ backgroundColor: module.color + "26" }}
          >
            <FontAwesomeIcon icon={module.icon} size="lg" style={{ color: module.color }} />
          </div>
          {module.isNew && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-[#B05E12]">
              <span className="w-1.5 h-1.5 rounded-full bg-coral animate-soft-pulse" />
              New
            </span>
          )}
        </div>

        <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-brand-ink mb-2.5 leading-tight">
          {module.title}
        </h3>

        <p className="text-[15px] font-medium text-brand-slate leading-relaxed mb-5">
          {module.desc}
        </p>
      </div>

      <Link to={`/subjecthub/${id}/${module.url}`} className="block w-full mt-auto">
        <button className="w-full bg-brand-ink text-white rounded-full py-3 px-4 font-bold text-sm shadow-pill-sm hover:opacity-90 transition-opacity">
          {module.btntxt}
        </button>
      </Link>
    </div>
  );
}
function HeaderCard({ subject }) {
  const hasProgress =
    typeof subject.completedModules === "number" && subject.totalModules;

  return (
    <div
      className="header-card w-full p-8 pt-10 rounded-[26px] bg-brand-ink bg-cover bg-center relative overflow-hidden"
      style={
        subject.img ? { backgroundImage: `url(${subject.img})` } : undefined
      }
    >
      {subject.img && <div className="absolute inset-0 bg-brand-ink/85" />}
      <div className="relative">
        {hasProgress && (
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full pl-1.5 pr-4 py-1.5 mb-4">
            <div className="flex -space-x-1.5">
              {[...Array(Math.min(3, subject.completedModules))].map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-5 rounded-full border-2 border-brand-ink flex items-center justify-center"
                  style={{ backgroundColor: subject.color }}
                >
                  <Check size={11} className="text-white" />
                </div>
              ))}
            </div>
            <span className="text-xs font-semibold text-white">
              {subject.completedModules} of {subject.totalModules} modules
              complete
            </span>
          </div>
        )}

        <span
          className="inline-block rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-white mb-3.5"
          style={{ backgroundColor: subject.color }}
        >
          {subject.stream}
        </span>

        <h1
          className="font-heading font-extrabold mb-2.5"
          style={{
            letterSpacing: "-0.03em",
            lineHeight: 1.02,
            fontSize: "clamp(32px, 5.4vw, 44px)",
          }}
        >
          <span className="text-white">{subject.name}</span>
          <br />
          <span style={{ color: subject.color }}>Subject hub</span>
        </h1>

        <p className="text-base font-medium leading-[1.6] text-white/75 max-w-[480px] mb-6">
          {subject.desc}
        </p>

        {subject.nextModuleUrl && (
          <Link to={subject.nextModuleUrl}>
            <button className="inline-flex items-center gap-2 bg-white text-brand-ink rounded-full py-3 px-6 font-bold text-sm shadow-pill-lg hover:shadow-pill-lg-hover hover:-translate-y-0.5 transition-all">
              Continue learning
              <ArrowUpRight size={16} />
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}
function SubjectHub() {
  const location = useLocation();
  const { subjectId } = useParams();

  const subject = useMemo(() => {
    const stateSubject = location.state?.subject;
    if (stateSubject) return stateSubject;

    /*const matchedSubject = fallbackSubjects.find((item) => item.id === subjectId);
    if (matchedSubject) {
      return { ...matchedSubject, stream: matchedSubject.stream ?? "Science Stream" };
    }*/

    return {
      id: subjectId,
      name: subjectId ? subjectId.replace(/-/g, " ") : "Subject",
      stream: "Science Stream",
      color: "#1E78C8",
    };
  }, [location.state, subjectId]);

  return (
    <div className="w-full text-brand-navy">
      <SideBarLayout>
        <div className="main-content-area w-full text-base flex flex-col gap-12">
          <div className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-slate mb-2">
            <Link
              to="/dashboard"
              className="hover:text-sky-2 transition-colors"
            >
              Dashboard
            </Link>
            <ChevronRight size={12} />
            <span>My subjects</span>
            <ChevronRight size={12} />
            <span className="text-sky-2 font-bold">{subject.name}</span>
          </div>

          <HeaderCard subject={subject} />

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-brand-slate mb-4">
              Modules
            </p>
            <div className="module-cards-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {modules.map((module) => (
                <ModuleCard key={module.id || module.title} module={module} id={subjectId} />
              ))}
            </div>
          </div>
        </div>
      </SideBarLayout>
    </div>
  );
}
export default SubjectHub;
