
import { Search } from "lucide-react";

export default function SubjectSearch({ search, setSearch, searchBg }) {
  return (
    <div className="mb-8 sm:mb-10">
      <div
        className={`flex min-h-[50px] items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm transition focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-500/10 ${searchBg}`}
      >
        <Search size={20} className="shrink-0 text-sky-500" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search subjects, code, stream or medium..."
          aria-label="Search subjects"
          className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-slate-400 sm:text-base"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-sky-500 transition hover:bg-sky-500/10"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
