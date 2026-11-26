import { useState, useEffect } from "react";

export default function useExamTimer(initialSeconds, isPaused, examFinished) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (isPaused || timeLeft <= 0 || examFinished) return;
    const id = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(id);
  }, [isPaused, timeLeft, examFinished]);

  return timeLeft;
}