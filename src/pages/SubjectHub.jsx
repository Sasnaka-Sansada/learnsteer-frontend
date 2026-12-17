
import React, {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import { Link, useLocation, useParams } from "react-router-dom";
import { api } from "../services/api";

import {
    ChevronRight,
    Check,
    BookOpen,
    Clock,
    PlayCircle,
    ChevronDown,
    ChevronUp,
    Lock,
    CheckCircle2,
    RefreshCw,
} from "lucide-react";

// ======================================================
// UNIT / MODULE CARD
// ======================================================

function ModuleCard({ module, subjectId }) {
    const [showLessons, setShowLessons] = useState(false);

    const color = module.color || "#059669";

    const lessons = Array.isArray(module.lessons)
        ? module.lessons
        : [];

    const totalLessons =
        module.total_lessons ?? lessons.length;

    const completedLessons =
        module.completed_lessons ?? 0;

    const progress =
        totalLessons > 0
            ? Math.min(
                100,
                Math.round(
                    (completedLessons / totalLessons) * 100
                )
            )
            : 0;

    return (
        <div
            style={{ borderTopColor: color }}
            className="module-card rounded-[26px] p-6 border-t-4 flex flex-col bg-white shadow-pill-sm hover:shadow-pill-sm-hover transition-all duration-200"
        >
            {/* Unit Header */}
            <div className="flex items-start justify-between mb-4">
                <div
                    className="rounded-[13px] flex justify-center items-center h-12 w-12"
                    style={{
                        backgroundColor: `${color}26`,
                    }}
                >
                    <BookOpen
                        size={22}
                        style={{ color }}
                    />
                </div>

                <span className="text-xs font-bold text-brand-slate bg-gray-100 rounded-full px-3 py-1.5">
                    Unit {String(module.unit_number ?? "").padStart(2, "0")}
                </span>
            </div>

            {/* Unit Details */}
            <h3 className="text-[21px] font-extrabold tracking-[-0.02em] text-brand-ink mb-2 leading-tight">
                {module.name || "Untitled Unit"}
            </h3>

            <p className="text-sm font-medium text-brand-slate leading-relaxed mb-5">
                {module.description ||
                    "Explore the lessons in this unit."}
            </p>

            {/* Lesson Statistics */}
            <div className="flex items-center justify-between text-xs font-semibold text-brand-slate mb-2">
                <span>
                    {completedLessons} completed
                </span>

                <span>
                    {totalLessons} lessons
                </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden mb-3">
                <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                        width: `${progress}%`,
                        backgroundColor: color,
                    }}
                />
            </div>

            <div className="text-xs font-bold text-brand-slate mb-4">
                {progress}% completed
            </div>

            {/* Toggle Lessons */}
            <button
                type="button"
                onClick={() =>
                    setShowLessons((previous) => !previous)
                }
                aria-expanded={showLessons}
                className="w-full flex items-center justify-center gap-2 bg-brand-ink text-white rounded-full py-3 px-4 font-bold text-sm hover:opacity-90 transition-opacity"
            >
                {showLessons ? "Hide Lessons" : "View Lessons"}

                {showLessons ? (
                    <ChevronUp size={16} />
                ) : (
                    <ChevronDown size={16} />
                )}
            </button>

            {/* Lessons List */}
            {showLessons && (
                <div className="mt-5 border-t border-gray-100 pt-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-slate mb-3">
                        Lessons in this unit
                    </h4>

                    {lessons.length === 0 ? (
                        <p className="text-sm text-brand-slate py-3">
                            No lessons available in this unit yet.
                        </p>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {lessons.map((lesson) => {
                                const lessonUrl =
                                    `/subjecthub/${subjectId}/lessonlist/lessonview/${lesson.id}`;

                                return (
                                    <Link
                                        key={lesson.id}
                                        to={lessonUrl}
                                        aria-disabled={lesson.is_locked}
                                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                                    >
                                        {/* Lesson Icon */}
                                        <div
                                            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                                            style={{
                                                backgroundColor: `${color}20`,
                                            }}
                                        >
                                            {lesson.is_completed ? (
                                                <CheckCircle2
                                                    size={17}
                                                    style={{ color }}
                                                />
                                            ) : lesson.is_locked ? (
                                                <Lock
                                                    size={16}
                                                    className="text-gray-400"
                                                />
                                            ) : (
                                                <PlayCircle
                                                    size={17}
                                                    style={{ color }}
                                                />
                                            )}
                                        </div>

                                        {/* Lesson Information */}
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-bold text-brand-ink leading-snug">
                                                {lesson.lesson_number
                                                    ? `${lesson.lesson_number}. `
                                                    : ""}
                                                {lesson.title || "Untitled Lesson"}
                                            </p>

                                            <div className="flex items-center flex-wrap gap-2 mt-1">
                                                <span className="text-xs text-brand-slate">
                                                    {lesson.duration_min ?? 0} min
                                                </span>

                                                <span className="text-xs text-brand-slate">
                                                    •
                                                </span>

                                                <span className="text-xs font-medium text-brand-slate">
                                                    {lesson.status_text ||
                                                        (lesson.is_completed
                                                            ? "Completed"
                                                            : lesson.is_locked
                                                                ? "Locked"
                                                                : "Start")}
                                                </span>
                                            </div>
                                        </div>

                                        <ChevronRight
                                            size={16}
                                            className="text-brand-slate shrink-0"
                                        />
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

// ======================================================
// SUBJECT HEADER CARD
// ======================================================

function HeaderCard({ subject, progress }) {
    const percentage = Math.min(
        100,
        Math.max(0, Number(progress?.percentage ?? 0))
    );

    const completedLessons =
        progress?.completed_lessons ?? 0;

    const totalLessons =
        progress?.total_lessons ?? 0;

    return (
        <div
            className="header-card w-full p-8 pt-10 rounded-[26px] bg-brand-ink bg-cover bg-center relative overflow-hidden"
            style={
                subject.img
                    ? {
                        backgroundImage: `url(${subject.img})`,
                    }
                    : undefined
            }
        >
            {subject.img && (
                <div className="absolute inset-0 bg-brand-ink/85" />
            )}

            <div className="relative">
                {/* Subject Progress */}
                {totalLessons > 0 && (
                    <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-4">
                        <Check
                            size={15}
                            className="text-white"
                        />

                        <span className="text-xs font-semibold text-white">
                            {completedLessons} of {totalLessons} lessons completed
                        </span>
                    </div>
                )}

                {/* Stream */}
                <span
                    className="inline-block rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-white mb-3.5"
                    style={{
                        backgroundColor: subject.color || "#1E78C8",
                    }}
                >
                    {subject.stream || "Science Stream"}
                </span>

                {/* Subject Name */}
                <h1
                    className="font-heading font-extrabold mb-2.5"
                    style={{
                        letterSpacing: "-0.03em",
                        lineHeight: 1.02,
                        fontSize: "clamp(32px, 5.4vw, 44px)",
                    }}
                >
                    <span className="text-white">
                        {subject.name}
                    </span>

                    <br />

                    <span
                        style={{
                            color: subject.color || "#1E78C8",
                        }}
                    >
                        Subject hub
                    </span>
                </h1>

                {/* Subject Description */}
                <p className="text-base font-medium leading-[1.6] text-white/75 max-w-[480px] mb-6">
                    {subject.desc ||
                        "Explore your syllabus, follow structured lessons, and track your learning progress."}
                </p>

                {/* Overall Progress */}
                {totalLessons > 0 && (
                    <div className="max-w-[400px]">
                        <div className="flex justify-between text-xs font-semibold text-white/80 mb-2">
                            <span>Overall progress</span>

                            <span>{percentage}%</span>
                        </div>

                        <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-white transition-all duration-300"
                                style={{
                                    width: `${percentage}%`,
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ======================================================
// SUBJECT HUB PAGE
// ======================================================

function SubjectHub() {
    const location = useLocation();

    const { subjectId } = useParams();

    const [units, setUnits] = useState([]);
    const [lessonData, setLessonData] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // --------------------------------------------------
    // Subject Information
    // --------------------------------------------------

    const subject = useMemo(() => {
        const stateSubject = location.state?.subject;

        if (stateSubject) {
            return stateSubject;
        }

        return {
            id: subjectId,
            name: "Subject",
            stream: "Science Stream",
            color: "#1E78C8",
            desc: "",
            img: "",
        };
    }, [location.state, subjectId]);

    // --------------------------------------------------
    // Fetch Specific Subject Lesson List
    // --------------------------------------------------

    const fetchLessonList = useCallback(async () => {
        if (!subjectId) {
            setError("Subject ID is missing.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response =
                await api.lessonListSpecificSubject(subjectId);

            console.log(
                "Subject Lesson List API Response:",
                response
            );

            // Support different API response wrappers.
            const data =
                response?.data?.data ??
                response?.data ??
                response;

            if (response?.success === false) {
                throw new Error(
                    response?.error ||
                    response?.message ||
                    "Failed to load subject lessons."
                );
            }

            if (!data || typeof data !== "object") {
                throw new Error(
                    "Invalid response received from the server."
                );
            }

            setLessonData(data);

            setUnits(
                Array.isArray(data.units)
                    ? data.units
                    : []
            );

        } catch (err) {
            console.error(
                "Failed to fetch subject lesson list:",
                err
            );

            setError(
                err.message ||
                "Something went wrong while loading subject lessons."
            );

            setUnits([]);
            setLessonData(null);

        } finally {
            setLoading(false);
        }
    }, [subjectId]);

    // --------------------------------------------------
    // Load Data When Subject ID Changes
    // --------------------------------------------------

    useEffect(() => {
        fetchLessonList();
    }, [fetchLessonList]);

    // --------------------------------------------------
    // Subject Header Data
    // --------------------------------------------------

    const subjectHeader = {
        ...subject,

        name:
            lessonData?.subject_title ||
            subject.name,

        desc:
            lessonData?.subject_details ||
            subject.desc,
    };

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <div className="w-full text-brand-navy">
            <div className="main-content-area w-full text-base flex flex-col gap-12">

                {/* ======================================
                    BREADCRUMB
                ====================================== */}

                <div className="flex items-center gap-1.5 text-[13px] font-semibold text-brand-slate mb-2">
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

                    <span className="text-sky-2 font-bold">
                        {subjectHeader.name}
                    </span>
                </div>

                {/* ======================================
                    SUBJECT HEADER
                ====================================== */}

                <HeaderCard
                    subject={subjectHeader}
                    progress={lessonData?.subject_progress}
                />

                {/* ======================================
                    MODULES / UNITS
                ====================================== */}

                <div>
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-brand-slate mb-1">
                                Subject Content
                            </p>

                            <h2 className="text-2xl font-extrabold text-brand-ink">
                                Modules
                            </h2>
                        </div>

                        {!loading && !error && (
                            <span className="text-sm font-semibold text-brand-slate">
                                {units.length} Units
                            </span>
                        )}
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-16">
                            <div className="w-10 h-10 border-4 border-gray-200 border-t-brand-ink rounded-full animate-spin mb-4" />

                            <p className="text-sm font-semibold text-brand-slate">
                                Loading subject lessons...
                            </p>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="rounded-[20px] border border-red-100 bg-red-50 p-8 text-center">
                            <p className="text-red-600 font-semibold mb-3">
                                {error}
                            </p>

                            <button
                                type="button"
                                onClick={fetchLessonList}
                                className="inline-flex items-center gap-2 bg-brand-ink text-white rounded-full py-3 px-6 font-bold text-sm hover:opacity-90 transition-opacity"
                            >
                                <RefreshCw size={16} />
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading &&
                        !error &&
                        units.length === 0 && (
                            <div className="rounded-[20px] bg-white border border-gray-100 p-10 text-center">
                                <BookOpen
                                    size={40}
                                    className="mx-auto text-gray-300 mb-4"
                                />

                                <h3 className="text-lg font-bold text-brand-ink mb-2">
                                    No Modules Available
                                </h3>

                                <p className="text-sm text-brand-slate">
                                    There are currently no modules available
                                    for this subject. Please check again later.
                                </p>
                            </div>
                        )}

                    {/* Units Grid */}
                    {!loading &&
                        !error &&
                        units.length > 0 && (
                            <div className="module-cards-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                {units.map((unit) => (
                                    <ModuleCard
                                        key={unit.id}
                                        module={unit}
                                        subjectId={subjectId}
                                    />
                                ))}
                            </div>
                        )}
                </div>

                {/* ======================================
                    ISLAND RANK GOAL
                ====================================== */}

                {!loading &&
                    lessonData?.island_rank_goal && (
                        <div className="rounded-[24px] bg-brand-ink p-6 md:p-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                                    <CheckCircle2
                                        size={24}
                                        className="text-white"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2">
                                        {lessonData.island_rank_goal.title}
                                    </h3>

                                    <p className="text-sm leading-relaxed text-white/70">
                                        {lessonData.island_rank_goal.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                {/* ======================================
                    UPCOMING MOCK EXAM
                ====================================== */}

                {!loading &&
                    lessonData?.upcoming_mock?.name && (
                        <div className="rounded-[24px] bg-white border border-gray-100 p-6 md:p-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                    <Clock
                                        size={23}
                                        className="text-blue-600"
                                    />
                                </div>

                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-slate mb-2">
                                        Upcoming Assessment
                                    </p>

                                    <h3 className="text-lg font-extrabold text-brand-ink mb-2">
                                        {lessonData.upcoming_mock.name}
                                    </h3>

                                    <p className="text-sm text-brand-slate mb-2">
                                        {lessonData.upcoming_mock.details}
                                    </p>

                                    <p className="text-sm text-brand-slate">
                                        {lessonData.upcoming_mock.extra}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

            </div>
        </div>
    );
}

export default SubjectHub;
