export default function ProgressTrack({ percentage, dark = false }) {
  return (
    <div className={`w-full shrink-0 h-2 rounded-full overflow-hidden ${dark ? "bg-white/15" : "bg-[#E2E8F0]"}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${dark ? "bg-sky-1" : "bg-sky-2"}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}