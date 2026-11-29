import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { api } from "../services/api";
import SideBarLayout from "../components/SideBarLayout";
import useSaveProgress, { loadProgress, clearProgress } from "../hooks/useExamProgress";
import {  getApiResponse,initialAnswers, initialFlagged } from "../data/mockQuestions";
import {
  normalizeExamData,
  getCorrectOptions,
  isAnswerCorrect,
} from "../utils/examHelpers";
import { playSound } from "../utils/sounds";
import useExamTimer, { clearTime } from "../hooks/useExamTimer";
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
  const { isLoggedIn } = useAuth();

  // Normalize incoming API payload (or fallback to `getApiResponse()` in mockQuestions.js)
  const [rawExamData, setRawExamData] = useState(location.state?.examData );
  const [isLoading, setIsLoading] = useState(!location.state?.examData);

  useEffect(() => {
    // Only fetch if examData wasn't already passed via router state
    if (location.state?.examData) return;

    const fetchQuizzes = async () => {
      try {
        const result = await api.getQuizzes();
        const quiz = result.data[0];
        if (quiz.questions == null){
           quiz.questions = getApiResponse.data.questions;
        }
        
        // const result = getApiResponse();
        console.log("API Response:", result);
        setRawExamData(result.data[0]);
      } catch (error) {
        console.error("Failed to fetch quizzes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuizzes();
  }, [location.state?.examData]);

  // Normalize once rawExamData is available
  const exam = useMemo(() => {
    return normalizeExamData(rawExamData ?? {});
  }, [rawExamData]);


  const questions = exam.questions;
  const totalQuestions = questions.length;
  const examSeconds = location.state?.duration
    ? Number(location.state.duration) * 60
    : exam.durationSeconds;

  const [saved] = useState(() => loadProgress(exam.id));
  const [currentQIndex, setCurrentQIndex] = useState(() => {
    const idx = saved?.currentQIndex ?? 0;
    return totalQuestions > 0 ? Math.min(Math.max(0, idx), totalQuestions - 1) : 0;
  });
  const [answers, setAnswers] = useState(saved?.answers ?? initialAnswers);
  const [flagged, setFlagged] = useState(saved?.flagged ?? initialFlagged);
  const [checked, setChecked] = useState({});
  const [streak, setStreak] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [examFinished, setExamFinished] = useState(false);

  const timeLeft = useExamTimer(examSeconds, isPaused, examFinished, exam.id);
  useSaveProgress({ answers, flagged, currentQIndex, timeLeft }, examFinished, exam.id);

  const currentQuestion = questions[currentQIndex];
  const selectedId = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isChecked = currentQuestion ? checked[currentQuestion.id] === true : false;
  const isCorrect = isAnswerCorrect(currentQuestion, selectedId);
  const isLast = currentQIndex === totalQuestions - 1;
  const modalOpen = isPaused || showGrid || showConfirmSubmit || examFinished;

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const answeredPercentage = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const correctQuestions = questions.filter((q) => isAnswerCorrect(q, answers[q.id]));
  const correctCount = correctQuestions.length;
  const earnedPoints = correctQuestions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

  const handleOptionSelect = (optionId) => {
    if (!currentQuestion || modalOpen || isChecked) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
    playSound("select", soundOn);
  };

  const handleCheck = () => {
    if (!currentQuestion || modalOpen || isChecked || selectedId === undefined) return;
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

  const confirmSubmit = () => {
    setShowConfirmSubmit(false);
    setExamFinished(true);
    clearTime(exam.id);
    clearProgress(exam.id);
    playSound("finish", soundOn);
  };

  useExamKeyboard({
    disabled: modalOpen || !currentQuestion,
    options: currentQuestion?.options ?? [],
    onSelect: handleOptionSelect,
    onEnter: () => (isChecked ? handleContinue() : handleCheck()),
    onNext: () => { if (!isChecked) handleNext(); },
    onPrev: handlePrev,
  });

//   const getApiResponse = () => {
//        const result = getApiResponse();
//     // const result = api.getQuizzes();
//     console.log(result)
//   return result; // 1. Call getQuizzes
// };

// useEffect(() => {
//   getApiResponse(); // 2. Call getApiResponse
// }, []); 
  if (isLoading) {
    return (
      <LayoutWrapper isLoggedIn={isLoggedIn}>
        <div className="min-h-screen bg-white flex items-center justify-center">
          <p className="text-sm text-brand-slate">Loading exam...</p>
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
            exam={exam}
            answers={answers}
            correctCount={correctCount}
            answeredCount={answeredCount}
            totalQuestions={totalQuestions}
            earnedPoints={earnedPoints}
            totalPoints={exam.totalPoints}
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
                onCancel={() => setShowConfirmSubmit(false)}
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
