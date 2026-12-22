const PROGRESS_PREFIX = "sasnaka_exam_progress:";
const EXAM_PROGRESS_TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 days

const progressKey = (quizId) => `${PROGRESS_PREFIX}${quizId}`;

const hasValidQuizId = (quizId) =>
  quizId !== undefined && quizId !== null && quizId !== "";

const isProgressExpired = (parsed, now = Date.now()) => {
  if (!parsed || typeof parsed !== "object") return false;
  if (Number.isFinite(parsed.expiresAt)) {
    return now >= parsed.expiresAt;
  }
  if (typeof parsed.startedAt === "string") {
    const startedMs = Date.parse(parsed.startedAt);
    if (Number.isFinite(startedMs)) {
      return now >= startedMs + EXAM_PROGRESS_TTL_MS;
    }
  }
  return false;
};

export const pruneExpiredExamProgress = () => {
  if (typeof window === "undefined") return;
  try {
    const now = Date.now();
    const expiredKeys = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key || !key.startsWith(PROGRESS_PREFIX)) continue;
      try {
        const raw = window.localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : null;
        if (isProgressExpired(parsed, now)) {
          expiredKeys.push(key);
        }
      } catch {
        expiredKeys.push(key);
      }
    }
    expiredKeys.forEach((key) => window.localStorage.removeItem(key));
  } catch (error) {
    console.warn("Unable to prune expired exam progress:", error);
  }
};

export const loadExamProgress = (quizId) => {
  if (!hasValidQuizId(quizId) || typeof window === "undefined") return null;
  pruneExpiredExamProgress();
  try {
    const key = progressKey(quizId);
    const value = window.localStorage.getItem(key);
    if (!value) return null;
    const parsed = JSON.parse(value);
    if (isProgressExpired(parsed)) {
      window.localStorage.removeItem(key);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const saveExamProgress = (quizId, progress) => {
  if (!hasValidQuizId(quizId) || typeof window === "undefined") return;
  try {
    const now = Date.now();
    const payload = {
      ...progress,
      expiresAt: now + EXAM_PROGRESS_TTL_MS,
    };
    window.localStorage.setItem(progressKey(quizId), JSON.stringify(payload));
  } catch (error) {
    console.warn("Unable to save exam progress:", error);
  }
};

export const clearExamProgress = (quizId) => {
  if (!hasValidQuizId(quizId) || typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(progressKey(quizId));
  } catch (error) {
    console.warn("Unable to clear exam progress:", error);
  }
};

export const clearAllExamProgress = () => {
  if (typeof window === "undefined") return;
  try {
    const keysToRemove = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PROGRESS_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
  } catch (error) {
    console.warn("Unable to clear all exam progress:", error);
  }
};

export const hasSavedExamProgress = () => {
  if (typeof window === "undefined") return false;
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key || !key.startsWith(PROGRESS_PREFIX)) continue;
      try {
        const raw = window.localStorage.getItem(key);
        if (raw && !isProgressExpired(JSON.parse(raw))) return true;
      } catch {
        // unreadable entry: ignore
      }
    }
  } catch {
    // storage not available
  }
  return false;
};
