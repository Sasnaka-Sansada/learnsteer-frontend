import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Trophy,
  RefreshCw,
} from "lucide-react";
import { api } from "../services/api";

const MockExamSchedullingPage = () => {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'mock'

  const loadExams = useCallback(async (force = false) => {
    try {
      setLoading(true);
      setError("");
      const res = await api.getQuizzes({ force });
      const list = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.quizzes)
        ? res.quizzes
        : Array.isArray(res?.data?.quizzes)
        ? res.data.quizzes
        : [];
      setQuizzes(list);
    } catch (err) {
      setError(err?.message || "Could not load mock exams.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExams(false);
  }, [loadExams]);

  const mockOnly = quizzes.filter((q) => q.is_mock);
  const visibleExams = filter === "mock" ? mockOnly : quizzes;

  return (
    <div className="w-full text-brand-navy flex flex-col gap-6 animate-modal-in pb-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-brand-slate">
        <Link to="/dashboard" className="hover:text-sky-2 transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={12} />
        <span className="text-sky-2 font-bold">Mock Exams</span>
      </div>

      {/* Clean Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-pill-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-sky-1/15 text-sky-2 flex items-center justify-center flex-shrink-0">
            <CalendarDays size={22} />
          </div>
          <div>
            <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-brand-ink tracking-tight">
              Mock Exams
            </h1>
            <p className="text-xs sm:text-sm text-brand-slate mt-0.5">
              Timed A/L practice exams to benchmark your island rank and exam readiness.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/progress"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 text-xs font-bold text-brand-ink transition-colors"
          >
            <Trophy size={14} className="text-amber-500" />
            Leaderboard
          </Link>
          <button
            type="button"
            onClick={() => loadExams(true)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 text-xs font-bold text-brand-ink transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-slate-100 border border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-brand-ink text-white"
                : "text-brand-slate hover:text-brand-ink"
            }`}
          >
            All Exams ({quizzes.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("mock")}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              filter === "mock"
                ? "bg-brand-ink text-white"
                : "text-brand-slate hover:text-brand-ink"
            }`}
          >
            Mock Papers ({mockOnly.length})
          </button>
        </div>

        <Link
          to="/mcq-exam"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-2 hover:text-sky-deep transition-colors"
        >
          Open MCQ Exam Room
          <ArrowRight size={13} />
        </Link>
      </div>

      {error && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
          {error}
        </div>
      )}

      {/* Exam Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-5 animate-pulse space-y-3"
            >
              <div className="h-4 w-20 rounded bg-slate-200" />
              <div className="h-5 w-44 rounded bg-slate-200" />
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-9 w-28 rounded-full bg-slate-200 mt-4" />
            </div>
          ))}
        </div>
      ) : visibleExams.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 text-center">
          <BookOpen className="w-9 h-9 text-sky-2 mx-auto mb-2.5" />
          <h2 className="font-heading text-base font-extrabold text-brand-ink">
            No exams available right now
          </h2>
          <p className="text-xs sm:text-sm text-brand-slate mt-1 max-w-md mx-auto">
            New scheduled mock exams and MCQ papers are added regularly. Check back soon or explore your subjects.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/subjectlist"
              className="px-5 py-2 rounded-full bg-brand-ink text-white text-xs font-bold hover:bg-sky-deep transition-colors"
            >
              Browse Subjects
            </Link>
            <Link
              to="/dashboard"
              className="px-5 py-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-brand-ink text-xs font-bold hover:bg-slate-100 transition-colors"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleExams.map((exam) => {
            const id = exam.id ?? exam.quiz_id;
            return (
              <div
                key={id}
                className="bg-white border border-[#E2E8F0] hover:border-sky-2/50 rounded-2xl p-5 shadow-pill-sm flex flex-col justify-between gap-4 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    {exam.is_mock && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10.5px] font-bold">
                        Mock Exam
                      </span>
                    )}
                    {exam.medium && (
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-1/15 text-sky-deep text-[10.5px] font-bold">
                        {exam.medium}
                      </span>
                    )}
                    {exam.duration_min > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-brand-slate text-[10.5px] font-bold">
                        <Clock size={11} />
                        {exam.duration_min} min
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading text-base font-extrabold text-brand-ink leading-snug">
                    {exam.title || `Exam #${id}`}
                  </h2>
                  {exam.description && (
                    <p className="mt-1.5 text-xs text-brand-slate leading-relaxed line-clamp-2">
                      {exam.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-brand-slate">
                    Timed MCQ
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/mcq-exam/${id}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-ink hover:bg-sky-deep text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Start Exam</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MockExamSchedullingPage;
