
import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Flag } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import Sticker from "../../assets/lottie/red_hair_girl_sticker.json";
import LottiePlayer from "../LottiePlayer";
import { getCorrectIds } from "../../utils/examHelpers";
import {
  card,
  insetBox,
  pillBadge,
  focusRing,
  lift,
  OPTION_STYLES,
} from "../../styles/examTokens";

const MarkdownText = ({ text, className = "" }) => {
  if (!text) return null;

  return (
    <div
      className={`[&_p]:mb-2 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2 [&_li]:my-0.5 [&_strong]:font-extrabold ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[
          [
            rehypeKatex,
            {
              strict: "ignore",
              throwOnError: false,
            },
          ],
        ]}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
};

const SpeechBubble = ({ children }) => (
  <div className="relative flex-1 w-full">
    <div className="hidden lg:hidden sm:block absolute left-[-7px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#F8FAFC] border-l border-b border-[#E2E8F0] rotate-45" />

    <div
      className={`relative ${insetBox} p-4 md:p-5 font-heading text-[16px] md:text-[18px] font-bold text-brand-ink tracking-[-0.015em] leading-snug`}
    >
      <MarkdownText text={children} />
    </div>
  </div>
);

const OptionButton = ({ opt, state, disabled, onSelect }) => {
  const [optImgError, setOptImgError] = useState(false);

  useEffect(() => {
    setOptImgError(false);
  }, [opt.imageUrl]);

  const s = OPTION_STYLES[state];

  const hasOptImg = Boolean(
    opt.imageUrl && String(opt.imageUrl).trim() && !optImgError
  );

  return (
    <button
      type="button"
      onClick={() => onSelect(opt.id)}
      disabled={disabled}
      className={`group w-full text-left flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-[20px] border transition-all duration-200 disabled:cursor-not-allowed active:scale-[0.99] ${focusRing} ${s.card}`}
    >
      <div
        className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-[14px] flex items-center justify-center text-sm font-extrabold border transition-transform group-hover:scale-105 ${s.badge}`}
      >
        {state === "correct" ? (
          <CheckCircle className="w-5 h-5" />
        ) : state === "wrong" ? (
          <XCircle className="w-5 h-5" />
        ) : (
          opt.label
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col gap-2">
        {opt.text && (
          <div className={`text-[14px] md:text-[15px] font-bold leading-snug ${s.text}`}>
            <MarkdownText text={opt.text} />
          </div>
        )}

        {hasOptImg && (
          <img
            src={opt.imageUrl}
            alt={`Option ${opt.label} illustration`}
            onError={() => setOptImgError(true)}
            className="max-h-36 w-auto self-start object-contain rounded-lg border border-[#E2E8F0] bg-white p-1"
          />
        )}
      </div>
    </button>
  );
};

const ReferenceImage = ({ imageUrl, caption }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  if (!imageUrl || !String(imageUrl).trim() || imgError) {
    return null;
  }

  return (
    <div className={`${insetBox} overflow-hidden flex flex-col`}>
      <div className="p-4 flex justify-center bg-[#EEF1F5]">
        <img
          src={imageUrl}
          alt="Question reference diagram"
          onError={() => setImgError(true)}
          className="max-w-full h-auto max-h-[220px] object-contain rounded-xl border border-[#E2E8F0] bg-white"
        />
      </div>

      {caption && (
        <div className="border-t border-[#E2E8F0] px-4 py-3 text-center text-xs md:text-[13px] font-semibold text-brand-slate">
          {caption}
        </div>
      )}
    </div>
  );
};

const FlagToggle = ({ isFlagged, disabled, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    disabled={disabled}
    aria-label="Flag for review"
    className={`${pillBadge} ${lift} ${focusRing} ${
      isFlagged
        ? "text-[#B05E12] bg-[#FFB25A]/25 border-[#B05E12]/40"
        : "text-brand-slate bg-[#F8FAFC] border-[#E2E8F0] hover:bg-[#FFB25A]/10"
    }`}
  >
    <Flag className={`w-3.5 h-3.5 ${isFlagged ? "fill-current" : ""}`} />

    <span>{isFlagged ? "Flagged" : "Flag"}</span>
  </button>
);

export default function QuestionPanel({
  currentQuestion,
  totalQuestions,
  answers,
  isChecked,
  isFlagged,
  examFinished,
  isPaused,
  handleOptionSelect,
  toggleFlag,
}) {
  const locked = examFinished || isPaused || isChecked;

  const selectedId = answers[currentQuestion.id];
  const correctIds = getCorrectIds(currentQuestion);

  const stateFor = (optId) => {
    if (isChecked) {
      if (correctIds.includes(optId)) return "correct";
      if (optId === selectedId) return "wrong";

      return "dim";
    }

    return optId === selectedId ? "selected" : "idle";
  };

  return (
    <main className="flex-1 px-4 md:px-6 pt-4 sm:pt-6 pb-8 flex flex-col items-center">
      <div
        style={{ borderTopColor: "#1E78C8" }}
        className={`${card} border-t-4 w-full max-w-3xl lg:max-w-6xl p-4 sm:p-6 flex flex-col gap-5 sm:gap-6`}
      >
        {/* Question header */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="font-heading font-extrabold text-[18px] sm:text-[20px] text-brand-ink tracking-[-0.02em]">
              Question {currentQuestion.number}

              <span className="text-brand-slate font-bold text-[13px] sm:text-[14px]">
                {" "}of {totalQuestions}
              </span>
            </h1>

            {currentQuestion.unitName && (
              <span
                className={`${pillBadge} text-brand-slate bg-[#F8FAFC] border-[#E2E8F0] normal-case tracking-normal`}
              >
                {currentQuestion.unitName}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className={`${pillBadge} text-sky-2 bg-sky-2/10 border-sky-2/20`}>
              {currentQuestion.points}{" "}
              {Number(currentQuestion.points) === 1 ? "mark" : "marks"}
            </span>

            <FlagToggle
              isFlagged={isFlagged}
              disabled={examFinished || isPaused}
              onToggle={toggleFlag}
            />
          </div>
        </div>

        {/* Question content and answer options */}
        <div
          className={`question lg:grid lg:gap-4 flex justify-evenly gap-3 flex-col ${
            currentQuestion.imageUrl &&
            String(currentQuestion.imageUrl).trim()
              ? "lg:grid-cols-7"
              : "lg:grid-cols-6"
          }`}
        >
          {/* Question content */}
          <div className="flex items-center lg:flex-col col-span-3 gap-3">
            {currentQuestion.imageUrl &&
              String(currentQuestion.imageUrl).trim() && (
                <div className="extra col-span-1 flex justify-center items-center">
                  <ReferenceImage
                    imageUrl={currentQuestion.imageUrl}
                    caption={currentQuestion.imageCaption}
                  />
                </div>
              )}

            {/* Copying and selecting question text is allowed */}
            <SpeechBubble>{currentQuestion.content}</SpeechBubble>
          </div>

          {/* Answer options */}
          <div className="flex flex-col gap-2.5 sm:gap-3 col-span-3 justify-center">
            {currentQuestion.options.map((opt) => (
              <OptionButton
                key={opt.id}
                opt={opt}
                state={stateFor(opt.id)}
                disabled={locked}
                onSelect={handleOptionSelect}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
