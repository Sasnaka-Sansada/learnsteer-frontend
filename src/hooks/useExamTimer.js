import { useState, useEffect } from "react";

export const clearTime = () => {};

export default function useExamTimer(initialSeconds = 1800, isPaused, examFinished, examId = "default") {
  const examKey = `${examId}:${initialSeconds}`;
  const [prevExamKey, setPrevExamKey] = useState(examKey);
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  // Reset timer cleanly when switching to a different exam
  if (prevExamKey !== examKey) {
    setPrevExamKey(examKey);
    setTimeLeft(initialSeconds);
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
