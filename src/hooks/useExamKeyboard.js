import { useEffect } from "react";

// A–E (or 1–5) select an option, Enter checks/continues, ← → navigate
export default function useExamKeyboard({ disabled, options = [], onSelect, onEnter, onNext, onPrev }) {
  useEffect(() => {
    const onKey = (e) => {
      if (disabled || e.metaKey || e.ctrlKey || e.altKey) return;

      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
        return;
      }

      const key = e.key.toUpperCase();
      const matchedOption = options.find(
        (opt, idx) =>
          String(opt.label ?? "").toUpperCase() === key ||
          String(opt.orderIndex ?? idx + 1) === key
      );

      if (matchedOption) {
        onSelect(matchedOption.id);
      } else if (e.key === "Enter") {
        e.preventDefault();
        onEnter();
      } else if (e.key === "ArrowRight") {
        onNext();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [disabled, options, onSelect, onEnter, onNext, onPrev]);
}
