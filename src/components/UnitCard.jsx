
import LessonCard from "./LessonCard";
import { Link, useParams } from "react-router-dom";
import { ChevronDown } from "lucide-react";

function UnitCard({
  uniNum,
  uniName,
  uniProgress,
  lessons = [],
  uniColor,
}) {
  const { subjectId } = useParams();

  return (
    <div className="text-brand-navy">
      <details
        className="group unit-card-container rounded-[26px] overflow-hidden border-l-[6px] shadow-md hover:shadow-lg transition-shadow duration-200"
        style={{ borderLeftColor: uniColor }}
      >
        <summary className="unit-card p-6 flex list-none cursor-pointer justify-between items-center bg-canvas">
          <div className="flex items-center gap-5">
            <div
              className="unit-number w-12 h-12 rounded-full flex items-center justify-center font-heading font-extrabold text-lg flex-shrink-0"
              style={{
                backgroundColor: uniColor + "26",
                color: uniColor,
              }}
            >
              {uniNum}
            </div>

            <div>
              <h2 className="unit-name text-[22px] font-extrabold tracking-[-0.02em] text-brand-ink leading-tight">
                {uniName}
              </h2>

              <p className="unit-progress text-[13px] font-semibold text-brand-slate mt-1">
                {uniProgress} lessons completed
              </p>
            </div>
          </div>

          <ChevronDown
            size={20}
            className="text-brand-slate transition-transform duration-200 group-open:rotate-180"
          />
        </summary>

        <div className="lesson-card-container p-6 pt-2 bg-success-bg">
          <div className="lesson-cards flex gap-3 flex-col">
            {lessons.length > 0 ? (
              lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/subjecthub/${subjectId}/lessonlist/lessonView/${lesson.id}`}
                >
                  <LessonCard
                    lesNumber={lesson.lesson_number}
                    lesName={lesson.title}
                    lesDuration={lesson.duration_min}
                    lesType={lesson.lesson_type}
                    lesStatus={lesson.status}
                    lesStatText={lesson.status_text}
                    progressPct={lesson.progress_pct}
                  />
                </Link>
              ))
            ) : (
              <p className="text-sm text-brand-slate text-center py-4">
                No lessons available for this unit.
              </p>
            )}
          </div>
        </div>
      </details>
    </div>
  );
}

export default UnitCard;
