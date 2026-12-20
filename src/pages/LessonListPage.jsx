import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import SidebarWidgets from "../components/SidebarWidgets";
import SideBarLayout from "../components/SideBarLayout";
import UnitCard from "../components/UnitCard";
import { api } from "../services/api";
import PageLoading from "../components/PageLoading";
// const describe = (name) =>
//   `Comprehensive lesson list for the G.C.E. A/L ${name} syllabus. Master each unit through structured video lessons, practical guides, and assessment modules.`;

// const defaultLessonPage = { title: "Biology", details: describe("Biology") };

function LessonListPage() {
  const { subjectId } = useParams();
  const [units, setUnits] = useState([]);
  const [defaultLessonPage, setDefaultLessonPage] = useState({});
  const [subject_progress, setSubject_progress] = useState({});
  const [islandRankGoal, setIslandRankGoal] = useState({});
  const [upcomingMock, setUpcomingMock] = useState({});
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    const fetchLessonList = async () => {
      try {
        const result = await api.lessonListSpecificSubject(subjectId);
        setUnits(result?.data?.units ?? []);
        setDefaultLessonPage({
          title: result?.data?.subject_title ?? "",
          details: result?.data?.subject_details ?? "",
        });
        setSubject_progress(result?.data?.subject_progress ?? {});
        setIslandRankGoal(result?.data?.island_rank_goal ?? {});
        setUpcomingMock(result?.data?.upcoming_mock ?? {});
      } catch (error) {
        console.error("LessonList fetching Error", error);
      } finally {
        setIsMounted(true);
      }
    };
    fetchLessonList();
  }, [subjectId]);

  const lessonPage = (() => {
    return defaultLessonPage;
  })();

  return (
    <SideBarLayout>
      <main className="main-content text-brand-ink px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-slate mb-4">
          <Link
            to="/dashboard"
            className="hover:text-sky-2 transition-colors"
          >
            Dashboard
          </Link>

          <ChevronRight size={12} />

          <Link
            to="/subjectlist"
            className="hover:text-sky-2 transition-colors"
          >
            My subjects
          </Link>

          <ChevronRight size={12} />

          <Link
            to={`/subjecthub/${subjectId}`}
            className="hover:text-sky-2 transition-colors"
          >
            {lessonPage.title}
          </Link>

          <ChevronRight size={12} />

          <span className="text-sky-2 font-bold">
            Lessons
          </span>
        </div>




        {!isMounted ? (
          <PageLoading
            message="Lesson List is Loading Please wait"
            className="h-screen"
          />
        ) : (
          <><div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="widgets-bar-container order-1 lg:order-2 lg:col-span-4 flex flex-col gap-6">
              <SidebarWidgets
                subject_progress={subject_progress}
                island_rank_goal={islandRankGoal}
                upcomingMock={upcomingMock}
              />
            </div>
            <div className="lesson-content-container order-2 lg:order-1 lg:col-span-8 flex flex-col gap-8">
              <div className="header">
                <h1
                  className="font-heading font-extrabold text-brand-ink leading-tight"
                  style={{ fontSize: 26, letterSpacing: "-0.02em" }}
                >
                  {lessonPage.title} units
                </h1>
                <p className="text-base font-medium leading-[1.6] text-brand-slate pt-2 max-w-[640px]">
                  {lessonPage.details}
                </p>
              </div>

              <div className="units-container flex flex-col gap-6">
                {units.map((unit) => (
                  <UnitCard
                    key={unit.id}
                    uniProgress={unit.progress_ratio}
                    uniName={unit.name}
                    uniNum={unit.id}
                    lessons={unit.lessons}
                    uniColor={unit.color}
                  />
                ))}
              </div>
            </div>
          </div>
          </>
        )}



      </main>
    </SideBarLayout>
  );
}

export default LessonListPage;
