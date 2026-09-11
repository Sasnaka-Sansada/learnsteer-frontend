import React from "react";
import SidebarWidgets from "../components/SidebarWidgets";
import "../components/LessonListPage.css";
import { units } from "../data/dummyData";
import SideBarLayout from "../components/SideBarLayout";
import UnitCard from "../components/UnitCard";
const lesonPage = {
  title: "Biology",
  details: `Comprehensive lesson list for the G.C.E. A/L Biology syllabus. Master
each unit through structured video lessons, practical guides, and
assessment modules.`,
};
function LessonListPage() {
  return (
    <SideBarLayout>
      <main className="main-content text-brand-ink px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <div className="nav-breadcrumbs mb-6">
          <p className="text-sm">{`Dashboard > My Subjects > Biology Lessons`}</p>
        </div>

        {/* Main Layout Container */}
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Widgets (Appears top on mobile, right on desktop) */}
          <div className="widgets-bar-container order-1 lg:order-2 lg:col-span-4 flex flex-col gap-6">
            <SidebarWidgets />
          </div>

          {/* Lesson Content (Appears second on mobile, left on desktop) */}
          <div className="lesson-content-container order-2 lg:order-1 lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            <div className="header">
              <h3 className="text-2xl sm:text-title font-bold">
                {lesonPage.title} Units
              </h3>
              <p className="font-normal text-body text-base sm:text-lg leading-6 sm:leading-7 pt-2 pb-1">
                {lesonPage.details}
              </p>
            </div>

            <div className="units-container flex flex-col gap-4">
              {units.map((unit) => (
                <UnitCard
                  key={unit.id}
                  uniProgress={unit.uniProgress}
                  uniName={unit.name}
                  uniNum={unit.id}
                  lessons={unit.lessons}
                  uniColor={unit.color}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </SideBarLayout>
  );
}

export default LessonListPage;
