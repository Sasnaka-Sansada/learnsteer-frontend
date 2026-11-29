import { useState, useEffect } from "react";

const getTimerKey = (examId = "default") => `mcq_timer_v2_${examId}`;

function readSavedTime(examId) {
  try {
    const stored = localStorage.getItem(getTimerKey(examId));
    if (stored === null || stored.trim() === "" || isNaN(Number(stored))) {
      return null;
    }
    return Math.max(0, Number(stored));
  } catch {
    return null;
  }
}

export const clearTime = (examId = "default") => {
  try {
    localStorage.removeItem(getTimerKey(examId));
  } catch {
    // Ignore storage errors
  }
};

export default function useExamTimer(initialSeconds = 1800, isPaused, examFinished, examId = "default") {
  const examKey = `${examId}:${initialSeconds}`;
  const [prevExamKey, setPrevExamKey] = useState(examKey);
  const [timeLeft, setTimeLeft] = useState(() => {
    const savedTime = readSavedTime(examId);
    return savedTime === null ? initialSeconds : savedTime;
  });

  // Reset timer cleanly when switching to a different exam
  if (prevExamKey !== examKey) {
    setPrevExamKey(examKey);
    const savedTime = readSavedTime(examId);
    setTimeLeft(savedTime === null ? initialSeconds : savedTime);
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

  // Save current time on every tick (keeps state across refreshes)
  useEffect(() => {
    try {
      localStorage.setItem(getTimerKey(examId), String(timeLeft));
    } catch {
      // Ignore storage errors
    }
  }, [timeLeft, examId]);

  return timeLeft;
}
