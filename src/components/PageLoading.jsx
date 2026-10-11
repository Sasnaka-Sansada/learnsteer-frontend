import React from "react";

function PageLoading({ message = "Loading…", className = "" }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`w-full flex flex-col justify-center items-center gap-4 py-16 ${className}`}
    >
      <div className="w-10 h-10 rounded-full border-4 border-[#EEF1F5] border-t-sky-2 animate-spin motion-reduce:animate-none" />
      {message && (
        <p className="text-[15px] font-medium text-brand-slate text-center">{message}</p>
      )}
    </div>
  );
}

export default PageLoading;