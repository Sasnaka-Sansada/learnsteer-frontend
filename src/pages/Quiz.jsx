import React, { useState, useEffect, useMemo } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import LottiePlayer from "../components/LottiePlayer";

// ─── Quiz Arena Hero Animated Lotties (Lazy Loaded) ─────────────────────────
const QUIZ_HERO_ANIMATIONS = [
    { id: "gaming", loader: () => import("../assets/lottie/gaming.json"), title: "Interactive MCQ Arena", badge: "Live Quizzes" },
    { id: "reading", loader: () => import("../assets/lottie/reading.json"), title: "Comprehensive Paper Study", badge: "Past Papers" },
    { id: "sunglaz", loader: () => import("../assets/lottie/sun_glaz.json"), title: "Exam Mastery & Vision", badge: "Speed Recall" },
];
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

// ─── Rich Vibrant Color Palettes & Resolvers ──────────────────────────────
const SUBJECT_PALETTES = [
    {
        name: "emerald",
        color: "#0C7A43",
        gradient: "from-emerald-500/[0.09] via-teal-500/[0.04] to-transparent",
        glow: "rgba(12, 122, 67, 0.28)",
        codeBg: "rgba(12, 122, 67, 0.10)",
        codeBorder: "rgba(12, 122, 67, 0.28)",
    },
    {
        name: "violet",
        color: "#8B5CF6",
        gradient: "from-purple-500/[0.09] via-violet-500/[0.04] to-transparent",
        glow: "rgba(139, 92, 246, 0.28)",
        codeBg: "rgba(139, 92, 246, 0.10)",
        codeBorder: "rgba(139, 92, 246, 0.28)",
    },
    {
        name: "coral",
        color: "#FF6F47",
        gradient: "from-orange-500/[0.09] via-amber-500/[0.04] to-transparent",
        glow: "rgba(255, 111, 71, 0.28)",
        codeBg: "rgba(255, 111, 71, 0.10)",
        codeBorder: "rgba(255, 111, 71, 0.28)",
    },
    {
        name: "sky",
        color: "#0284C7",
        gradient: "from-sky-500/[0.09] via-blue-500/[0.04] to-transparent",
        glow: "rgba(2, 132, 199, 0.28)",
        codeBg: "rgba(2, 132, 199, 0.10)",
        codeBorder: "rgba(2, 132, 199, 0.28)",
    },
    {
        name: "teal",
        color: "#0D9488",
        gradient: "from-teal-500/[0.09] via-cyan-500/[0.04] to-transparent",
        glow: "rgba(13, 148, 136, 0.28)",
        codeBg: "rgba(13, 148, 136, 0.10)",
        codeBorder: "rgba(13, 148, 136, 0.28)",
    },
    {
        name: "rose",
        color: "#E11D48",
        gradient: "from-rose-500/[0.09] via-pink-500/[0.04] to-transparent",
        glow: "rgba(225, 29, 72, 0.28)",
        codeBg: "rgba(225, 29, 72, 0.10)",
        codeBorder: "rgba(225, 29, 72, 0.28)",
    },
    {
        name: "indigo",
        color: "#4F46E5",
        gradient: "from-indigo-500/[0.09] via-violet-500/[0.04] to-transparent",
        glow: "rgba(79, 70, 229, 0.28)",
        codeBg: "rgba(79, 70, 229, 0.10)",
        codeBorder: "rgba(79, 70, 229, 0.28)",
    },
    {
        name: "amber",
        color: "#D97706",
        gradient: "from-amber-500/[0.09] via-yellow-500/[0.04] to-transparent",
        glow: "rgba(217, 119, 6, 0.28)",
        codeBg: "rgba(217, 119, 6, 0.10)",
        codeBorder: "rgba(217, 119, 6, 0.28)",
    },
];

const resolveSubjectPalette = (subjectName = "", index = 0) => {
    const lower = (subjectName || "").toLowerCase();
    if (lower.includes("bio") || lower.includes("agri")) return SUBJECT_PALETTES[0];
    if (lower.includes("chem")) return SUBJECT_PALETTES[1];
    if (lower.includes("phys") || lower.includes("eng")) return SUBJECT_PALETTES[2];
    if (lower.includes("math") || lower.includes("stat")) return SUBJECT_PALETTES[3];
    if (lower.includes("ict") || lower.includes("tech") || lower.includes("comp")) return SUBJECT_PALETTES[4];
    if (lower.includes("art") || lower.includes("sinhala") || lower.includes("tamil") || lower.includes("lang") || lower.includes("geo")) return SUBJECT_PALETTES[5];
    if (lower.includes("acc") || lower.includes("econ") || lower.includes("bus")) return SUBJECT_PALETTES[6];
    return SUBJECT_PALETTES[index % SUBJECT_PALETTES.length];
};

const resolveSubjectColor = (color, subjectName = "") => {
    if (color && typeof color === "string" && color.startsWith("#")) return color;
    return resolveSubjectPalette(subjectName).color;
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

    // Animated Lottie Carousel State
    const [activeAnimIndex, setActiveAnimIndex] = useState(0);
    const [isAnimPaused, setIsAnimPaused] = useState(false);
    const [quizAnimData, setQuizAnimData] = useState(null);

    useEffect(() => {
        let isMounted = true;
        QUIZ_HERO_ANIMATIONS[activeAnimIndex].loader().then((mod) => {
            if (isMounted) setQuizAnimData(mod.default);
        });
        return () => {
            isMounted = false;
        };
    }, [activeAnimIndex]);

    useEffect(() => {
        if (isAnimPaused) return;
        const timer = setInterval(() => {
            setActiveAnimIndex((prev) => (prev + 1) % QUIZ_HERO_ANIMATIONS.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [isAnimPaused]);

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
                const palette = resolveSubjectPalette(name, idx);
                return {
                    id: String(sub.id || sub._id || `sub-${idx}`),
                    name,
                    code: sub.code || name.slice(0, 3).toUpperCase(),
                    icon: resolveSubjectIcon(sub.icon, name),
                    color: sub.color && sub.color.startsWith("#") ? sub.color : palette.color,
                    palette,
                    totalPapers: sub.total_papers ?? sub.papers ?? 4,
                    totalLessons: sub.total_lessons ?? sub.lessons ?? 0,
                    completion: sub.completion_pct ?? sub.completion ?? 0,
                };
            });
        }

        // Default science fallback if API returned 0 subjects
        const fallbackNames = ["Biology", "Chemistry", "Physics"];
        return fallbackNames.map((name, idx) => {
            const palette = resolveSubjectPalette(name, idx);
            return {
                id: name.toLowerCase(),
                name,
                code: name.slice(0, 3).toUpperCase(),
                icon: resolveSubjectIcon(null, name),
                color: palette.color,
                palette,
                totalPapers: 4,
                totalLessons: 12,
                completion: 0,
            };
        });
    }, [apiSubjects]);

    // Determine current subject if on route /quiz/:subjectId
    const currentSubject = useMemo(() => {
        if (!subjectId) return null;

        // Check location.state first
        if (location.state?.subject) {
            const s = location.state.subject;
            return {
                ...s,
                palette: s.palette || resolveSubjectPalette(s.name),
            };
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

        const pal = resolveSubjectPalette(cleanName);
        return {
            id: subjectId,
            name: cleanName,
            code: cleanName.slice(0, 3).toUpperCase(),
            icon: resolveSubjectIcon(null, cleanName),
            color: pal.color,
            palette: pal,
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
            <div className="w-full min-h-screen text-brand-ink pb-12 font-sans animate-modal-in">
                {/* Navigation Breadcrumbs & Back Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-brand-slate">
                        <Link to="/dashboard" className="hover:text-sky-2 transition-colors duration-200">
                            Dashboard
                        </Link>
                        <ChevronRight size={12} className="text-slate-400" />
                        <Link to="/quiz" className="hover:text-sky-2 transition-colors duration-200">
                            Quiz Arena
                        </Link>
                        <ChevronRight size={12} className="text-slate-400" />
                        <span className="text-sky-2 font-bold">{currentSubject.name}</span>
                    </div>

                    <Link
                        to="/quiz"
                        className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-[#C3C6D7] hover:border-sky-2 text-brand-ink text-xs font-bold transition-all duration-200 shadow-2xs hover:shadow-pill-sm hover:-translate-x-0.5 active:scale-95 cursor-pointer"
                    >
                        <ChevronLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
                        <span>Back to All Subjects</span>
                    </Link>
                </div>

                {/* Subject Header Banner */}
                <div
                    style={{ borderTopColor: currentSubject.color }}
                    className="bg-white rounded-2xl sm:rounded-[26px] border border-[#C3C6D7] shadow-pill-sm p-6 sm:p-8 mb-8 border-t-4 transition-all duration-300"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#EEF2F6]">
                        <div className="flex items-center gap-4">
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xs transition-transform duration-300 hover:scale-105"
                                style={{ backgroundColor: `${currentSubject.color}1E` }}
                            >
                                <Icon size={28} style={{ color: currentSubject.color }} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span
                                        className="text-[10.5px] font-extrabold uppercase tracking-[1.2px] px-2.5 py-0.5 rounded-full border transition-colors duration-200"
                                        style={{
                                            color: currentSubject.color,
                                            backgroundColor: `${currentSubject.color}10`,
                                            borderColor: `${currentSubject.color}30`,
                                        }}
                                    >
                                        {currentSubject.code}
                                    </span>
                                    <span className="text-xs font-bold text-sky-2 bg-sky-2/10 px-2.5 py-0.5 rounded-full border border-sky-2/20">
                                        {streamName}
                                    </span>
                                </div>
                                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
                                    {currentSubject.name} Assessments
                                </h1>
                                <p className="text-xs sm:text-[13.5px] text-brand-slate font-medium mt-1">
                                    Select an exam-calibrated paper or topic test to evaluate your readiness.
                                </p>
                            </div>
                        </div>

                        {/* Search Input */}
                        <div className="relative min-w-[240px]">
                            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-slate transition-colors duration-200" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={`Search ${currentSubject.name} quizzes...`}
                                className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-[13px] rounded-full border border-[#C3C6D7] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:border-sky-2 focus:ring-4 focus:ring-sky-2/15 transition-all duration-200 text-brand-ink placeholder:text-brand-slate/60"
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
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-95 ${formatFilter === fmt
                                    ? "bg-brand-ink text-white shadow-xs"
                                    : "bg-[#F1F5F9] text-brand-slate hover:bg-[#E2E8F0] hover:text-brand-ink"
                                    }`}
                            >
                                {fmt === "All" ? "All Formats" : `${fmt}s`}
                            </button>
                        ))}
                        <span className="ml-auto text-xs font-bold text-brand-slate hidden sm:inline-block">
                            {currentSubjectQuizzes.length} Available Papers
                        </span>
                    </div>
                </div>

                {/* Quizzes Grid */}
                {currentSubjectQuizzes.length === 0 ? (
                    <div className="text-center py-16 px-4 border border-dashed border-[#C3C6D7] rounded-2xl sm:rounded-[26px] bg-white animate-modal-in">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-brand-slate mx-auto mb-3">
                            <HelpCircle size={24} />
                        </div>
                        <h4 className="font-heading font-extrabold text-base sm:text-lg text-brand-ink mb-1">
                            No quizzes match your filter
                        </h4>
                        <p className="text-xs sm:text-sm text-brand-slate max-w-sm mx-auto mb-4 font-medium">
                            Try resetting your search query or format filter to view all available papers for {currentSubject.name}.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery("");
                                setFormatFilter("All");
                            }}
                            className="px-5 py-2.5 bg-brand-ink text-white rounded-full text-xs font-bold hover:bg-brand-navy transition-all duration-200 shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {currentSubjectQuizzes.map((quiz) => {
                            const difficultyBadges = {
                                "Beginner": "bg-emerald-50 text-emerald-700 border-emerald-200",
                                "Standard A/L": "bg-blue-50 text-sky-700 border-blue-200",
                                "Past Paper Model": "bg-purple-50 text-purple-700 border-purple-200",
                                "Speed Sprint": "bg-amber-50 text-amber-700 border-amber-200",
                            };
                            const diffClass = difficultyBadges[quiz.difficulty] || "bg-slate-100 text-slate-700 border-slate-200";

                            return (
                                <div
                                    key={quiz.id}
                                    style={{ borderTopColor: currentSubject.color }}
                                    className="module-card group bg-white rounded-2xl sm:rounded-[26px] p-6 border border-[#C3C6D7] hover:border-sky-2 shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-2 hover:scale-[1.01] transition-all duration-300 ease-out flex flex-col justify-between border-t-4 content-auto"
                                >
                                    <div>
                                        {/* Badges */}
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${diffClass}`}>
                                                {quiz.difficulty}
                                            </span>
                                            <span className="text-[11px] font-bold text-brand-slate bg-[#EEF2F6] px-2.5 py-0.5 rounded-full">
                                                {quiz.type}
                                            </span>
                                        </div>

                                        {/* Title & Unit */}
                                        <h4 className="font-heading font-extrabold text-[17px] sm:text-[18px] text-brand-ink group-hover:text-sky-2 transition-colors duration-200 leading-snug mb-1 tracking-tight">
                                            {quiz.title}
                                        </h4>
                                        <p className="text-xs font-bold text-brand-slate mb-3 line-clamp-1">
                                            {quiz.unit}
                                        </p>

                                        {/* Description */}
                                        <p className="text-xs sm:text-[13px] text-brand-slate font-medium leading-relaxed line-clamp-2 mb-5">
                                            {quiz.description}
                                        </p>
                                    </div>

                                    <div>
                                        {/* Meta Info */}
                                        <div className="flex items-center justify-between py-2.5 px-3.5 rounded-xl sm:rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-brand-slate mb-4 transition-colors duration-200 group-hover:bg-slate-50">
                                            <div className="flex items-center gap-1.5">
                                                <Clock size={13} className="text-sky-2" />
                                                <span>{quiz.duration} mins</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <HelpCircle size={13} className="text-emerald-600" />
                                                <span>{quiz.questionsCount} MCQs</span>
                                            </div>
                                        </div>

                                        {/* Launch Button */}
                                        <button
                                            type="button"
                                            onClick={() => handleLaunchQuiz(quiz)}
                                            className="w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 px-4 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 bg-brand-ink hover:bg-brand-navy text-white shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                                        >
                                            <Play size={12} className="fill-current" />
                                            <span>Start Quiz</span>
                                            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-200" />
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
        <div className="w-full min-h-screen text-brand-ink pb-12 font-sans animate-modal-in">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-brand-slate mb-4 sm:mb-6">
                <Link to="/dashboard" className="hover:text-sky-2 transition-colors duration-200">
                    Dashboard
                </Link>
                <ChevronRight size={12} className="text-slate-400" />
                <span className="text-sky-2 font-bold">Quiz Arena</span>
                <ChevronRight size={12} className="text-slate-400" />
                <span className="text-brand-slate font-medium">{streamName}</span>
            </div>

            {/* Hero Arena Banner */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[26px] bg-gradient-to-br from-[#0F1E36] via-[#122A4D] to-[#0A1628] text-white p-6 sm:p-8 lg:p-10 shadow-pill-lg border border-white/10 mb-8 sm:mb-10 animate-modal-in transition-all duration-300">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
                    <div className="flex-1 min-w-0 max-w-2xl">
                        {/* Profile Stream Tag */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-sky-2 mb-3 sm:mb-4 transition-transform duration-200 hover:scale-105">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{streamName}</span>
                            <span className="text-white/40">·</span>
                            <span className="text-white/90 font-semibold">{displayName}</span>
                        </div>

                        {/* Title */}
                        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[38px] tracking-tight text-white leading-tight mb-2.5">
                            Practice & Assessment Hub
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xs sm:text-[14px] md:text-[15px] text-white/80 font-medium leading-relaxed mb-6 max-w-xl">
                            Select any enrolled subject below to explore full past paper exams, speed sprints, and unit-by-unit MCQ evaluations.
                        </p>

                        {/* Stats Strip */}
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 pt-1">
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 backdrop-blur-sm text-xs font-semibold transition-all duration-200 hover:scale-105">
                                <BarChart3 size={15} className="text-sky-400" />
                                <span>{subjectsList.length} Enrolled Subjects</span>
                            </div>
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 backdrop-blur-sm text-xs font-semibold transition-all duration-200 hover:scale-105">
                                <Clock size={15} className="text-emerald-400" />
                                <span>Timed Past Paper Simulations</span>
                            </div>
                            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 backdrop-blur-sm text-xs font-semibold transition-all duration-200 hover:scale-105">
                                <Flame size={15} className="text-amber-400" />
                                <span>Instant Score & Wiwarana</span>
                            </div>
                        </div>
                    </div>

                    {/* Responsive Lottie Carousel with Smooth Transition */}
                    <div
                        className="flex-shrink-0 flex flex-col items-center justify-center self-center lg:self-auto -my-2 sm:-my-4 lg:-my-6 group select-none"
                        onMouseEnter={() => setIsAnimPaused(true)}
                        onMouseLeave={() => setIsAnimPaused(false)}
                    >
                        {/* Main animated container with gentle float & interactive click-to-cycle */}
                        <div
                            onClick={() => setActiveAnimIndex((prev) => (prev + 1) % QUIZ_HERO_ANIMATIONS.length)}
                            title="Click to switch animation"
                            className="animate-float-gentle cursor-pointer relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        >
                            {QUIZ_HERO_ANIMATIONS.map((anim, idx) => {
                                const isActive = idx === activeAnimIndex;
                                return (
                                    <div
                                        key={anim.id}
                                        className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                                            isActive
                                                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                                                : "opacity-0 scale-90 translate-y-3 pointer-events-none"
                                        }`}
                                    >
                                        {isActive && quizAnimData && (
                                            <LottiePlayer
                                                animationData={quizAnimData}
                                                className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
                                                loop={true}
                                                autoplay={true}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Smooth Indicator Dots */}
                        <div className="flex items-center justify-center gap-2 mt-1 sm:mt-2 z-20">
                            {QUIZ_HERO_ANIMATIONS.map((anim, idx) => {
                                const isActive = idx === activeAnimIndex;
                                return (
                                    <button
                                        key={anim.id}
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveAnimIndex(idx);
                                        }}
                                        className={`transition-all duration-300 rounded-full h-1.5 cursor-pointer ${
                                            isActive
                                                ? "w-6 bg-sky-1 shadow-[0_0_10px_rgba(59,169,224,0.7)]"
                                                : "w-1.5 bg-white/30 hover:bg-white/70"
                                        }`}
                                        title={`${anim.badge} · ${anim.title}`}
                                        aria-label={anim.badge}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── SUBJECTS SELECTION CARDS ─────────────────────────────────────── */}
            <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 sm:mb-6">
                    <div>
                        <h2 className="font-heading font-extrabold text-[20px] sm:text-[24px] text-brand-ink tracking-tight flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-sky-2/10 text-sky-2 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                                <Layers size={18} />
                            </div>
                            <span>Select a Subject to Open Quizzes</span>
                        </h2>
                        <p className="text-xs sm:text-[13.5px] text-brand-slate font-medium mt-1">
                            Click any subject to open its complete assessments, past paper models, and timed quizzes.
                        </p>
                    </div>
                    <span className="text-xs font-bold text-sky-2 bg-sky-2/10 px-3 py-1 rounded-full border border-sky-2/20 self-start sm:self-auto transition-transform duration-200 hover:scale-105">
                        {subjectsList.length} Subjects Enrolled
                    </span>
                </div>

                {/* Subjects Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {isLoading ? (
                        <div className="col-span-full py-16 text-center text-brand-slate flex flex-col items-center justify-center gap-3 bg-white rounded-2xl sm:rounded-[26px] border border-[#C3C6D7] shadow-pill-sm animate-pulse">
                            <div className="w-7 h-7 border-2 border-sky-2 border-t-transparent rounded-full animate-spin" />
                            <span className="text-xs sm:text-sm font-semibold">Loading your enrolled subjects...</span>
                        </div>
                    ) : (
                        subjectsList.map((subject, idx) => {
                            const Icon = subject.icon;
                            const palette = subject.palette || resolveSubjectPalette(subject.name, idx);

                            return (
                                <div
                                    key={subject.id}
                                    onClick={() =>
                                        navigate(`/quiz/${subject.id}`, { state: { subject: { ...subject, palette } } })
                                    }
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.boxShadow = `0 22px 42px -10px ${palette.glow}, 0 6px 16px -2px rgba(0,0,0,0.06)`;
                                        e.currentTarget.style.borderColor = `${palette.color}65`;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.boxShadow = '';
                                        e.currentTarget.style.borderColor = '#E2E8F0';
                                    }}
                                    className="group relative bg-white border border-[#E2E8F0] rounded-2xl sm:rounded-[26px] p-6 sm:p-7 shadow-pill-sm hover:-translate-y-2.5 hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer flex flex-col justify-between overflow-hidden select-none"
                                >
                                    {/* Top Accent Color Bar with smooth scale expansion */}
                                    <div
                                        className="absolute top-0 left-0 right-0 h-1.5 group-hover:h-2 transition-all duration-300"
                                        style={{ backgroundColor: palette.color }}
                                    />

                                    {/* Hover Ambient Tint Overlay */}
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-br ${palette.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none`}
                                    />

                                    {/* Ambient Glow Orb */}
                                    <div
                                        className="absolute -top-14 -right-14 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-60 group-hover:scale-125 transition-all duration-500 ease-out pointer-events-none"
                                        style={{ backgroundColor: palette.color }}
                                    />

                                    <div className="relative z-10">
                                        {/* Top Row: Floating Icon + Subject Code Pill */}
                                        <div className="flex items-center justify-between mb-5">
                                            <div
                                                className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-115 group-hover:rotate-3 shadow-2xs group-hover:shadow-md"
                                                style={{
                                                    backgroundColor: `${palette.color}15`,
                                                    color: palette.color,
                                                }}
                                            >
                                                <Icon size={26} strokeWidth={2.2} className="transition-transform duration-300" />
                                            </div>

                                            <div
                                                className="inline-flex items-center gap-1.5 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-[1.2px] border transition-all duration-300 shadow-2xs group-hover:shadow-xs group-hover:scale-105"
                                                style={{
                                                    color: palette.color,
                                                    backgroundColor: palette.codeBg,
                                                    borderColor: palette.codeBorder,
                                                }}
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                                                    style={{ backgroundColor: palette.color }}
                                                />
                                                <span>{subject.code}</span>
                                            </div>
                                        </div>

                                        {/* Subject Title */}
                                        <h3 className="font-heading font-extrabold text-[20px] sm:text-[22px] text-brand-ink tracking-tight leading-snug mb-2 group-hover:translate-x-1 transition-all duration-200">
                                            {subject.name}
                                        </h3>
                                        <p className="text-xs sm:text-[13px] text-brand-slate font-medium leading-relaxed mb-4 line-clamp-2">
                                            Comprehensive A/L past papers, timed MCQ sprints, and unit evaluations.
                                        </p>

                                        {/* Feature Highlights Strip */}
                                        <div className="flex flex-wrap items-center gap-1.5 mb-5">
                                            <span className="text-[10.5px] font-bold text-brand-slate bg-[#F8FAFC] group-hover:bg-white border border-[#E2E8F0] group-hover:border-slate-300 px-2.5 py-1 rounded-lg transition-colors duration-200">
                                                Exam MCQs
                                            </span>
                                            <span className="text-[10.5px] font-bold text-brand-slate bg-[#F8FAFC] group-hover:bg-white border border-[#E2E8F0] group-hover:border-slate-300 px-2.5 py-1 rounded-lg transition-colors duration-200">
                                                Timed Sprints
                                            </span>
                                            <span className="text-[10.5px] font-bold text-brand-slate bg-[#F8FAFC] group-hover:bg-white border border-[#E2E8F0] group-hover:border-slate-300 px-2.5 py-1 rounded-lg transition-colors duration-200">
                                                Model Papers
                                            </span>
                                        </div>
                                    </div>

                                    {/* Bottom Action Footer with Vibrant Hover Button */}
                                    <div className="relative z-10 pt-4 border-t border-[#F1F5F9] flex items-center justify-between mt-auto">
                                        <span
                                            className="text-xs sm:text-[13px] font-extrabold tracking-wide flex items-center gap-1.5 transition-all duration-200 group-hover:translate-x-0.5"
                                            style={{ color: palette.color }}
                                        >
                                            <span>Explore Quizzes</span>
                                            <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-xs font-black">
                                                →
                                            </span>
                                        </span>
                                        <div
                                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-115 shadow-2xs group-hover:shadow-md text-white"
                                            style={{ backgroundColor: palette.color }}
                                        >
                                            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
           
        </div>
    );
}
