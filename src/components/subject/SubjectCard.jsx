
import {
  BookOpen,
  ArrowRight,
  FileText,
  BookMarked,
} from "lucide-react";

export default function SubjectCard({
  subject,
  index,
  cardBg,
  muted,
  onOpen,
}) {
  const id = subject.id ?? subject.subject_id;

  const name =
    subject.name ||
    subject.subject_name ||
    subject.title ||
    "Untitled Subject";

  const rawCompletion = Number(subject.completion_pct);

  const completion = Number.isFinite(rawCompletion)
    ? Math.min(100, Math.max(0, rawCompletion))
    : 0;

  return (
    <button
      key={id ?? `${name}-${index}`}
      type="button"
      onClick={() => onOpen(subject)}
      disabled={id === undefined || id === null}
      className={`group flex min-h-[260px] w-full flex-col rounded-2xl border p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed sm:min-h-[280px] sm:p-5 ${cardBg}`}
    >
      <div className="flex w-full items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 transition group-hover:bg-sky-500 group-hover:text-white">
          <BookOpen size={25} />
        </div>

        <span className="max-w-[60%] truncate rounded-lg bg-sky-500/10 px-3 py-1.5 text-xs font-extrabold text-sky-500">
          {subject.code || "SUBJECT"}
        </span>
      </div>

      <div className="mt-5 w-full">
        <h3 className="font-heading text-xl font-extrabold sm:text-2xl">
          {name}
        </h3>

        <div className={`mt-3 flex flex-wrap gap-2 text-xs font-semibold ${muted}`}>
          {subject.stream && (
            <span className="rounded-full bg-slate-500/10 px-3 py-1.5">
              {subject.stream}
            </span>
          )}

          {subject.medium && (
            <span className="rounded-full bg-slate-500/10 px-3 py-1.5">
              {subject.medium}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 grid w-full grid-cols-2 gap-3 border-t border-slate-500/15 pt-4">
        <div className="flex min-w-0 items-center gap-2">
          <BookMarked size={17} className="shrink-0 text-sky-500" />

          <div>
            <p className="text-sm font-extrabold">
              {subject.total_lessons ?? 0}
            </p>
            <p className={`text-[11px] ${muted}`}>Lessons</p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-2">
          <FileText size={17} className="shrink-0 text-sky-500" />

          <div>
            <p className="text-sm font-extrabold">
              {subject.total_papers ?? 0}
            </p>
            <p className={`text-[11px] ${muted}`}>Papers</p>
          </div>
        </div>
      </div>

      <div className="mt-5 w-full">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className={muted}>Your progress</span>
          <span className="font-bold text-sky-500">{completion}%</span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-500/15">
          <div
            className="h-full rounded-full bg-sky-500 transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex w-full items-center justify-between border-t border-slate-500/15 pt-4">
        <span className="text-xs font-bold text-sky-500 sm:text-sm">
          Explore Subject
        </span>

        <ArrowRight
          size={19}
          className="text-sky-500 transition-transform group-hover:translate-x-1"
        />
      </div>
    </button>
  );
}
