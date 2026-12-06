import { useState, useEffect } from "react";
import { loadExamProgress } from "../utils/examProgressStorage";

export const clearTime = () => {};

const getInitialTime = (examId, initialSeconds) => {
  const saved = loadExamProgress(examId);
  return Number.isFinite(saved?.timeLeft) && saved.timeLeft >= 0
    ? saved.timeLeft
    : initialSeconds;
};

export default function useExamTimer(
  initialSeconds = 1800,
  isPaused,
  examFinished,
  examId = "default",
  resetKey = 0
) {
  const resolvedExamId = examId ?? "default";
  const examKey = `${resolvedExamId}:${initialSeconds}:${resetKey}`;
  const [prevExamKey, setPrevExamKey] = useState(examKey);
  const [timeLeft, setTimeLeft] = useState(() =>
    getInitialTime(resolvedExamId, initialSeconds)
  );

  // Reset timer cleanly when switching to a different exam or retaking
  if (prevExamKey !== examKey) {
    setPrevExamKey(examKey);
    setTimeLeft(getInitialTime(resolvedExamId, initialSeconds));
  }

  const isExpired = timeLeft <= 0;

  // Countdown interval
  useEffect(() => {
    if (isPaused || examFinished || isExpired) return;

    const id = setInterval(() => {
      setTimeLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(id);
  }, [isPaused, examFinished, isExpired]);

  return timeLeft;
}
