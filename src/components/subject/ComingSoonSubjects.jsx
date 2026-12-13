
import {
  FlaskConical,
  Atom,
  Calculator,
} from "lucide-react";

export default function ComingSoonSubjects({ cardBg, muted }) {
  return (
    <>
      <div className="mb-5 mt-10 sm:mt-14">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
            Coming Soon
          </h2>

          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-extrabold tracking-wide text-amber-500">
            UPCOMING
          </span>
        </div>

        <p className={`mt-1 text-sm ${muted}`}>
          More subjects are being prepared for you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <div
          className={`relative flex min-h-[250px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${cardBg}`}
        >
          <span className="absolute right-4 top-4 rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-extrabold text-amber-500">
            COMING SOON
          </span>

          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                <FlaskConical size={24} />
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                <Atom size={24} />
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                <Calculator size={24} />
              </div>
            </div>

            <h3 className="font-heading text-xl font-extrabold leading-snug sm:text-2xl">
              Chemistry, Physics & Mathematics
            </h3>

            <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
              Explore scientific concepts, experiments, mathematical
              problem-solving, practical examples and learning resources.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-500/15 pt-4">
            <span className="text-xs font-bold text-amber-500">
              Under Development
            </span>

            <span className="text-xs font-bold text-amber-500">
              Coming Soon
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
