import { useEffect } from "react";

// A–E select, Enter check/continue, ← → navigate
export default function useExamKeyboard({ disabled, optionIds, onSelect, onEnter, onNext, onPrev }) {
  useEffect(() => {
    const onKey = (e) => {
      if (disabled || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (optionIds.includes(key)) onSelect(key);
      else if (e.key === "Enter") { e.preventDefault(); onEnter(); }
      else if (e.key === "ArrowRight") onNext();
      else if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}
