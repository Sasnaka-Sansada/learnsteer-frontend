import { Pause, Play, HelpCircle } from "lucide-react";
import { btnBase, btn } from "../../styles/examTokens";

export function PauseModal({ onResume }) {
  return (
    <div className="fixed inset-0 bg-brand-ink/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[26px] max-w-md w-full p-8 shadow-pill-lg text-center border border-[#C3C6D7] flex flex-col items-center">
        <div className="w-14 h-14 bg-sky-2/10 rounded-[16px] flex items-center justify-center text-sky-2 mb-5">
          <Pause className="w-7 h-7 fill-current" />
        </div>
        <h2 className="font-heading text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] mb-2">Exam paused</h2>
        <p className="text-brand-slate text-[14px] font-medium mb-6 leading-[1.6]">
          Your timer is paused. Take a breath, then jump back in when you're ready.
        </p>
        <button onClick={onResume} className={`${btnBase} ${btn.primary} w-full py-3.5 px-6`}>
          <Play className="w-4 h-4 fill-current" />
          <span>Resume</span>
        </button>
      </div>
    </div>
  );
}

export function ConfirmSubmitModal({ answeredCount, totalQuestions, isSubmitting = false, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-brand-ink/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[26px] max-w-md w-full p-8 shadow-pill-lg text-center border border-[#C3C6D7] flex flex-col items-center">
        <div className="w-14 h-14 bg-[#D9492F]/10 rounded-[16px] flex items-center justify-center text-[#D9492F] mb-5">
          <HelpCircle className="w-7 h-7" />
        </div>
        <h2 className="font-heading text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] mb-2">Finish exam?</h2>
        <p className="text-brand-slate text-[14px] font-medium mb-6 leading-[1.6]">
          You've answered <strong className="text-brand-ink">{answeredCount}</strong> of{" "}
          <strong className="text-brand-ink">{totalQuestions}</strong> questions. Submit now?
        </p>
        <div className="flex flex-col gap-2.5 w-full">
          <button onClick={onCancel} disabled={isSubmitting} className={`${btnBase} ${btn.primary} w-full py-3.5 px-6`}>Keep going</button>
          <button onClick={onConfirm} disabled={isSubmitting} className={`${btnBase} ${btn.danger} w-full py-3.5 px-6`}>
            {isSubmitting ? "Submitting..." : "Submit exam"}
          </button>
        </div>
      </div>
    </div>
  );
}