import React, { useEffect, useState } from "react";
import { Trophy, MapPin, GraduationCap, Award, School } from "lucide-react";

const CONFETTI_COLORS = ["#fcd34d", "#f472b6", "#60a5fa", "#34d399", "#c084fc"];

export default function AchievementCard({ student, active = false }) {
  const [imageError, setImageError] = useState(false);

  // Reset image error when the student changes
  useEffect(() => {
    setImageError(false);
  }, [student?.photo]);

  if (!student) return null;

  const stats = [
    { label: "Island Rank", value: student.islandRank, color: "text-amber-300" },
    { label: "District Rank", value: student.districtRank, color: "text-white" },
    { label: "Z-Score", value: student.zScore, color: "text-emerald-300" },
  ].filter((stat) => stat.value);

  return (
    <article className="al-border h-full rounded-[2rem] p-[2px] shadow-2xl">
      <div className="relative h-full overflow-hidden rounded-[calc(2rem-2px)] bg-slate-950 p-6 md:p-10">
        {/* Background glow */}
        <div className="al-float absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="al-float al-delay absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />

        {/* Confetti, only on the current card */}
        {active && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <span
                key={i}
                className="al-confetti"
                style={{
                  left: `${(i * 41) % 100}%`,
                  backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                  animationDelay: `${(i % 8) * 0.12}s`,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-10 lg:flex-row">
          {/* Photo with rotating ring */}
          <div className="al-reveal relative shrink-0">
            <div className="relative h-52 w-52 md:h-60 md:w-60">
              <div className="al-ring absolute inset-0 rounded-full" />
              <div className="absolute inset-[6px] overflow-hidden rounded-full bg-slate-800">
                {student.photo && !imageError ? (
                  <img
                    key={student.photo}
                    src={student.photo}
                    alt={`${student.name} profile`}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    onError={() => {
                      console.error("Student photo failed to load:", student.photo);
                      setImageError(true);
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-amber-200">
                    <span className="text-7xl font-bold">
                      {student.name?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                    <span className="mt-2 text-xs">Photo unavailable</span>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/30">
              <Trophy size={18} />
              {student.achievement || "A/L Achiever"}
            </div>
          </div>

          {/* Information */}
          <div className="w-full min-w-0 flex-1 text-center lg:text-left">
            <p className="al-reveal al-step-1 mb-3 text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
              Sasnaka Sansada Member · 2026 A/L Achiever
            </p>

            <h2 className="al-reveal al-step-2 mb-5 break-words text-3xl font-black leading-tight text-white md:text-4xl">
              {student.name}
            </h2>

            <div className="al-reveal al-step-3 mb-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {student.district && (
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  <MapPin size={16} className="text-amber-300" />
                  {student.district}
                </span>
              )}
              {student.stream && (
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  <GraduationCap size={16} className="text-amber-300" />
                  {student.stream}
                </span>
              )}
            </div>

            <div className="al-reveal al-step-4 flex flex-wrap justify-center gap-3 lg:justify-start">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-[7rem] flex-1 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <Award className={`mx-auto mb-2 lg:mx-0 ${stat.color}`} size={20} />
                  <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                  <p className={`mt-1 text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            {student.school && (
              <p className="al-reveal al-step-5 mt-5 flex items-center justify-center gap-2 text-sm text-slate-300 lg:justify-start">
                <School size={16} className="shrink-0 text-amber-300" />
                {student.school}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}