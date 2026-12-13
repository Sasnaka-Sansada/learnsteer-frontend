
import { GraduationCap } from "lucide-react";

export default function SubjectHeader({ muted }) {
  return (
    <div className="mb-7 sm:mb-9">
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-extrabold tracking-wide text-sky-500">
          LEARNSTEER
        </span>

        <GraduationCap size={20} className="text-sky-500" />
      </div>

      <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
        Explore Subjects
      </h1>

      <p className={`mt-2 max-w-2xl text-sm leading-relaxed sm:text-base ${muted}`}>
        Discover your subjects, explore lessons and track your learning
        progress.
      </p>
    </div>
  );
}
