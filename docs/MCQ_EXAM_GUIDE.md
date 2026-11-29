# MCQ Exam Room — Developer & Maintenance Guide

This guide explains how `MCQExamRoom` works with the `apiResponse` format from `src/data/mockQuestions.js`, which files control each part of the exam, and how to make common changes quickly.

---

## 1. Quick File Map

| File | Responsibility |
| :--- | :--- |
| `src/data/mockQuestions.js` | Contains `apiResponse` (sample API payload), `initialAnswers`, and `initialFlagged`. |
| `src/utils/examHelpers.js` | **Single source of truth** for normalizing `apiResponse`, option labels (`A–E` / `1–5`), correctness checks (`is_correct`), time formatting, and API submission formatting. |
| `src/pages/MCQExamRoom.jsx` | Main exam controller: loads & normalizes exam data, manages answers/flags/checked state, timer, keyboard shortcuts, modals, and results screen. |
| `src/hooks/useExamTimer.js` | Countdown timer saved per exam ID in `localStorage` (`mcq_timer_v2_<examId>`). |
| `src/hooks/useExamProgress.js` | Auto-saves `{ answers, flagged, currentQIndex, timeLeft }` per exam ID (`mcq_progress_v2_<examId>`). |
| `src/hooks/useExamKeyboard.js` | Keyboard shortcuts: `A–E` or `1–5` select an option, `Enter` checks/continues, `←`/`→` navigate questions. |
| `src/components/exam/ExamHeader.jsx` | Sticky top bar: end exam button, answered count, paper title, streak badge, timer, sound toggle, pause toggle, and progress bar. |
| `src/components/exam/QuestionPanel.jsx` | Question header (`Question X of Y`, unit badge, marks, flag toggle), Markdown + KaTeX math question text, optional reference image, and option buttons (with optional option images). |
| `src/components/exam/ExamFooter.jsx` | `FooterBar` (Previous / All / Next / Finish) and `FeedbackBar` (shown when a question is checked). |
| `src/components/exam/NavigatorSheet.jsx` | "All questions" modal grid showing Answered, Unanswered, Flagged, Correct, Incorrect, and Current status. |
| `src/components/exam/ExamModals.jsx` | `PauseModal` and `ConfirmSubmitModal`. |
| `src/components/exam/ResultScreen.jsx` | Post-exam summary screen (logged-in answer explanations + review/marking scheme buttons, or guest registration upsell with locked preview). |
| `src/pages/ExamResults&Review.jsx` | Detailed question-by-question review page receiving `{ exam, answers, ... }` via router `location.state`. |
| `src/styles/examTokens.js` | Shared Tailwind class tokens for buttons, cards, option states, and navigator grid states. |

---

## 2. How `apiResponse` Maps to the UI

All raw API fields are converted once by `normalizeExamData(rawResponse)` in `src/utils/examHelpers.js`:

### Exam Level (`apiResponse.data`)
| API Field | Normalized Field | Where Used |
| :--- | :--- | :--- |
| `id` | `exam.id` | Scopes `localStorage` progress & timer keys (`*_v2_<id>`), and `quiz_id` on submit |
| `title` | `exam.title` | `ExamHeader`, `ResultScreen` |
| `description` | `exam.description` | `ResultScreen` subtitle |
| `duration_min` | `exam.durationMin`, `exam.durationSeconds` | `useExamTimer` (in seconds: `duration_min * 60`) |
| `marking_scheme_url` | `exam.markingSchemeUrl` | `ResultScreen` ("Marking scheme" button for logged-in users) |
| `questions` | `exam.questions` | Sorted by `order_index` ascending |

### Question Level (`apiResponse.data.questions[]`)
| API Field | Normalized Field | Where Used |
| :--- | :--- | :--- |
| `id` | `q.id` | Key for `answers[q.id]`, `flagged[q.id]`, `checked[q.id]` |
| `order_index` | `q.number`, `q.orderIndex` | `Question X of Y`, `NavigatorSheet` buttons |
| `points` | `q.points` | Marks badge in `QuestionPanel` & total marks in `ResultScreen` |
| `unit_name` | `q.unitName` | Unit pill in `QuestionPanel` & unit breakdown in `ExamResults&Review` |
| `text_markdown` | `q.content` | Rendered with `ReactMarkdown` + `remarkMath` + `rehypeKatex` |
| `image_url` | `q.imageUrl` | Reference diagram in `QuestionPanel` (shown only when non-null) |
| `metadata.image_caption` | `q.imageCaption` | Optional caption under the reference diagram |
| `explanations` | `q.explanations` | `FeedbackBar`, `ResultScreen` preview, `ExamResults&Review` |

### Option Level (`question.options[]`)
| API Field | Normalized Field | Where Used |
| :--- | :--- | :--- |
| `id` | `opt.id` | Stored in `answers[q.id]` (e.g., `5004`) |
| `order_index` | `opt.orderIndex` | Used to sort options and generate `opt.label` (`A–E` or `1–5`) |
| *(generated)* | `opt.label` | Badge text on option buttons (`A`, `B`, `C`, `D`, `E`) and keyboard shortcut matching |
| `text` | `opt.text` | Rendered with Markdown + math support |
| `image_url` | `opt.imageUrl` | Optional option image (shown only when non-null) |
| `is_correct` | `opt.isCorrect` | Used by `getCorrectIds(q)` & `isAnswerCorrect(q, selectedId)` |

---

## 3. Common Changes (Step-by-Step)

### A. Switch option badges from `A, B, C, D, E` to `1, 2, 3, 4, 5`
Open `src/utils/examHelpers.js` and change `EXAM_CONFIG.optionLabelStyle`:
```js
export const EXAM_CONFIG = {
  optionLabelStyle: "number", // change "letter" -> "number"
  defaultDurationMin: 30,
  defaultPointsPerQuestion: 4,
};
```
No other files need to be edited. Keyboard shortcuts (`1–5` and `A–E`) continue working automatically.

---

### B. Connect `MCQExamRoom` to a live backend API instead of `mockQuestions.js`
1. **Pass data from another page** (already supported):
   ```js
   navigate("/mcq-exam", { state: { examData: responseFromBackend } });
   ```
2. **Or fetch inside `MCQExamRoom.jsx`** using `api.startQuiz(quizId)` from `src/services/api.js`:
   - Read `quizId` (e.g., from `useParams()` or `location.state?.quizId`).
   - Fetch `const res = await api.startQuiz(quizId);` and pass `res` into `normalizeExamData(res)`.
3. **To submit answers to the backend** when `confirmSubmit` runs in `MCQExamRoom.jsx`:
   - `examHelpers.js` already includes `buildSubmissionPayload(exam, answers, startedAt)`:
     ```js
     const payload = buildSubmissionPayload(exam, answers, startedAt);
     await api.submitQuiz(payload);
     ```

---

### C. Backend renamed a field in `apiResponse`
You only need to edit `normalizeExamData`, `normalizeQuestion`, or `normalizeOption` in `src/utils/examHelpers.js`. Components only read the normalized fields (`q.content`, `q.points`, `opt.label`, `opt.isCorrect`, etc.).

---

### D. Show an explicit "Check Answer" button in the footer
Currently `FooterBar` in `src/components/exam/ExamFooter.jsx` shows `Previous`, `All`, and `Next / Finish` (students can still trigger Check by pressing `Enter`).
To show a **Check** button in the footer:
1. Pass `hasSelection={selectedId !== undefined}` and `handleCheck={handleCheck}` from `MCQExamRoom.jsx` to `<FooterBar />`.
2. Add a `<button onClick={handleCheck} disabled={!hasSelection || disabled}>Check</button>` inside `FooterBar` in `src/components/exam/ExamFooter.jsx`.

---

### E. Change colors, card styles, or button styles
Edit `src/styles/examTokens.js`:
- `btn`: primary / neutral / danger / success button variants
- `OPTION_STYLES`: `idle`, `selected`, `correct`, `wrong`, `dim`
- `GRID_STYLES`: `NavigatorSheet` question tile colors

---

### F. Reset cached exam progress during testing
Progress and timer are stored per exam ID in browser `localStorage`:
- `mcq_progress_v2_<examId>`
- `mcq_timer_v2_<examId>`

You can clear them via DevTools -> Application -> Local Storage, or bump `v2` to `v3` in `src/hooks/useExamProgress.js` and `src/hooks/useExamTimer.js` when deploying breaking question changes.
