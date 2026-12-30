import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Search } from "lucide-react";
function ExamBrowser({
  filteredQuizzes,
  QUIZZES_PER_PAGE,
  quizStartIndex,
  showingEnd,
  quizSearch,
  setQuizSearch,
  setQuizPageInUrl,
  paginatedQuizzes,
  totalQuizPages,
  safeQuizPage,
  handleQuizPageChange,
  pageNumbers,
}) {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-4xl mx-auto py-4 sm:py-6 flex flex-col gap-6 animate-modal-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight">
            Available MCQ Exams
          </h1>
          <p className="text-xs sm:text-sm text-brand-slate mt-1">
            Choose an exam below when you are ready to begin.
            {filteredQuizzes.length > QUIZZES_PER_PAGE && (
              <span className="ml-1.5 font-semibold text-brand-ink/80">
                (Showing {quizStartIndex + 1}–{showingEnd} of{" "}
                {filteredQuizzes.length})
              </span>
            )}
          </p>
        </div>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 text-xs font-bold text-brand-ink transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </Link>
      </div>

      <div className="relative w-full">
        <Search
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate pointer-events-none"
        />
        <input
          type="search"
          value={quizSearch}
          onChange={(event) => {
            setQuizSearch(event.target.value);
            setQuizPageInUrl(1, { replace: true });
          }}
          placeholder="Search exams"
          aria-label="Search exams by title, description, medium or ID"
          className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#E2E8F0] bg-white text-sm text-brand-ink placeholder:text-brand-slate/70 outline-none transition focus:border-sky-2 focus:ring-2 focus:ring-sky-2"
        />
      </div>

      {filteredQuizzes.length === 0 && (
        <div
          role="status"
          className="bg-white border border-dashed border-[#C3C6D7] rounded-2xl px-5 py-12 text-center"
        >
          <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center">
            <Search size={19} className="text-brand-slate" />
          </div>
          <h2 className="font-heading text-base font-extrabold text-brand-ink">
            No quizzes found
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-brand-slate">
            We looked at the title, description, medium and ID of each exam. Try
            a different word.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedQuizzes.map((q, idx) => {
          const qId = q.id ?? q.quiz_id;
          return (
            <div
              key={qId}
              style={{ animationDelay: `${Math.min(idx * 55, 330)}ms` }}
              className="group animate-modal-in bg-white border border-[#E2E8F0] hover:border-sky-2/60 rounded-2xl p-5 shadow-pill-sm hover:shadow-md hover:-translate-y-1 flex flex-col justify-between gap-4 transition-all duration-300 ease-out"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  {q.medium && (
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-1/15 text-sky-deep text-[11px] font-bold transition-colors duration-200 group-hover:bg-sky-1/25">
                      {q.medium}
                    </span>
                  )}
                  {q.duration_min > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-brand-slate text-[11px] font-bold">
                      <Clock size={12} />
                      {q.duration_min} min
                    </span>
                  )}
                </div>
                <h2 className="font-heading text-base sm:text-lg font-extrabold text-brand-ink group-hover:text-sky-deep leading-snug transition-colors duration-200">
                  {q.title || `Quiz #${qId}`}
                </h2>
                {q.description && (
                  <p className="mt-1.5 text-xs sm:text-[13px] text-brand-slate leading-relaxed line-clamp-2">
                    {q.description}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate">
                  <BookOpen
                    size={13}
                    className="text-sky-2 transition-transform duration-300 group-hover:scale-110"
                  />
                  MCQ Practice
                </span>
                <div className="relative group/btn inline-block">
                  <div
                    role="tooltip"
                    className="pointer-events-none opacity-0 translate-y-1 group-hover/btn:opacity-100 group-hover/btn:translate-y-0 transition-all duration-200 absolute bottom-full right-0 mb-2 whitespace-nowrap px-2.5 py-1.5 rounded-lg bg-brand-ink text-white text-[11px] font-semibold shadow-lg flex items-center gap-1.5 z-20"
                  >
                    <span className="relative flex h-2 w-2 flex-shrink-0">
                      <span
                        className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${Number(q.active_students ?? q.live_count ?? 0) > 0 ? "animate-ping bg-emerald-400" : "bg-slate-400"}`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2 w-2 ${Number(q.active_students ?? q.live_count ?? 0) > 0 ? "bg-emerald-400" : "bg-slate-400"}`}
                      />
                    </span>
                    <span>
                      {(() => {
                        const activeCount = Number(
                          q.active_students ?? q.live_count ?? 0,
                        );
                        if (activeCount <= 0)
                          return "No students in exam room right now";
                        return `${activeCount} ${activeCount === 1 ? "student" : "students"} currently trying`;
                      })()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/mcq-exam/${qId}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-ink hover:bg-sky-deep text-white text-xs font-bold transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  >
                    <span>Start Exam</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {totalQuizPages > 1 && (
        <nav
          aria-label="Available exams pagination"
          className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100"
        >
          <span className="text-xs font-semibold text-brand-slate">
            Page {safeQuizPage} of {totalQuizPages}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleQuizPageChange(safeQuizPage - 1)}
              disabled={safeQuizPage === 1}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-bold text-brand-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowLeft size={13} />
              <span>Prev</span>
            </button>

            {pageNumbers.map((item) =>
              typeof item === "string" ? (
                <span
                  key={item}
                  className="px-1.5 text-xs font-bold text-brand-slate"
                >
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleQuizPageChange(item)}
                  aria-current={item === safeQuizPage ? "page" : undefined}
                  className={`min-w-[32px] h-8 px-2.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    item === safeQuizPage
                      ? "bg-brand-ink text-white shadow-2xs"
                      : "bg-white border border-[#E2E8F0] text-brand-slate hover:text-brand-ink hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => handleQuizPageChange(safeQuizPage + 1)}
              disabled={safeQuizPage === totalQuizPages}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-bold text-brand-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

export default ExamBrowser;
