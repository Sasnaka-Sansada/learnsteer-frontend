import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Clock, ArrowRight, ArrowLeft, BookOpen, Search } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { api } from "../services/api";
import SideBarLayout from "../components/SideBarLayout";
import {
  normalizeExamData,
  getCorrectOptions,
  isAnswerCorrect,
  hasAnswerKey,
  examHasAnswerKeys,
  buildSubmissionPayload,
  findMatchingSubmission,
  applySubmissionResult,
  sortByUnit,
} from "../utils/examHelpers";
import { playSound } from "../utils/sounds";
import useExamTimer from "../hooks/useExamTimer";
import useExamKeyboard from "../hooks/useExamKeyboard";
import {
  clearExamProgress,
  loadExamProgress,
  saveExamProgress,
} from "../utils/examProgressStorage";

import Keyframes from "../components/exam/Keyframes";
import QuizOverdueCard from "../components/exam/QuizOverdueCard";
import ExamHeader from "../components/exam/ExamHeader";
import QuestionPanel from "../components/exam/QuestionPanel";
import { FooterBar, FeedbackBar } from "../components/exam/ExamFooter";
import NavigatorSheet from "../components/exam/NavigatorSheet";
import { PauseModal, ConfirmSubmitModal } from "../components/exam/ExamModals";
import ResultScreen from "../components/exam/ResultScreen";
import { QuizStartScreen } from "../components/exam/QuizStartScreen";

const QUIZZES_PER_PAGE = 4;

const clampQuestionIndex = (index, totalQuestions) => {
  if (!Number.isFinite(index) || totalQuestions <= 0) return 0;
  return Math.min(Math.max(0, Math.floor(index)), totalQuestions - 1);
};

const getVisiblePageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  if (currentPage > 3) pages.push("ellipsis-start");
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (currentPage < totalPages - 2) pages.push("ellipsis-end");
  pages.push(totalPages);
  return pages;
};
// Lower-case, trim and squeeze runs of spaces so "unit  3" matches "unit 3"
const normalizeSearchText = (value) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

export function MCQExamRoom() {
  const navigate = useNavigate();
  const location = useLocation();
  const { quizId: paramQuizId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const routeQuizId = paramQuizId ?? location.state?.quizId ?? null;
  const initialExamData = location.state?.examData;
  const isInitialRetake = Boolean(location.state?.retake);

  const initialStorageQuizId = useMemo(() => {
    if (
      routeQuizId !== null &&
      routeQuizId !== undefined &&
      routeQuizId !== ""
    ) {
      return String(routeQuizId);
    }
    if (initialExamData) {
      return String(normalizeExamData(initialExamData).id);
    }
    return null;
  }, [routeQuizId, initialExamData]);

  const initialSavedProgress = useMemo(() => {
    if (!initialExamData || isInitialRetake || !initialStorageQuizId)
      return null;
    return loadExamProgress(initialStorageQuizId);
  }, [initialExamData, isInitialRetake, initialStorageQuizId]);

  const { isLoggedIn } = useAuth();

  // Normalize incoming API payload (or fetch from `api.startQuiz(routeQuizId)`)
  const [hasStarted, setHasStarted] = useState(false);
  const [rawExamData, setRawExamData] = useState(initialExamData);
  const [availableQuizzes, setAvailableQuizzes] = useState([]);
  const pageFromUrl = Number.parseInt(searchParams.get("page") ?? "", 10);
  const quizPage =
    Number.isInteger(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;
  const [quizSearch, setQuizSearch] = useState("");
  const [isLoading, setIsLoading] = useState(!initialExamData);
  const [loadError, setLoadError] = useState(null);
  const isPickerMode =
    !initialExamData &&
    (routeQuizId === null ||
      routeQuizId === undefined ||
      String(routeQuizId).trim() === "");
  const [hydratedQuizId, setHydratedQuizId] = useState(() =>
    initialExamData && !isInitialRetake ? initialStorageQuizId : null,
  );
  const [timerResetKey, setTimerResetKey] = useState(0);

  const [startedAt, setStartedAt] = useState(
  () => initialSavedProgress?.startedAt ?? null,
)
  const [currentQIndex, setCurrentQIndex] = useState(() =>
    clampQuestionIndex(
      initialSavedProgress?.currentQIndex ?? 0,
      initialExamData ? normalizeExamData(initialExamData).questions.length : 0,
    ),
  );
  const [answers, setAnswers] = useState(
    () => initialSavedProgress?.answers ?? {},
  );
  const [flagged, setFlagged] = useState(
    () => initialSavedProgress?.flagged ?? {},
  );
  const [checked, setChecked] = useState(
    () => initialSavedProgress?.checked ?? {},
  );
  const [streak, setStreak] = useState(() =>
    Number.isFinite(initialSavedProgress?.streak)
      ? initialSavedProgress.streak
      : 0,
  );
  const [soundOn, setSoundOn] = useState(() =>
    typeof initialSavedProgress?.soundOn === "boolean"
      ? initialSavedProgress.soundOn
      : true,
  );

  const [isPaused, setIsPaused] = useState(() =>
    typeof initialSavedProgress?.isPaused === "boolean"
      ? initialSavedProgress.isPaused
      : false,
  );
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionInfo, setSubmissionInfo] = useState(
    () => initialSavedProgress?.submissionInfo ?? null,
  );
  const [examFinished, setExamFinished] = useState(
    () => initialSavedProgress?.submitted === true,
  );

  const latestLocationRef = useRef(location);
  latestLocationRef.current = location;

  const clearRetakeFromRouteState = useCallback(() => {
    const loc = latestLocationRef.current;
    if (!loc.state?.retake) return;
    const { retake: _retake, ...restState } = loc.state;
    navigate(`${loc.pathname}${loc.search}`, {
      replace: true,
      state: Object.keys(restState).length > 0 ? restState : null,
    });
  }, [navigate]);

  const applyQuizState = useCallback(
    (resolvedId, totalCount, isRetake) => {
      if (isRetake) {
        clearExamProgress(resolvedId);
        setCurrentQIndex(0);
        setAnswers({});
        setFlagged({});
        setChecked({});
        setStreak(0);
        setSoundOn(true);
        setIsPaused(false);
        setSubmissionInfo(null);
        setExamFinished(false);
        setStartedAt(new Date().toISOString());
        setTimerResetKey((k) => k + 1);
        clearRetakeFromRouteState();
      } else {
        const saved = loadExamProgress(resolvedId);
        setCurrentQIndex(
          clampQuestionIndex(saved?.currentQIndex ?? 0, totalCount),
        );
        setAnswers(saved?.answers ?? {});
        setFlagged(saved?.flagged ?? {});
        setChecked(saved?.checked ?? {});
        setStreak(Number.isFinite(saved?.streak) ? saved.streak : 0);
        setSoundOn(typeof saved?.soundOn === "boolean" ? saved.soundOn : true);
        setIsPaused(
          typeof saved?.isPaused === "boolean" ? saved.isPaused : false,
        );
        setSubmissionInfo(saved?.submissionInfo ?? null);
        setExamFinished(saved?.submitted === true);
        setStartedAt(saved?.startedAt ?? null) 
      }
      setHydratedQuizId(resolvedId);
    },
    [clearRetakeFromRouteState],
  );

  const fetchAvailableQuizzes = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(null);
      const res = await api.getQuizzes();
      const list = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.quizzes)
            ? res.quizzes
            : Array.isArray(res?.data?.quizzes)
              ? res.data.quizzes
              : [];
              const sorted = sortByUnit(list)
      setAvailableQuizzes(sorted);
      console.log("quizes",sorted);
    } catch (error) {
      // The server answers "no mock exams live" with a 404 when a student has no exams yet.
      // That is an empty list, not a failure, so it gets the same screen as an empty list.
      if (/no mock exams/i.test(String(error?.message))) {
        setAvailableQuizzes([]);
        return;
      }
      console.error("Failed to fetch available quizzes:", error);
      setLoadError(error.message || "Failed to load available exams.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchQuiz = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(null);
      setHydratedQuizId(null);
      const quiz = await api.startQuiz(routeQuizId ?? undefined);
      const normalized = normalizeExamData(quiz ?? {});
      const resolvedId = String(routeQuizId ?? normalized.id);
      const isRetake = Boolean(latestLocationRef.current.state?.retake);

      applyQuizState(resolvedId, normalized.questions.length, isRetake);
      setRawExamData(quiz);
    } catch (error) {
      console.error("Failed to fetch quiz:", error);
      setLoadError(error.message || "Failed to load quiz. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [routeQuizId, applyQuizState]);

  useEffect(() => {
  if (hasStarted && !startedAt) {
    setStartedAt(new Date().toISOString());
  }
}, [hasStarted, startedAt]);
  useEffect(() => {
    if (!isLoggedIn) return;
    if (initialExamData) {
      if (isInitialRetake && initialStorageQuizId) {
        applyQuizState(
          initialStorageQuizId,
          normalizeExamData(initialExamData).questions.length,
          true,
        );
      }
      return;
    }
    if (isPickerMode) {
      fetchAvailableQuizzes();
      return;
    }
    fetchQuiz();
  }, [
    isLoggedIn,
    initialExamData,
    isInitialRetake,
    initialStorageQuizId,
    isPickerMode,
    applyQuizState,
    fetchAvailableQuizzes,
    fetchQuiz,
  ]);

  // Search quizzes by title, description, medium, or ID
  const filteredQuizzes = useMemo(() => {
    const search = normalizeSearchText(quizSearch);
    if (!search) return availableQuizzes;
    return availableQuizzes.filter((quiz) =>
      [quiz.title, quiz.description, quiz.id ?? quiz.quiz_id, quiz.medium].some(
        (field) => normalizeSearchText(field).includes(search),
      ),
    );
  }, [availableQuizzes, quizSearch]);

  // Normalize once rawExamData is available
  const exam = useMemo(() => {
    return normalizeExamData(rawExamData ?? {});
  }, [rawExamData]);

  const storageQuizId = useMemo(() => {
    if (
      routeQuizId !== null &&
      routeQuizId !== undefined &&
      routeQuizId !== ""
    ) {
      return String(routeQuizId);
    }
    if (rawExamData) {
      return String(exam.id);
    }
    return null;
  }, [routeQuizId, rawExamData, exam.id]);

  const questions = exam.questions;
  const totalQuestions = questions.length;
  const examSeconds = location.state?.duration
    ? Number(location.state.duration) * 60
    : exam.durationSeconds;

  const timeLeft = useExamTimer(
    examSeconds,
    isPaused || isLoading || !isLoggedIn || !hasStarted,
    examFinished,
    storageQuizId ?? "default",
    timerResetKey,
  );

  useEffect(() => {
    if (
      !isLoggedIn ||
      isLoading ||
      !rawExamData ||
      !storageQuizId ||
      hydratedQuizId !== storageQuizId
    ) {
      return;
    }
    saveExamProgress(storageQuizId, {
      currentQIndex: clampQuestionIndex(currentQIndex, totalQuestions),
      answers,
      flagged,
      checked,
      streak,
      soundOn,
      isPaused,
      startedAt,
      timeLeft,
      submitted: examFinished,
      submissionInfo: examFinished ? submissionInfo : null,
    });
  }, [
    isLoggedIn,
    isLoading,
    rawExamData,
    storageQuizId,
    hydratedQuizId,
    currentQIndex,
    totalQuestions,
    answers,
    flagged,
    checked,
    streak,
    soundOn,
    isPaused,
    startedAt,
    timeLeft,
    examFinished,
    submissionInfo,
  ]);

  const safeQIndex = clampQuestionIndex(currentQIndex, totalQuestions);
  const displayExam = submissionInfo?.gradedExam ?? exam;
  const displayQuestions = displayExam.questions;

  const currentQuestion = questions[safeQIndex];
  const selectedId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isChecked = currentQuestion
    ? checked[currentQuestion.id] === true
    : false;
  const isCorrect = isAnswerCorrect(currentQuestion, selectedId);
  const isLast = safeQIndex === totalQuestions - 1;
  const modalOpen = isPaused || showGrid || showConfirmSubmit || examFinished;

  const answeredCount = displayQuestions.filter(
    (q) => answers[q.id] !== undefined,
  ).length;
  const answeredPercentage =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const hasAnswerKeys = examHasAnswerKeys(displayExam);
  const correctQuestions = displayQuestions.filter((q) =>
    isAnswerCorrect(q, answers[q.id]),
  );
  const correctCount = submissionInfo?.correctCount ?? correctQuestions.length;
  const earnedPoints =
    submissionInfo?.score ??
    correctQuestions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);
  const totalPoints = submissionInfo?.totalPoints ?? displayExam.totalPoints;

  const handleOptionSelect = (optionId) => {
    if (!currentQuestion || modalOpen || isChecked) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
    playSound("select", soundOn);
  };

  const handleCheck = () => {
    if (
      !currentQuestion ||
      modalOpen ||
      isChecked ||
      selectedId === undefined ||
      !hasAnswerKey(currentQuestion)
    ) {
      return;
    }
    setChecked((prev) => ({ ...prev, [currentQuestion.id]: true }));
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
    playSound(isCorrect ? "correct" : "wrong", soundOn);
    if (!isCorrect && typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(150);
    }
  };

  const toggleFlag = () => {
    if (!currentQuestion || modalOpen) return;
    setFlagged((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
    playSound("flag", soundOn);
  };

  const handleNext = () => {
    if (safeQIndex < totalQuestions - 1) {
      setCurrentQIndex(safeQIndex + 1);
      playSound("nav", soundOn);
    }
  };

  const handlePrev = () => {
    if (safeQIndex > 0) {
      setCurrentQIndex(safeQIndex - 1);
      playSound("nav", soundOn);
    }
  };

  const handleRetake = () => {
    if (storageQuizId) {
      applyQuizState(storageQuizId, totalQuestions, true);
    }
  };

  const handleContinue = () => {
    if (isLast) setShowConfirmSubmit(true);
    else handleNext();
  };

  const handleEndExam = () => setShowConfirmSubmit(true);

  const confirmSubmit = async () => {
    if (isSubmitting) return;
    if (isLoggedIn && exam.id !== "default") {
      setIsSubmitting(true);
      try {
        const payload = buildSubmissionPayload(exam, answers, startedAt);
        const submitRes = await api.submitQuiz(payload);
        const submittedId =
          submitRes?.data?.id ??
          submitRes?.id ??
          submitRes?.submission_id ??
          null;

        let gradedSource = submitRes;
        try {
          const historyRes = await api.getQuizHistory();
          const matchedSubmission = findMatchingSubmission(
            historyRes,
            exam.id,
            submittedId,
          );
          if (matchedSubmission) {
            gradedSource = matchedSubmission;
          }
        } catch (historyError) {
          console.error("Failed to fetch quiz history:", historyError);
        }

        setSubmissionInfo(applySubmissionResult(exam, gradedSource));
      } catch (error) {
        console.error("Failed to submit quiz:", error);
        return;
      } finally {
        setIsSubmitting(false);
      }
    }
    setShowConfirmSubmit(false);
    setExamFinished(true);
    playSound("finish", soundOn);
  };

  useExamKeyboard({
    disabled: !hasStarted || modalOpen || !currentQuestion,
    options: currentQuestion?.options ?? [],
    onSelect: handleOptionSelect,
    onEnter: () =>
      hasAnswerKey(currentQuestion)
        ? isChecked
          ? handleContinue()
          : handleCheck()
        : handleContinue(),
    onNext: () => {
      if (!isChecked) handleNext();
    },
    onPrev: handlePrev,
  });

  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (isLoading) {
    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <p className="text-sm text-brand-slate">Loading exam...</p>
        </div>
      </LayoutWrapper>
    );
  }

  if (loadError) {
    const isQuizNotFound = /quiz not found/i.test(String(loadError));
    if (isQuizNotFound) {
      return (
        <LayoutWrapper isLoggedIn={isLoggedIn}>
          <QuizOverdueCard onRetry={fetchQuiz} onBack={() => navigate(-1)} />
        </LayoutWrapper>
      );
    }

    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center text-brand-ink">
          <h1 className="font-heading text-2xl font-extrabold mb-2">
            Unable to load exam
          </h1>
          <p className="text-sm text-brand-slate mb-5 max-w-md">{loadError}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={fetchQuiz}
              className="px-5 py-2.5 rounded-full bg-brand-ink text-white text-sm font-bold cursor-pointer"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 rounded-full bg-[#F8FAFC] border border-[#C3C6D7] text-brand-ink text-sm font-bold cursor-pointer"
            >
              Go back
            </button>
          </div>
        </div>
      </LayoutWrapper>
    );
  }

  if (isPickerMode) {
    if (availableQuizzes.length === 0) {
      return (
        <LayoutWrapper isLoggedIn={isLoggedIn}>
          <QuizOverdueCard
            onRetry={fetchAvailableQuizzes}
            onBack={() => navigate("/dashboard")}
          />
        </LayoutWrapper>
      );
    }

    const totalQuizPages = Math.max(
      1,
      Math.ceil(filteredQuizzes.length / QUIZZES_PER_PAGE),
    );
    const safeQuizPage = Math.min(Math.max(1, quizPage), totalQuizPages);
    const quizStartIndex = (safeQuizPage - 1) * QUIZZES_PER_PAGE;
    const paginatedQuizzes = filteredQuizzes.slice(
      quizStartIndex,
      quizStartIndex + QUIZZES_PER_PAGE,
    );
    const showingEnd = Math.min(
      quizStartIndex + QUIZZES_PER_PAGE,
      filteredQuizzes.length,
    );
    const pageNumbers = getVisiblePageNumbers(safeQuizPage, totalQuizPages);

    // Page 1 keeps the address clean; other pages are kept as ?page=N so a reload or Back stays on that page
    const setQuizPageInUrl = (page, options) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (page <= 1) next.delete("page");
        else next.set("page", String(page));
        return next;
      }, options);
    };

    const handleQuizPageChange = (nextPage) => {
      const clamped = Math.min(Math.max(1, nextPage), totalQuizPages);
      if (clamped === safeQuizPage) return;
      setQuizPageInUrl(clamped);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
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
                We looked at the title, description, medium and ID of each exam.
                Try a different word.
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
      </LayoutWrapper>
    );
  }
  if (!hasStarted & !examFinished) {
   
    return (
      <>
        <LayoutWrapper isLoggedIn={isLoggedIn}>
          <QuizStartScreen
            quiz={exam}
            onBegin={() => {
              setHasStarted(true)
            }
            }
            onBack={() => navigate(-1)}
          />
        </LayoutWrapper>
      </>
    );
  }
  if (totalQuestions === 0 || !currentQuestion) {
    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center text-brand-ink">
          <h1 className="font-heading text-2xl font-extrabold mb-2">
            {exam.title}
          </h1>
          <p className="text-sm text-brand-slate mb-5">
            No questions are available in this exam yet.
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 rounded-full bg-brand-ink text-white text-sm font-bold"
          >
            Go back
          </button>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-brand-navy relative selection:bg-sky-1/25 selection:text-sky-deep">
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <Keyframes />

        {examFinished ? (
          <ResultScreen
            exam={displayExam}
            answers={answers}
            correctCount={correctCount}
            answeredCount={answeredCount}
            totalQuestions={totalQuestions}
            earnedPoints={earnedPoints}
            totalPoints={totalPoints}
            hasAnswerKeys={hasAnswerKeys}
            serverScore={submissionInfo?.score ?? null}
            serverCorrectCount={submissionInfo?.correctCount ?? null}
            navigate={navigate}
            isLoggedIn={isLoggedIn}
            onRetake={handleRetake}
          />
        ) : (
          <>
            <ExamHeader
              examTitle={exam.title}
              handleEndExam={handleEndExam}
              timeLeft={timeLeft}
              isPaused={isPaused}
              setIsPaused={setIsPaused}
              answeredCount={answeredCount}
              totalQuestions={totalQuestions}
              answeredPercentage={answeredPercentage}
              streak={streak}
              soundOn={soundOn}
              setSoundOn={setSoundOn}
            />

            <QuestionPanel
              answers={answers}
              currentQuestion={currentQuestion}
              totalQuestions={totalQuestions}
              isChecked={isChecked}
              isFlagged={flagged[currentQuestion.id] === true}
              examFinished={examFinished}
              isPaused={isPaused}
              handleOptionSelect={handleOptionSelect}
              toggleFlag={toggleFlag}
            />

            {isChecked ? (
              <FeedbackBar
                isCorrect={isCorrect}
                correctOptions={getCorrectOptions(currentQuestion)}
                explanations={currentQuestion.explanations}
                explanation={currentQuestion.explanation}
                wiwaranaImageUrl={currentQuestion.wiwaranaImageUrl}
                isLast={isLast}
                onContinue={handleContinue}
              />
            ) : (
              <FooterBar
                currentQIndex={safeQIndex}
                totalQuestions={totalQuestions}
                disabled={examFinished || isPaused}
                handlePrev={handlePrev}
                handleNext={isLast ? handleEndExam : handleNext}
                openGrid={() => setShowGrid(true)}
              />
            )}

            {showGrid && (
              <NavigatorSheet
                questions={questions}
                answers={answers}
                flagged={flagged}
                currentQIndex={safeQIndex}
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
                answeredPercentage={answeredPercentage}
                onSelect={(idx) => {
                  setCurrentQIndex(idx);
                  setShowGrid(false);
                  playSound("nav", soundOn);
                }}
                onClose={() => setShowGrid(false)}
              />
            )}

            {isPaused && <PauseModal onResume={() => setIsPaused(false)} />}

            {showConfirmSubmit && (
              <ConfirmSubmitModal
                answeredCount={answeredCount}
                totalQuestions={totalQuestions}
                isSubmitting={isSubmitting}
                onCancel={() => !isSubmitting && setShowConfirmSubmit(false)}
                onConfirm={confirmSubmit}
              />
            )}
          </>
        )}
      </LayoutWrapper>
    </div>
  );
}

const LayoutWrapper = ({ isLoggedIn, children }) => {
  return isLoggedIn ? (
    <SideBarLayout>{children}</SideBarLayout>
  ) : (
    <>{children}</>
  );
};

export default function MCQExamRoomRoute() {
  const { quizId } = useParams();
  return <MCQExamRoom key={quizId ?? "picker"} />;
}