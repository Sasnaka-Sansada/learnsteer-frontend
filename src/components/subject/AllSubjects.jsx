
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Search,
} from "lucide-react";

import { api } from "../../services/api";

import SubjectHeader from "./SubjectHeader";
import SubjectSearch from "./SubjectSearch";
import SubjectCard from "./SubjectCard";
import ComingSoonSubjects from "./ComingSoonSubjects";

export default function AllSubjects() {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dark mode
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(
        document.documentElement.classList.contains("dark")
      );
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Fetch subjects
  const fetchSubjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.subjects();

      console.log("Subjects API Response:", response);

      let data = [];

      if (Array.isArray(response)) {
        data = response;
      } else if (Array.isArray(response?.data)) {
        data = response.data;
      } else if (Array.isArray(response?.subjects)) {
        data = response.subjects;
      } else if (Array.isArray(response?.data?.subjects)) {
        data = response.data.subjects;
      } else if (Array.isArray(response?.results)) {
        data = response.results;
      } else if (Array.isArray(response?.data?.results)) {
        data = response.data.results;
      }

      setSubjects(data);

      console.log("Loaded Subjects:", data);
    } catch (err) {
      console.error("Subjects loading error:", err);
      setError(
        err.message || "Unable to load subjects. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // Search filtering
  const filteredSubjects = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) return subjects;

    return subjects.filter((subject) => {
      const details = [
        subject.name,
        subject.subject_name,
        subject.code,
        subject.stream,
        subject.medium,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return details.includes(searchText);
    });
  }, [subjects, search]);

  // Navigate to subject hub
  const openSubject = (subject) => {
    const id = subject.id ?? subject.subject_id;

    if (id === undefined || id === null) {
      console.error("Missing Subject ID:", subject);
      return;
    }

    navigate(`/subjecthub/${id}`);
  };

  // Theme styles
  const cardBg = darkMode
    ? "bg-[#1E293B] border-slate-700"
    : "bg-white border-[#E2E8F0]";

  const muted = darkMode
    ? "text-slate-400"
    : "text-slate-500";

  const searchBg = darkMode
    ? "bg-[#1E293B] border-slate-700 text-white"
    : "bg-white border-[#E2E8F0] text-[#172033]";

  return (
    <div className="min-h-screen w-full transition-colors duration-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        {/* Header */}
        <SubjectHeader muted={muted} />

        {/* Search Component */}
        <SubjectSearch
          search={search}
          setSearch={setSearch}
          searchBg={searchBg}
        />

        {/* Available Subjects Heading */}
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
              Available Subjects
            </h2>

            <p className={`mt-1 text-sm ${muted}`}>
              Start learning with your available subjects.
            </p>
          </div>

          {!loading && !error && (
            <span className="w-fit rounded-full bg-sky-500/10 px-3 py-1.5 text-xs font-bold text-sky-500">
              {filteredSubjects.length}{" "}
              {filteredSubjects.length === 1 ? "Subject" : "Subjects"}
            </span>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className={`flex min-h-[220px] flex-col items-center justify-center rounded-2xl border p-6 ${cardBg}`}>
            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-sky-500/20 border-t-sky-500" />

            <p className={`text-sm font-medium ${muted}`}>
              Loading subjects...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className={`rounded-2xl border p-6 text-center sm:p-10 ${cardBg}`}>
            <BookOpen size={38} className="mx-auto mb-3 text-red-500" />

            <h3 className="text-lg font-extrabold">
              Unable to load subjects
            </h3>

            <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
              {error}
            </p>

            <button
              type="button"
              onClick={fetchSubjects}
              className="mt-5 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-sky-700 active:scale-95"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filteredSubjects.length === 0 && (
          <div className={`rounded-2xl border px-5 py-10 text-center sm:px-10 ${cardBg}`}>
            <Search size={38} className="mx-auto mb-3 text-sky-500" />

            <h3 className="text-lg font-extrabold">
              {subjects.length === 0
                ? "No subjects available"
                : "No subjects found"}
            </h3>

            <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
              {subjects.length === 0
                ? "There are currently no subjects available in the database."
                : "Try searching with another subject name, code or keyword."}
            </p>

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-4 rounded-xl bg-sky-500/10 px-5 py-2.5 text-sm font-bold text-sky-500 transition hover:bg-sky-500/20"
              >
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* Subject Cards */}
        {!loading && !error && filteredSubjects.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {filteredSubjects.map((subject, index) => (
              <SubjectCard
                key={subject.id ?? subject.subject_id ?? index}
                subject={subject}
                index={index}
                cardBg={cardBg}
                muted={muted}
                onOpen={openSubject}
              />
            ))}
          </div>
        )}

        {/* Coming Soon */}
        <ComingSoonSubjects
          cardBg={cardBg}
          muted={muted}
        />

      </div>
    </div>
  );
}
