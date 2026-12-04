import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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
} from "../utils/examHelpers";
import { playSound } from "../utils/sounds";
import useExamTimer from "../hooks/useExamTimer";
import useExamKeyboard from "../hooks/useExamKeyboard";

import Keyframes from "../components/exam/Keyframes";
import ExamHeader from "../components/exam/ExamHeader";
import QuestionPanel from "../components/exam/QuestionPanel";
import { FooterBar, FeedbackBar } from "../components/exam/ExamFooter";
import NavigatorSheet from "../components/exam/NavigatorSheet";
import { PauseModal, ConfirmSubmitModal } from "../components/exam/ExamModals";
import ResultScreen from "../components/exam/ResultScreen";


export default function MCQExamRoom() {
  const navigate = useNavigate();
  const location = useLocation();
  const { quizId: paramQuizId } = useParams();
  const quizId = paramQuizId ?? location.state?.quizId;
  const { isLoggedIn } = useAuth();

  // Normalize incoming API payload (or fetch from `api.startQuiz(quizId)`)
  const [rawExamData, setRawExamData] = useState(location.state?.examData);
  const [isLoading, setIsLoading] = useState(!location.state?.examData);
  const [loadError, setLoadError] = useState(null);
  const [startedAt, setStartedAt] = useState(() =>
    location.state?.examData ? new Date().toISOString() : null
  );

  const fetchQuiz = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(null);
      const quiz = await api.startQuiz(quizId);
      setRawExamData(quiz);
      setStartedAt(new Date().toISOString());
    } catch (error) {
      console.error("Failed to fetch quiz:", error);
      setLoadError(error.message || "Failed to load quiz. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [quizId]);

  useEffect(() => {
    // Only fetch if examData wasn't already passed via router state
    if (location.state?.examData) return;
    fetchQuiz();
  }, [location.state?.examData, fetchQuiz]);

  // Normalize once rawExamData is available
  const exam = useMemo(() => {
    return normalizeExamData(rawExamData ?? {});
  }, [rawExamData]);

  const questions = exam.questions;
  const totalQuestions = questions.length;
  const examSeconds = location.state?.duration
    ? Number(location.state.duration) * 60
    : exam.durationSeconds;

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [checked, setChecked] = useState({});
  const [streak, setStreak] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionInfo, setSubmissionInfo] = useState(null);
  const [examFinished, setExamFinished] = useState(false);

  const timeLeft = useExamTimer(examSeconds, isPaused, examFinished, exam.id);

  const displayExam = submissionInfo?.gradedExam ?? exam;
  const displayQuestions = displayExam.questions;

  const currentQuestion = questions[currentQIndex];
  const selectedId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isChecked = currentQuestion ? checked[currentQuestion.id] === true : false;
  const isCorrect = isAnswerCorrect(currentQuestion, selectedId);
  const isLast = currentQIndex === totalQuestions - 1;
  const modalOpen = isPaused || showGrid || showConfirmSubmit || examFinished;

  const answeredCount = displayQuestions.filter((q) => answers[q.id] !== undefined).length;
  const answeredPercentage = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const hasAnswerKeys = examHasAnswerKeys(displayExam);
  const correctQuestions = displayQuestions.filter((q) => isAnswerCorrect(q, answers[q.id]));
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
    setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
    playSound("flag", soundOn);
  };

  const handleNext = () => {
    if (currentQIndex < totalQuestions - 1) {
      setCurrentQIndex((prev) => prev + 1);
      playSound("nav", soundOn);
    }
  };

  const handlePrev = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex((prev) => prev - 1);
      playSound("nav", soundOn);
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
          submitRes?.data?.id ?? submitRes?.id ?? submitRes?.submission_id ?? null;

        let gradedSource = submitRes;
        try {
          const historyRes = await api.getQuizHistory();
          const matchedSubmission = findMatchingSubmission(
            historyRes,
            exam.id,
            submittedId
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
      } finally {
        setIsSubmitting(false);
      }
    }
    setShowConfirmSubmit(false);
    setExamFinished(true);
    playSound("finish", soundOn);
  };

  useExamKeyboard({
    disabled: modalOpen || !currentQuestion,
    options: currentQuestion?.options ?? [],
    onSelect: handleOptionSelect,
    onEnter: () =>
      hasAnswerKey(currentQuestion)
        ? isChecked
          ? handleContinue()
          : handleCheck()
        : handleContinue(),
    onNext: () => { if (!isChecked) handleNext(); },
    onPrev: handlePrev,
  });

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
    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center text-brand-ink">
          <h1 className="font-heading text-2xl font-extrabold mb-2">Unable to load exam</h1>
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

  if (totalQuestions === 0 || !currentQuestion) {
    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center text-brand-ink">
          <h1 className="font-heading text-2xl font-extrabold mb-2">{exam.title}</h1>
          <p className="text-sm text-brand-slate mb-5">No questions are available in this exam yet.</p>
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
                currentQIndex={currentQIndex}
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
                checked={checked}
                currentQIndex={currentQIndex}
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
  return isLoggedIn ? <SideBarLayout>{children}</SideBarLayout> : <>{children}</>;
};
