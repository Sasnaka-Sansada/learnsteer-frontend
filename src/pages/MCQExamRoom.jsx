import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import SideBarLayout from "../components/SideBarLayout";

import { mockQuestions, initialAnswers, initialFlagged } from "../data/mockQuestions";
import { getCorrectId } from "../utils/examHelpers";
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

const EXAM_SECONDS = 6135; // 01:42:15

export default function MCQExamRoom() {
  const navigate = useNavigate();

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [flagged, setFlagged] = useState(initialFlagged);
  const [checked, setChecked] = useState({});
  const [streak, setStreak] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  const [isPaused, setIsPaused] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [examFinished, setExamFinished] = useState(false);

  const timeLeft = useExamTimer(EXAM_SECONDS, isPaused, examFinished);

  const totalQuestions = mockQuestions.length;
  const currentQuestion = mockQuestions[currentQIndex];
  const correctId = getCorrectId(currentQuestion);
  const selectedId = answers[currentQIndex];
  const isChecked = checked[currentQIndex] === true;
  const isCorrect = selectedId === correctId;
  const isLast = currentQIndex === totalQuestions - 1;
  const modalOpen = isPaused || showGrid || showConfirmSubmit || examFinished;

  const answeredCount = Object.keys(answers).length;
  const answeredPercentage = Math.round((answeredCount / totalQuestions) * 100);
  const correctCount = mockQuestions.filter((q, i) => answers[i] === getCorrectId(q)).length;
  const { isLoggedIn, user } = useAuth();
  const handleOptionSelect = (optionId) => {
    if (modalOpen || isChecked) return;
    setAnswers((prev) => ({ ...prev, [currentQIndex]: optionId }));
    playSound("select", soundOn);
  };

  const handleCheck = () => {
    if (modalOpen || isChecked || selectedId === undefined) return;
    setChecked((prev) => ({ ...prev, [currentQIndex]: true }));
    setStreak((prev) => (isCorrect ? prev + 1 : 0));
    playSound(isCorrect ? "correct" : "wrong", soundOn);
    if (!isCorrect && typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(150);
  };

  const toggleFlag = () => {
    if (modalOpen) return;
    setFlagged((prev) => ({ ...prev, [currentQIndex]: !prev[currentQIndex] }));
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
    playSound("finish", soundOn);
  };

  useExamKeyboard({
    disabled: modalOpen,
    optionIds: currentQuestion.options.map((o) => o.id),
    onSelect: handleOptionSelect,
    onEnter: () => (isChecked ? handleContinue() : handleCheck()),
    onNext: () => { if (!isChecked) handleNext(); },
    onPrev: handlePrev,
  });

  useEffect(()=>{
    console.log(isLoggedIn);
    console.log(user)
  })

  
  return (
    <div className="min-h-screen bg-page flex flex-col font-sans text-brand-navy relative selection:bg-sky-1/25 selection:text-sky-deep">
       
      <LayoutWrapper isLoggedIn={isLoggedIn} >

        <Keyframes />

      <ExamHeader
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
        currentQIndex={currentQIndex}
        currentQuestion={currentQuestion}
        totalQuestions={totalQuestions}
        isChecked={isChecked}
        isFlagged={flagged[currentQIndex] === true}
        examFinished={examFinished}
        isPaused={isPaused}
        handleOptionSelect={handleOptionSelect}
        toggleFlag={toggleFlag}
      />

      {isChecked ? (
        <FeedbackBar
          isCorrect={isCorrect}
          correctOption={currentQuestion.options.find((o) => o.id === correctId)}
          isLast={isLast}
          onContinue={handleContinue}
        />
      ) : (
        <FooterBar
          currentQIndex={currentQIndex}
          totalQuestions={totalQuestions}
          hasSelection={selectedId !== undefined}
          disabled={examFinished || isPaused}
          handlePrev={handlePrev}
          handleNext={isLast ? handleEndExam :handleNext}
          handleCheck={handleCheck}
          openGrid={() => setShowGrid(true)}
        />
      )}

      {showGrid && (
        <NavigatorSheet
          questions={mockQuestions}
          answers={answers}
          flagged={flagged}
          checked={checked}
          currentQIndex={currentQIndex}
          answeredCount={answeredCount}
          totalQuestions={totalQuestions}
          answeredPercentage={answeredPercentage}
          onSelect={(idx) => { setCurrentQIndex(idx); setShowGrid(false); playSound("nav", soundOn); }}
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

      {examFinished && (
        <ResultScreen
          correctCount={correctCount}
          answeredCount={answeredCount}
          totalQuestions={totalQuestions}
          navigate={navigate}
          isLoggedIn={isLoggedIn}
        />
      )}
      </LayoutWrapper> 
     
    </div>
  );
}

const LayoutWrapper = ({ isLoggedIn, children }) => {
  return isLoggedIn ? <SideBarLayout>{children}</SideBarLayout> : <>{children}</>;
};