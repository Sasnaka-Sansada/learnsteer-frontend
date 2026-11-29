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
 * Normalizes a single question object from `apiResponse` into a consistent shape.
 */
export const normalizeQuestion = (q, index = 0) => {
  const sortedRawOptions = [...(q.options || [])].sort(
    (a, b) => (a.order_index ?? 0) - (b.order_index ?? 0)
  );
  const options = sortedRawOptions.map((opt, optIdx) => normalizeOption(opt, optIdx));

  return {
    id: q.id,
    quizId: q.quiz_id ?? q.quizId ?? null,
    type: q.type ?? "STANDARD",
    number: q.order_index ?? q.number ?? index + 1,
    orderIndex: q.order_index ?? q.number ?? index + 1,
    points: q.points ?? q.marks ?? EXAM_CONFIG.defaultPointsPerQuestion,
    content: q.text_markdown ?? q.text ?? q.content ?? "",
    imageUrl: q.image_url ?? q.imageUrl ?? null,
    imageCaption: q.metadata?.image_caption ?? q.imageCaption ?? null,
    unitName: q.unit_name ?? q.unitName ?? "",
    metadata: q.metadata ?? {},
    options,
    explanations: Array.isArray(q.explanations) ? q.explanations : [],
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
    markingSchemeUrl: payload.marking_scheme_url ?? null,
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

export const getCorrectId = (q) => getCorrectIds(q)[0] ?? null;

export const getCorrectOptions = (q) => {
  const correctIds = getCorrectIds(q);
  return (q?.options || []).filter((opt) => correctIds.includes(opt.id));
};

export const isAnswerCorrect = (q, selectedOptionId) => {
  if (selectedOptionId === undefined || selectedOptionId === null) return false;
  return getCorrectIds(q).includes(selectedOptionId);
};

/**
 * Formats answers into the payload expected by `api.submitQuiz(payload)`.
 */
export const buildSubmissionPayload = (exam, answers, startedAt) => ({
  quiz_id: exam.id,
  started_at: startedAt || new Date().toISOString(),
  completed_at: new Date().toISOString(),
  answers: Object.entries(answers).map(([questionId, selectedOptionId]) => ({
    question_id: Number(questionId) || questionId,
    selected_option: String(selectedOptionId),
  })),
});

export const formatTime = (seconds) => {
  const safe = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};
