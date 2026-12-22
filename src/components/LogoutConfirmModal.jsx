import React, { useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import useDialogFocus from "../hooks/useDialogFocus";

export default function LogoutConfirmModal({
  isOpen,
  isLoggingOut = false,
  onCancel,
  onConfirm,
  title = "Log out of Learn-Steer?",
  message = "You will need to sign in again. Exam answers saved on this device will be cleared.",
  examInProgress = false,
}) {
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);
  useDialogFocus(isOpen, dialogRef, cancelRef);

  const onCancelRef = useRef(onCancel);
  useEffect(() => {
    onCancelRef.current = onCancel;
  });

  // Escape belongs to the open dialog: listen in the capture phase and stop it
  // there, so a handler behind the dialog (the mobile menu) cannot take it first.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      if (!isLoggingOut) {
        onCancelRef.current?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, isLoggingOut]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[130] bg-brand-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-confirm-title"
      aria-describedby={examInProgress ? "logout-confirm-message logout-confirm-exam" : "logout-confirm-message"}
      ref={dialogRef}
      onClick={() => {
        if (!isLoggingOut) onCancel?.();
      }}
    >
      <div
        className="bg-white rounded-[26px] max-w-md w-full p-6 sm:p-8 shadow-modal text-center border border-[#C3C6D7] flex flex-col items-center animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-14 h-14 bg-[#D9492F]/10 rounded-2xl flex items-center justify-center text-[#D9492F] mb-5">
          <LogOut className="w-7 h-7" />
        </div>

        <h2
          id="logout-confirm-title"
          className="font-heading text-[22px] sm:text-[24px] font-extrabold text-brand-ink tracking-[-0.02em] mb-2 leading-tight"
        >
          {title}
        </h2>

        <p id="logout-confirm-message" className="text-brand-slate text-[13.5px] sm:text-[14px] font-medium mb-6 leading-[1.6]">
          {message}
        </p>

        {examInProgress && (
          <p
            id="logout-confirm-exam"
            className="-mt-3 mb-6 w-full rounded-xl bg-[#D9492F]/10 px-4 py-3 text-[13px] font-semibold text-[#b83b24] leading-[1.5]"
          >
            You have an exam in progress. If you log out now, its answers saved on this device will be cleared.
          </p>
        )}

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 w-full">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={isLoggingOut}
            className="flex-1 py-3 px-5 rounded-full border border-[#C3C6D7] bg-[#F8FAFC] hover:bg-slate-100 text-brand-ink text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoggingOut}
            className="flex-1 py-3 px-5 rounded-full bg-[#D9492F] hover:bg-[#b83b24] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-pill-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoggingOut ? (
              <>
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                <span>Logging out...</span>
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
