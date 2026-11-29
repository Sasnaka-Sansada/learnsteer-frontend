import { useEffect } from "react";

// Key is scoped per exam ID so multiple papers never overwrite each other's progress.
const getStorageKey = (examId = "default") => `mcq_progress_v2_${examId}`;

export const loadProgress = (examId = "default") => {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(examId)));
  } catch {
    return null;
  }
};

export const clearProgress = (examId = "default") => {
  try {
    localStorage.removeItem(getStorageKey(examId));
  } catch {
    // Ignore storage quota/privacy errors
  }
};

export default function useSaveProgress(state, disabled, examId = "default") {
  const { answers, flagged, currentQIndex, timeLeft } = state;

  useEffect(() => {
    if (disabled) return;
    try {
      localStorage.setItem(
        getStorageKey(examId),
        JSON.stringify({ answers, flagged, currentQIndex, timeLeft })
      );
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [answers, flagged, currentQIndex, timeLeft, disabled, examId]);
}
