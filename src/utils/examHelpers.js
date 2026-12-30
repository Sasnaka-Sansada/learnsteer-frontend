/**
 * Quick settings you can change without touching component logic.
 * - optionLabelStyle: "letter" -> A, B, C, D, E | "number" -> 1, 2, 3, 4, 5
 */
export const EXAM_CONFIG = {
  optionLabelStyle: "letter",
  defaultDurationMin: 30,
  defaultPointsPerQuestion: 4,
};

/**
 * Converts an option's 1-based order_index (or array index) into a display badge
 * such as "A", "B", "C", "D", "E" (or "1", "2", "3"... if optionLabelStyle === "number").
 */
export const getOptionLabel = (option, index = 0) => {
  const position = Number(option?.order_index ?? option?.orderIndex ?? index + 1);
  if (EXAM_CONFIG.optionLabelStyle === "number") {
    return String(position);
  }
  if (position >= 1 && position <= 26) {
    return String.fromCharCode(64 + position);
  }
  return String(position);
};

/**
 * Normalizes a single option object from `apiResponse` into a consistent shape.
 */
export const normalizeOption = (opt, index = 0) => ({
  id: opt.id,
  questionId: opt.question_id ?? opt.questionId ?? null,
  orderIndex: opt.order_index ?? opt.orderIndex ?? index + 1,
  label: opt.label ?? getOptionLabel(opt, index),
  text: opt.text_markdown ?? opt.text ?? "",
  imageUrl: opt.image_url ?? opt.imageUrl ?? null,
  isCorrect: Boolean(opt.is_correct ?? opt.isCorrect),
  metadata: opt.metadata ?? {},
});

/**
 * Parses a multi-paragraph numbered explanation string (e.g. "(1) ...\n\n(2) ...")
 * into structured explanation items when `q.explanations` is not provided.
 */
export const parseExplanationText = (text) => {
  if (typeof text !== "string" || !text.trim()) return [];
  const trimmed = text.trim();
  const blocks = trimmed.split(/\n+(?=\(\d+\)\s*)/);
  if (blocks.length <= 1 || !blocks.every((b) => /^\(\d+\)\s*/.test(b))) {
    return [];
  }
  return blocks.map((block) => {
    const match = block.match(/^(\(\d+\))\s*([\s\S]*)$/);
    const label = match ? match[1] : "";
    const body = match ? match[2].trim() : block.trim();
    const isCorrect = /\(නිවැරදි පිළිතුර\)|\(correct answer\)/i.test(body);
    return { label, text: body, is_correct: isCorrect };
  });
};

/**
 * Normalizes a single question object from `apiResponse` into a consistent shape.
 */
export const normalizeQuestion = (q, index = 0) => {
  const sortedRawOptions = [...(q.options || [])].sort(
    (a, b) => (a.order_index ?? 0) - (b.order_index ?? 0)
  );
  const options = sortedRawOptions.map((opt, optIdx) => normalizeOption(opt, optIdx));
  const rawExplanation = typeof q.explanation === "string" ? q.explanation : "";
  const structuredExplanations =
    Array.isArray(q.explanations) && q.explanations.length > 0
      ? q.explanations.map((exp) => ({
          ...exp,
          is_correct: Boolean(exp.is_correct ?? exp.isCorrect),
        }))
      : parseExplanationText(rawExplanation);

  return {
    id: q.id,
    quizId: q.quiz_id ?? q.quizId ?? null,
    type: q.type ?? "STANDARD",
    number: q.number ?? index + 1,
    orderIndex: q.order_index ?? q.number ?? index,
    points: q.points ?? q.marks ?? EXAM_CONFIG.defaultPointsPerQuestion,
    content: q.text_markdown ?? q.text ?? q.content ?? "",
    imageUrl: q.image_url ?? q.imageUrl ?? null,
    imageCaption: q.metadata?.image_caption ?? q.imageCaption ?? null,
    wiwaranaImageUrl: q.wiwarana_image_url ?? q.wiwaranaImageUrl ?? null,
    explanation: rawExplanation,
    unitName: q.unit_name ?? q.unitName ?? "",
    metadata: q.metadata ?? {},
    options,
    explanations: structuredExplanations,
  };
};

/**
 * Normalizes the full `apiResponse` payload (`{ data: { ... } }` or inner `data`).
 * All exam components read from this normalized structure.
 */
export const normalizeExamData = (rawResponse) => {
  const payload = Array.isArray(rawResponse)
    ? { questions: rawResponse }
    : rawResponse?.data ?? rawResponse ?? {};

  const sortedRawQuestions = [...(payload.questions || [])].sort(
    (a, b) => (a.order_index ?? 0) - (b.order_index ?? 0)
  );
  const questions = sortedRawQuestions.map((q, idx) => normalizeQuestion(q, idx));

  const durationMin = Number(payload.duration_min) > 0
    ? Number(payload.duration_min)
    : EXAM_CONFIG.defaultDurationMin;

  const totalPoints = questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

  return {
    id: payload.id ?? "default",
    title: payload.title ?? "Practice MCQ Exam",
    description: payload.description ?? "",
    medium: payload.medium ?? "",
    stream: Array.isArray(payload.stream) ? payload.stream : [],
    durationMin,
    durationSeconds: durationMin * 60,
    markingSchemeUrl: payload.marking_scheme_url || null,
    subjectId: payload.subject_id ?? null,
    unitId: payload.unit_id ?? null,
    isMock: Boolean(payload.is_mock),
    sessionNumber: payload.session_number ?? null,
    totalPoints,
    questions,
  };
};

/**
 * Returns all option IDs marked `is_correct: true` for a question from the API response.
 */
export const getCorrectIds = (q) => {
  if (!q) return [];
  const fromOptions = (q.options || [])
    .filter((opt) => opt.isCorrect || opt.is_correct)
    .map((opt) => opt.id);

  if (fromOptions.length > 0) return fromOptions;

  return q.correctId !== undefined && q.correctId !== null ? [q.correctId] : [];
};

export const hasAnswerKey = (q) =>
  getCorrectIds(q).length > 0 || typeof q?.serverIsCorrect === "boolean";

export const examHasAnswerKeys = (exam) =>
  (exam?.questions || []).some((q) => hasAnswerKey(q));

export const getCorrectId = (q) => getCorrectIds(q)[0] ?? null;

export const getCorrectOptions = (q) => {
  const correctIds = getCorrectIds(q);
  return (q?.options || []).filter((opt) => correctIds.includes(opt.id));
};

export const isAnswerCorrect = (q, selectedOptionId) => {
  if (selectedOptionId === undefined || selectedOptionId === null) return false;
  const correctIds = getCorrectIds(q);
  if (correctIds.length > 0) return correctIds.includes(selectedOptionId);
  return q?.serverIsCorrect === true;
};

/**
 * Converts a selected option ID (or label/index) to the lowercase option letter
 * ("a", "b", "c", "d", "e") expected by `POST /create_submission`.
 */
export const optionIdToLetter = (question, selectedOptionId) => {
  if (selectedOptionId === undefined || selectedOptionId === null) return "";
  const options = question?.options || [];
  const idx = options.findIndex((opt) => String(opt.id) === String(selectedOptionId));
  if (idx >= 0) {
    return String.fromCharCode(97 + idx);
  }
  const str = String(selectedOptionId).trim();
  if (/^[a-z]$/i.test(str)) {
    return str.toLowerCase();
  }
  return str;
};

/**
 * Converts a lowercase option letter ("a", "b", ...) from `GET /get_submissions`
 * back to the corresponding option ID in `question.options`.
 */
export const optionLetterToId = (question, letter) => {
  if (typeof letter !== "string") return undefined;
  const trimmed = letter.trim().toLowerCase();
  if (!/^[a-z]$/.test(trimmed)) return undefined;
  const idx = trimmed.charCodeAt(0) - 97;
  return question?.options?.[idx]?.id;
};

/**
 * Formats answers into the payload expected by `api.submitQuiz(payload)`.
 */
export const buildSubmissionPayload = (exam, answers, startedAt) => {
  const questionById = new Map(
    (exam?.questions || []).map((q) => [String(q.id), q])
  );

  return {
    quiz_id: Number(exam.id) || exam.id,
    started_at: startedAt || new Date().toISOString(),
    completed_at: new Date().toISOString(),
    answers: Object.entries(answers)
      .filter(([, selectedOptionId]) => selectedOptionId !== undefined && selectedOptionId !== null)
      .map(([questionId, selectedOptionId]) => {
        const q = questionById.get(String(questionId));
        return {
          question_id: Number(questionId) || questionId,
          selected_option: optionIdToLetter(q, selectedOptionId),
        };
      }),
  };
};

/**
 * Finds the matching submission entry from `api.getQuizHistory()` (`GET /get_submissions`).
 */
export const findMatchingSubmission = (historyResponse, quizId, submissionId = null) => {
  const list = Array.isArray(historyResponse)
    ? historyResponse
    : Array.isArray(historyResponse?.data)
    ? historyResponse.data
    : [];

  if (!list.length) return null;

  if (submissionId !== null && submissionId !== undefined) {
    const exact = list.find((item) => String(item?.id) === String(submissionId));
    if (exact) return exact;
  }

  const matches = list.filter(
    (item) => String(item?.quiz_id ?? item?.quiz?.id) === String(quizId)
  );
  if (!matches.length) return null;

  return [...matches].sort((a, b) => {
    const timeDiff =
      new Date(b.created_at || b.completed_at || 0).getTime() -
      new Date(a.created_at || a.completed_at || 0).getTime();
    if (timeDiff !== 0) return timeDiff;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  })[0];
};

/**
 * Normalizes a `POST /create_submission` or `GET /get_submissions` submission object
 * and merges per-question grading, correct answers, and wiwarana explanations
 * back into the normalized exam object.
 */
export const applySubmissionResult = (exam, rawSubmission) => {
  const data = rawSubmission?.data ?? rawSubmission ?? {};
  const baseExam =
    (!exam?.questions?.length && data?.quiz)
      ? normalizeExamData(data.quiz)
      : exam;

  const resultList =
    data.answers ?? data.results ?? data.question_results ?? data.questions ?? [];

  const resultByQId = new Map();
  if (Array.isArray(resultList)) {
    resultList.forEach((item) => {
      const qId = item?.question_id ?? item?.id;
      if (qId !== undefined && qId !== null) {
        resultByQId.set(String(qId), item);
      }
    });
  }

  const gradedQuestions = (baseExam?.questions || []).map((q) => {
    const item = resultByQId.get(String(q.id));
    if (!item) return q;

    const correctFromArray = Array.isArray(item.correct_answers)
      ? item.correct_answers.map((ca) => String(ca?.id ?? ca)).filter(Boolean)
      : [];
    const correctOptId =
      item.correct_option_id ?? item.correct_option ?? item.correctOptionId ?? null;
    const correctIds = correctFromArray.length > 0
      ? correctFromArray
      : Array.isArray(item.correct_option_ids)
      ? item.correct_option_ids.map(String)
      : correctOptId !== null && correctOptId !== undefined
      ? [String(correctOptId)]
      : [];

    const correctAnswerText =
      typeof item.correct_answer === "string" ? item.correct_answer.trim() : "";

    const updatedOptions = q.options.map((opt) => ({
      ...opt,
      isCorrect:
        opt.isCorrect ||
        (correctIds.length > 0 && correctIds.includes(String(opt.id))) ||
        (correctIds.length === 0 &&
          correctAnswerText !== "" &&
          opt.text.trim() === correctAnswerText),
    }));

    const mergedExplanation = item.wiwarana ?? item.explanation ?? q.explanation ?? "";
    const mergedExplanations =
      q.explanations?.length > 0
        ? q.explanations
        : parseExplanationText(mergedExplanation);

    return {
      ...q,
      options: updatedOptions,
      explanation: mergedExplanation,
      explanations: mergedExplanations,
      wiwaranaImageUrl: item.wiwarana_image_url ?? q.wiwaranaImageUrl ?? null,
      serverIsCorrect:
        typeof item.is_correct === "boolean"
          ? item.is_correct
          : typeof item.isCorrect === "boolean"
          ? item.isCorrect
          : undefined,
    };
  });

  const gradedExam = { ...baseExam, questions: gradedQuestions };
  const score =
    typeof data.score === "number"
      ? data.score
      : typeof data.earned_points === "number"
      ? data.earned_points
      : null;

  const computedCorrectFromAnswers = Array.isArray(resultList)
    ? resultList.filter((item) => item?.is_correct === true || item?.isCorrect === true).length
    : null;

  const correctCount =
    typeof data.correct_count === "number"
      ? data.correct_count
      : typeof data.correct_answers === "number"
      ? data.correct_answers
      : Array.isArray(resultList) && resultList.some((i) => typeof i?.is_correct === "boolean")
      ? computedCorrectFromAnswers
      : null;

  const totalPoints =
    typeof data.total_points === "number"
      ? data.total_points
      : typeof data.max_score === "number"
      ? data.max_score
      : baseExam.totalPoints;

  return { gradedExam, score, correctCount, totalPoints };
};

export const formatTime = (seconds) => {
  const safe = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

export const sortByUnit = (quizzes) => {
    function getUnit(quiz) {
    const match = quiz.title.match(/\d+/);
    return match ? Number(match[0]) : Infinity;
  }

  return [...quizzes].sort((a, b) => getUnit(a) - getUnit(b));
}