import { CheckCircle, XCircle, Flag } from "lucide-react";
import Sticker from "../../assets/lottie/red_hair_girl_sticker.json";
// import defaultLottieJson from "../assets/lottie/edu.json";
import LottiePlayer from "../LottiePlayer";
import { getCorrectId } from "../../utils/examHelpers";
import { card, insetBox, pillBadge, focusRing, lift, OPTION_STYLES } from "../../styles/examTokens";

const SpeechBubble = ({ children }) => (
  <div className="relative flex-1 w-auto ">
    <div className="absolute left-[-7px]  top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#F8FAFC] border-l border-b border-[#E2E8F0] rotate-45" />
    <h2 className={`relative ${insetBox} p-4 md:p-5 font-heading text-[17px] md:text-[18px] font-extrabold text-brand-ink tracking-[-0.02em] leading-snug`}>
      {children}
    </h2>
  </div>
);

const OptionButton = ({ opt, state, disabled, onSelect }) => {
  const s = OPTION_STYLES[state];
  return (
    <button
      onClick={() => onSelect(opt.id)}
      disabled={disabled}
      className={`group w-full text-left flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-[20px] border transition-all duration-200 disabled:cursor-not-allowed active:scale-[0.99] ${focusRing} ${s.card}`}
    >
      <div className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-[14px] flex items-center justify-center text-sm font-extrabold border transition-transform group-hover:scale-105 ${s.badge}`}>
        {state === "correct" ? <CheckCircle className="w-5 h-5" /> : state === "wrong" ? <XCircle className="w-5 h-5" /> : opt.id}
      </div>
      <span className={`text-[14px] md:text-[15px] font-bold leading-snug ${s.text}`}>{opt.text}</span>
    </button>
  );
};

const ReferenceImage = ({ imageUrl, caption }) => (
  <div className={`${insetBox} overflow-hidden flex flex-col`}>
    <div className="p-4 flex justify-center bg-[#EEF1F5]">
      <img
        src={imageUrl}
        alt="Scientific reference diagram"
        className="max-w-full h-auto max-h-[220px] object-contain rounded-xl border border-[#E2E8F0] bg-white"
      />
      
    </div>
    <div className="border-t border-[#E2E8F0] px-4 py-3 text-center text-xs md:text-[13px] font-semibold text-brand-slate">
      {caption}
    </div>
  </div>
);

const FlagToggle = ({ isFlagged, disabled, onToggle }) => (
  <button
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
  currentQuestion, currentQIndex, totalQuestions,
  answers, isChecked, isFlagged,
  examFinished, isPaused,
  handleOptionSelect, toggleFlag,
}) {
  const locked = examFinished || isPaused || isChecked;
  const selectedId = answers[currentQIndex];
  const correctId = getCorrectId(currentQuestion);

  const stateFor = (optId) => {
    if (isChecked) {
      if (optId === correctId) return "correct";
      if (optId === selectedId) return "wrong";
      return "dim";
    }
    return optId === selectedId ? "selected" : "idle";
  };

  return (
    <main className="flex-1 px-4 md:px-6 pt-4 sm:pt-6 pb-8 flex flex-col items-center ">
      <div
        style={{ borderTopColor: "#1E78C8" }}
        className={`${card} border-t-4 w-full p-3 max-w-3xl lg:max-w-6xl p-4.5 sm:p-6 flex flex-col gap-5 sm:gap-6`}
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="font-heading font-extrabold text-[18px] sm:text-[20px] text-brand-ink tracking-[-0.02em]">
            Question {currentQuestion.number}
            <span className="text-brand-slate font-bold text-[13px] sm:text-[14px]"> of {totalQuestions}</span>
          </h1>
          <div className="flex items-center gap-2">
            <span className={`${pillBadge} text-sky-2 bg-sky-2/10 border-sky-2/20`}>
              {currentQuestion.marks} marks
            </span>
            <FlagToggle isFlagged={isFlagged} disabled={examFinished || isPaused} onToggle={toggleFlag} />
          </div>
        </div>

       <div className={`question lg:grid lg:gap-3 flex justify-evenly gap-2 flex-col   ${currentQuestion.imageUrl ? 'lg:grid-cols-7' : 'lg:grid-cols-6'} `}>
        <div className="flex items-center lg:flex-col col-span-3 ">
           <LottiePlayer 
            animationData={Sticker} 
      speed={1.2} 
      className=" w-72 h-72 " 
          />
          {/* <img src={Sticker} alt="" className="w-[72px] md:w-[120px] shrink-0 object-contain" /> */}
          <SpeechBubble>{currentQuestion.content}</SpeechBubble>
          </div>
          
            {currentQuestion.imageUrl && (
              <div className="extra col-span-1 flex justify-center items-center ">
                <ReferenceImage imageUrl={currentQuestion.imageUrl} caption={currentQuestion.imageCaption} />
                </div>
          )}
          
          
          <div className="flex flex-col gap-2.5 sm:gap-3 col-span-3 ">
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