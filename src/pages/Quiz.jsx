import React, { useState, useEffect, useMemo } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import LottiePlayer from "../components/LottiePlayer";
import gamingAnimation from "../assets/lottie/gaming.json";
import {
    ChevronRight,
    ChevronLeft,
    ArrowRight,
    ArrowUpRight,
    Clock,
    Flame,
    GraduationCap,
    BookOpen,
    FlaskConical,
    Zap,
    Search,
    Calculator,
    Monitor,
    Globe,
    Compass,
    Layers,
    Play,
    HelpCircle,
    BarChart3,
    CheckCircle,
    Target,
} from "lucide-react";

// ─── API Subject Icon & Color Resolvers ───────────────────────────────────────
const SUBJECT_ICONS = {
    FlaskConical,
    Zap,
    BookOpen,
    Calculator,
    Monitor,
    Globe,
    Compass,
};

const resolveSubjectIcon = (iconName, subjectName = "") => {
    if (typeof iconName === "object" && iconName !== null) return iconName;
    if (typeof iconName === "string" && SUBJECT_ICONS[iconName]) return SUBJECT_ICONS[iconName];

    const lower = (subjectName || "").toLowerCase();
    if (lower.includes("bio")) return BookOpen;
    if (lower.includes("chem")) return FlaskConical;
    if (lower.includes("phys")) return Zap;
    if (lower.includes("math")) return Calculator;
    if (lower.includes("ict") || lower.includes("tech") || lower.includes("inform")) return Monitor;
    if (lower.includes("acc")) return Calculator;
    if (lower.includes("geo")) return Compass;
    if (lower.includes("agri") || lower.includes("econ") || lower.includes("pol")) return Globe;
    return BookOpen;
};

const resolveSubjectColor = (color, subjectName = "") => {
    if (color && typeof color === "string" && color.startsWith("#")) return color;
    const lower = (subjectName || "").toLowerCase();
    if (lower.includes("bio")) return "#0C7A43";
    if (lower.includes("chem")) return "#8B5CF6";
    if (lower.includes("phys")) return "#FF6F47";
    if (lower.includes("math")) return "#1E78C8";
    if (lower.includes("ict") || lower.includes("comp")) return "#059669";
    if (lower.includes("acc")) return "#1E78C8";
    if (lower.includes("econ")) return "#FF6F47";
    return "#1E78C8";
};

// ─── Dynamic High-Yield Quiz Generator for Any Subject ────────────────────────
const generateDefaultQuizzes = (subjectName = "Subject") => {
    const slug = subjectName.toLowerCase().replace(/[^a-z0-9]/g, "-");
    return [
        {
            id: `${slug}-01`,
            title: `${subjectName} — Core Concepts & Fundamentals`,
            unit: "Unit 01: Foundations & Key Principles",
            duration: 25,
            questionsCount: 20,
            difficulty: "Standard A/L",
            type: "Unit Test",
            description: `Comprehensive diagnostic quiz testing fundamental theories and problem-solving in ${subjectName}.`,
        },
        {
            id: `${slug}-02`,
            title: `${subjectName} — National Past Paper Model Exam`,
            unit: "Comprehensive Syllabus Examination",
            duration: 35,
            questionsCount: 30,
            difficulty: "Past Paper Model",
            type: "Past Paper",
            description: `Structured according to recent G.C.E. A/L paper formats with official marking criteria.`,
        },
        {
            id: `${slug}-03`,
            title: `${subjectName} — 15-Minute Speed Recall Drill`,
            unit: "Speed & Accuracy Sprint",
            duration: 15,
            questionsCount: 15,
            difficulty: "Speed Sprint",
            type: "Speed Drill",
            description: `Rapid-fire multiple choice questions to train reaction time and high-yield fact retrieval.`,
        },
        {
            id: `${slug}-04`,
            title: `${subjectName} — Advanced Unit Problem Solving`,
            unit: "Advanced Applications & Calculations",
            duration: 30,
            questionsCount: 25,
            difficulty: "Standard A/L",
            type: "Unit Test",
            description: `Challenging problem sets designed to build deep conceptual clarity and calculation precision.`,
        },
    ];
};

// ─── Main Quiz Component (Handles /quiz and /quiz/:subjectId) ─────────────────
export default function Quiz() {
    const { subjectId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    // User Profile
    const [user, setUser] = useState(() => {
        try {
            const cached = localStorage.getItem("sasnaka_user");
            return cached ? JSON.parse(cached) : null;
        } catch {
            return null;
        }
    });

    // Subjects & Stream from API
    const [apiSubjects, setApiSubjects] = useState([]);
    const [apiStream, setApiStream] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Quizzes from API
    const [apiQuizzes, setApiQuizzes] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [formatFilter, setFormatFilter] = useState("All");

    // Fetch API subjects & profile
    useEffect(() => {
        let isMounted = true;
        const fetchInitialData = async () => {
            try {
                setIsLoading(true);
                const [profileRes, subjectsRes, quizzesRes] = await Promise.allSettled([
                    api.getMe(),
                    api.subjects(),
                    api.getQuizzes(1, 100),
                ]);

                if (!isMounted) return;

                if (profileRes.status === "fulfilled" && profileRes.value) {
                    setUser(profileRes.value);
                }

                if (subjectsRes.status === "fulfilled" && subjectsRes.value) {
                    const payload = subjectsRes.value?.data ?? subjectsRes.value;
                    const subs = payload?.subjects ?? (Array.isArray(payload) ? payload : []);
                    setApiSubjects(subs);
                    if (payload?.stream) {
                        setApiStream(payload.stream);
                    }
                }

                if (quizzesRes.status === "fulfilled" && quizzesRes.value) {
                    const res = quizzesRes.value;
                    let list = [];
                    if (Array.isArray(res)) list = res;
                    else if (res?.data && Array.isArray(res.data)) list = res.data;
                    else if (res?.quizzes && Array.isArray(res.quizzes)) list = res.quizzes;
                    setApiQuizzes(list);
                }
            } catch (err) {
                console.warn("Error fetching quiz initial data:", err);
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        fetchInitialData();
        return () => {
            isMounted = false;
        };
    }, []);

    // Format subjects list
    const subjectsList = useMemo(() => {
        if (apiSubjects && apiSubjects.length > 0) {
            return apiSubjects.map((sub, idx) => {
                const name = sub.name || "Subject";
                return {
                    id: String(sub.id || sub._id || `sub-${idx}`),
                    name,
                    code: sub.code || name.slice(0, 3).toUpperCase(),
                    icon: resolveSubjectIcon(sub.icon, name),
                    color: resolveSubjectColor(sub.color, name),
                    totalPapers: sub.total_papers ?? sub.papers ?? 4,
                    totalLessons: sub.total_lessons ?? sub.lessons ?? 0,
                    completion: sub.completion_pct ?? sub.completion ?? 0,
                };
            });
        }

        // Default science fallback if API returned 0 subjects
        const fallbackNames = ["Biology", "Chemistry", "Physics"];
        return fallbackNames.map((name, idx) => ({
            id: name.toLowerCase(),
            name,
            code: name.slice(0, 3).toUpperCase(),
            icon: resolveSubjectIcon(null, name),
            color: resolveSubjectColor(null, name),
            totalPapers: 4,
            totalLessons: 12,
            completion: 0,
        }));
    }, [apiSubjects]);

    // Determine current subject if on route /quiz/:subjectId
    const currentSubject = useMemo(() => {
        if (!subjectId) return null;

        // Check location.state first
        if (location.state?.subject) {
            return location.state.subject;
        }

        // Find in subjectsList
        const match = subjectsList.find(
            (s) => s.id === subjectId || s.id.toLowerCase() === subjectId.toLowerCase() || s.name.toLowerCase() === subjectId.toLowerCase()
        );

        if (match) return match;

        // Fallback subject from subjectId param
        const cleanName = subjectId
            .replace(/-/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());

        return {
            id: subjectId,
            name: cleanName,
            code: cleanName.slice(0, 3).toUpperCase(),
            icon: resolveSubjectIcon(null, cleanName),
            color: resolveSubjectColor(null, cleanName),
            totalPapers: 4,
        };
    }, [subjectId, location.state, subjectsList]);

    // Quizzes for current selected subject
    const currentSubjectQuizzes = useMemo(() => {
        if (!currentSubject) return [];

        const subName = (currentSubject.name || "").toLowerCase();
        const subCode = (currentSubject.code || "").toLowerCase();
        const subId = String(currentSubject.id || "");

        // Filter matching API quizzes
        const apiMatches = apiQuizzes
            .filter((q) => {
                const qSubName = (q.subject || q.subject_name || "").toLowerCase();
                const qSubId = String(q.subject_id || q.subjectId || "");
                return (
                    (qSubId && qSubId === subId) ||
                    qSubName.includes(subName) ||
                    subName.includes(qSubName) ||
                    (subCode && qSubName === subCode)
                );
            })
            .map((q) => ({
                id: q.id,
                title: q.title || q.name || `${currentSubject.name} A/L Examination`,
                unit: q.unit || q.topic || "Core Curriculum Assessment",
                duration: q.duration || q.duration_minutes || 30,
                questionsCount: q.questions_count || q.total_questions || 25,
                difficulty: q.difficulty || "Past Paper Model",
                type: "Official Exam",
                description: q.description || "Official Sasnaka Sansada exam paper with full grading criteria.",
                isApiQuiz: true,
            }));

        // Curated dynamic papers for this subject
        const defaultQuizzes = generateDefaultQuizzes(currentSubject.name);
        const combined = [...apiMatches, ...defaultQuizzes];

        // Filter by search query
        let filtered = combined;
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (quiz) =>
                    quiz.title.toLowerCase().includes(q) ||
                    quiz.unit.toLowerCase().includes(q) ||
                    quiz.description.toLowerCase().includes(q)
            );
        }

        // Filter by format
        if (formatFilter !== "All") {
            filtered = filtered.filter(
                (quiz) => quiz.type === formatFilter || quiz.difficulty === formatFilter
            );
        }

        return filtered;
    }, [currentSubject, apiQuizzes, searchQuery, formatFilter]);

    // Handle quiz launch
    const handleLaunchQuiz = (quiz) => {
        if (quiz.isApiQuiz && quiz.id) {
            navigate(`/exam/${quiz.id}`);
        } else {
            navigate("/mcq-exam", {
                state: {
                    quizId: quiz.id,
                    quizTitle: quiz.title,
                    subject: currentSubject?.name || "A/L Subject",
                    unit: quiz.unit,
                    duration: quiz.duration,
                },
            });
        }
    };

    const displayName = user?.first_name
        ? `${user.first_name} ${user.last_name || ""}`.trim()
        : user?.name || "Student";

    const streamName = apiStream || user?.stream || "A/L Science Stream";

    // ═══════════════════════════════════════════════════════════════════════════
    // VIEW 2: SUBJECT'S QUIZZES PAGE (Route: /quiz/:subjectId)
    // ═══════════════════════════════════════════════════════════════════════════
    if (subjectId && currentSubject) {
        const Icon = currentSubject.icon;

        return (
            <div className="w-full min-h-screen text-slate-900 pb-12 font-sans">
                {/* Navigation Breadcrumbs & Back Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-slate-500">
                        <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
                            Dashboard
                        </Link>
                        <ChevronRight size={12} className="text-slate-400" />
                        <Link to="/quiz" className="hover:text-blue-600 transition-colors">
                            Quiz Arena
                        </Link>
                        <ChevronRight size={12} className="text-slate-400" />
                        <span className="text-blue-600 font-bold">{currentSubject.name}</span>
                    </div>

                    <Link
                        to="/quiz"
                        className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                    >
                        <ChevronLeft size={14} />
                        <span>Back to All Subjects</span>
                    </Link>
                </div>

                {/* Subject Header Banner */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 mb-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
                        <div className="flex items-center gap-4">
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                                style={{ backgroundColor: `${currentSubject.color}15` }}
                            >
                                <Icon size={28} style={{ color: currentSubject.color }} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                                        {currentSubject.code}
                                    </span>
                                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                                        {streamName}
                                    </span>
                                </div>
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                    {currentSubject.name} Assessments
                                </h1>
                                <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                                    Select a past paper or topic test to evaluate your readiness.
                                </p>
                            </div>
                        </div>

                        {/* Search Input */}
                        <div className="relative min-w-[240px]">
                            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={`Search ${currentSubject.name} quizzes...`}
                                className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all text-slate-900 placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    {/* Quick Format Filter Chips */}
                    <div className="flex items-center gap-2 pt-4 overflow-x-auto scrollbar-none">
                        {["All", "Past Paper", "Unit Test", "Speed Drill"].map((fmt) => (
                            <button
                                key={fmt}
                                type="button"
                                onClick={() => setFormatFilter(fmt)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${formatFilter === fmt
                                    ? "bg-slate-900 text-white shadow-xs font-bold"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                            >
                                {fmt === "All" ? "All Formats" : `${fmt}s`}
                            </button>
                        ))}
                        <span className="ml-auto text-xs font-bold text-slate-400 hidden sm:inline-block">
                            {currentSubjectQuizzes.length} Available
                        </span>
                    </div>
                </div>

                {/* Quizzes Grid */}
                {currentSubjectQuizzes.length === 0 ? (
                    <div className="text-center py-16 px-4 border border-dashed border-slate-200 rounded-3xl bg-white">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto mb-3">
                            <HelpCircle size={24} />
                        </div>
                        <h4 className="text-base font-bold text-slate-800 mb-1">
                            No quizzes match your filter
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-4">
                            Try resetting your search query or format filter to view all available papers for {currentSubject.name}.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery("");
                                setFormatFilter("All");
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {currentSubjectQuizzes.map((quiz) => {
                            const difficultyBadges = {
                                "Beginner": "bg-emerald-50 text-emerald-700 border-emerald-200",
                                "Standard A/L": "bg-blue-50 text-blue-700 border-blue-200",
                                "Past Paper Model": "bg-purple-50 text-purple-700 border-purple-200",
                                "Speed Sprint": "bg-amber-50 text-amber-700 border-amber-200",
                            };
                            const diffClass = difficultyBadges[quiz.difficulty] || "bg-slate-100 text-slate-700 border-slate-200";

                            return (
                                <div
                                    key={quiz.id}
                                    className="group bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Badges */}
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border uppercase tracking-wider ${diffClass}`}>
                                                {quiz.difficulty}
                                            </span>
                                            <span className="text-[11px] font-semibold text-slate-500">
                                                {quiz.type}
                                            </span>
                                        </div>

                                        {/* Title & Unit */}
                                        <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-1">
                                            {quiz.title}
                                        </h4>
                                        <p className="text-xs font-semibold text-slate-400 mb-3 line-clamp-1">
                                            {quiz.unit}
                                        </p>

                                        {/* Description */}
                                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-5 font-normal">
                                            {quiz.description}
                                        </p>
                                    </div>

                                    <div>
                                        {/* Meta Info */}
                                        <div className="flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-600 mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={13} className="text-blue-500" />
                                                <span>{quiz.duration} mins</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <HelpCircle size={13} className="text-emerald-500" />
                                                <span>{quiz.questionsCount} MCQs</span>
                                            </div>
                                        </div>

                                        {/* Launch Button */}
                                        <button
                                            type="button"
                                            onClick={() => handleLaunchQuiz(quiz)}
                                            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 bg-slate-900 hover:bg-blue-600 text-white shadow-xs group-hover:shadow cursor-pointer"
                                        >
                                            <Play size={12} className="fill-current" />
                                            <span>Start Quiz</span>
                                            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // VIEW 1: ALL SUBJECTS VIEW (Route: /quiz)
    // ═══════════════════════════════════════════════════════════════════════════
    return (
        <div className="w-full min-h-screen text-slate-900 pb-12 font-sans">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-slate-500 mb-4 sm:mb-6">
                <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
                    Dashboard
                </Link>
                <ChevronRight size={12} className="text-slate-400" />
                <span className="text-blue-600 font-bold">Quiz Arena</span>
                <ChevronRight size={12} className="text-slate-400" />
                <span className="text-slate-700 font-medium">{streamName}</span>
            </div>

            {/* Hero Arena Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F1E36] via-[#122A4D] to-[#0A1628] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-white/10 mb-8 sm:mb-10">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                    <div className="flex-1 min-w-0 max-w-2xl">
                        {/* Profile Stream Tag */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-200 mb-3 sm:mb-4">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{streamName}</span>
                            <span className="text-white/40">·</span>
                            <span className="text-white/80">{displayName}</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight mb-2.5">
                            Practice & Assessment Hub
                        </h1>

                        {/* Subtitle */}
                        <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed mb-6 max-w-xl">
                            Select any enrolled subject below to explore full past paper exams, speed sprints, and unit-by-unit MCQ evaluations.
                        </p>

                        {/* Stats Strip */}
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1">
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/10 backdrop-blur-sm text-xs font-semibold">
                                <BarChart3 size={15} className="text-sky-400" />
                                <span>{subjectsList.length} Enrolled Subjects</span>
                            </div>
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/10 backdrop-blur-sm text-xs font-semibold">
                                <Clock size={15} className="text-emerald-400" />
                                <span>Timed Past Paper Simulations</span>
                            </div>
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/10 backdrop-blur-sm text-xs font-semibold">
                                <Flame size={15} className="text-amber-400" />
                                <span>Instant Score & Wiwarana</span>
                            </div>
                        </div>
                    </div>

                    {/* Lottie Animation */}
                    <div className="flex-shrink-0 flex items-center justify-center self-center lg:self-auto w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 pointer-events-none">
                        <div className="w-full h-full animate-float-gentle">
                            <LottiePlayer
                                animationData={gamingAnimation}
                                className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
                                loop={true}
                                autoplay={true}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── SUBJECTS SELECTION CARDS ─────────────────────────────────────── */}
            <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                            <Layers size={19} className="text-blue-600" />
                            <span>Select a Subject to Open Quizzes</span>
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                            Click any subject to redirect to its complete assessments and mock exam papers.
                        </p>
                    </div>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 hidden sm:inline-block">
                        {subjectsList.length} Subjects Available
                    </span>
                </div>

                {/* Subjects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {isLoading ? (
                        <div className="col-span-full py-16 text-center text-slate-500 flex flex-col items-center justify-center gap-2 bg-white rounded-3xl border border-slate-200">
                            <div className="w-7 h-7 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                            <span className="text-xs font-semibold">Loading your enrolled subjects...</span>
                        </div>
                    ) : (
                        subjectsList.map((subject) => {
                            const Icon = subject.icon;

                            return (
                                <div
                                    key={subject.id}
                                    onClick={() =>
                                        navigate(`/quiz/${subject.id}`, { state: { subject } })
                                    }
                                    className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-blue-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Top Row: Icon & Code */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div
                                                className="w-13 h-13 rounded-2xl flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200"
                                                style={{ backgroundColor: `${subject.color}18` }}
                                            >
                                                <Icon size={26} style={{ color: subject.color }} />
                                            </div>
                                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                                                {subject.code}
                                            </span>
                                        </div>

                                        {/* Name & Metadata */}
                                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                                            {subject.name}
                                        </h3>
                                        <p className="text-xs text-slate-500 font-medium mb-4">
                                            Past paper models, speed drills, and unit tests.
                                        </p>
                                    </div>

                                    {/* Bottom Action Strip */}
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                                        <span className="text-xs font-bold text-blue-600 group-hover:text-blue-700 transition-colors">
                                            Explore Quizzes
                                        </span>
                                        <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center transition-all duration-200">
                                            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* ─── QUICK MODES STRIP ────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl p-5 bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-100 flex flex-col justify-between">
                    <div>
                        <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3">
                            <Zap size={18} />
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">
                            Rapid 10-Min Sprint
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                            10 random high-yield MCQs calibrated from recent A/L past papers.
                        </p>
                    </div>
                    <Link
                        to="/mcq-exam"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                        <span>Launch Quick Sprint</span>
                        <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="rounded-2xl p-5 bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 flex flex-col justify-between">
                    <div>
                        <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-3">
                            <GraduationCap size={18} />
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">
                            Full Past Paper Mode
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                            Timed 50-MCQ complete national exam papers with simulated island Z-score estimation.
                        </p>
                    </div>
                    <Link
                        to="/mock-exams"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 hover:text-purple-800 transition-colors"
                    >
                        <span>Explore Mock Schedule</span>
                        <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 flex flex-col justify-between">
                    <div>
                        <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                            <Target size={18} />
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">
                            Syllabus Study Planner
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                            Review syllabus unit progress and lesson notes across all subjects.
                        </p>
                    </div>
                    <Link
                        to="/subjectlist"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-800 transition-colors"
                    >
                        <span>Open Syllabus Hub</span>
                        <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
