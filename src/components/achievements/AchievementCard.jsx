import React, { useState } from "react";
import {
  MapPin,
  GraduationCap,
  Trophy,
  Award,
  BarChart3,
} from "lucide-react";

const CONFETTI_COLORS = [
  "#FBBF24",
  "#3BA9E0",
  "#34D399",
  "#FF8A65",
  "#7DD3FC",
  "#F59E0B",
];

const PARTICLES = [
  { left: 6, width: 6, height: 11, delay: 0.0, duration: 2.5, drift: 14, spin: 380, shape: "bar" },
  { left: 13, width: 7, height: 7, delay: 0.18, duration: 2.7, drift: -10, spin: 300, shape: "circle" },
  { left: 21, width: 5, height: 10, delay: 0.08, duration: 2.3, drift: 18, spin: 460, shape: "bar" },
  { left: 29, width: 7, height: 7, delay: 0.34, duration: 2.8, drift: -14, spin: 420, shape: "diamond" },
  { left: 37, width: 6, height: 11, delay: 0.14, duration: 2.4, drift: 12, spin: 360, shape: "bar" },
  { left: 45, width: 6, height: 6, delay: 0.42, duration: 2.6, drift: -16, spin: 320, shape: "circle" },
  { left: 53, width: 5, height: 10, delay: 0.05, duration: 2.5, drift: 15, spin: 490, shape: "bar" },
  { left: 61, width: 7, height: 7, delay: 0.28, duration: 2.7, drift: -12, spin: 400, shape: "diamond" },
  { left: 69, width: 6, height: 11, delay: 0.12, duration: 2.35, drift: 16, spin: 440, shape: "bar" },
  { left: 77, width: 6, height: 6, delay: 0.38, duration: 2.6, drift: -18, spin: 350, shape: "circle" },
  { left: 85, width: 5, height: 10, delay: 0.2, duration: 2.45, drift: 10, spin: 480, shape: "bar" },
  { left: 93, width: 7, height: 7, delay: 0.3, duration: 2.75, drift: -15, spin: 410, shape: "diamond" },
  { left: 17, width: 6, height: 10, delay: 0.55, duration: 2.55, drift: 12, spin: 390, shape: "bar" },
  { left: 49, width: 7, height: 7, delay: 0.62, duration: 2.8, drift: -10, spin: 340, shape: "diamond" },
  { left: 73, width: 6, height: 10, delay: 0.5, duration: 2.4, drift: 14, spin: 450, shape: "bar" },
  { left: 90, width: 6, height: 6, delay: 0.68, duration: 2.65, drift: -12, spin: 310, shape: "circle" },
  { left: 9, width: 6, height: 6, delay: 0.72, duration: 2.5, drift: 16, spin: 330, shape: "circle" },
  { left: 33, width: 5, height: 10, delay: 0.58, duration: 2.7, drift: -14, spin: 470, shape: "bar" },
];

const SPARKLES = [
  { top: "18%", left: "14%", color: "#FDE68A", delay: "0s" },
  { top: "24%", right: "12%", color: "#7DD3FC", delay: "0.45s" },
  { top: "40%", left: "8%", color: "#FBBF24", delay: "0.85s" },
  { top: "38%", right: "9%", color: "#34D399", delay: "1.15s" },
  { top: "54%", left: "16%", color: "#3BA9E0", delay: "0.6s" },
  { top: "52%", right: "15%", color: "#FF8A65", delay: "1.35s" },
];

const formatRank = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  const str = String(value).trim();
  return str.startsWith("#") ? str : `#${str}`;
};

const formatZScore = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  const num = Number(value);
  return Number.isFinite(num) ? num.toFixed(4) : String(value).trim();
};

const getInitials = (name) => {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  return parts
    .slice(-2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();
};

export default function AchievementCard({ student, active = false }) {
  const [failedPhoto, setFailedPhoto] = useState(null);

  if (!student) return null;

  const safeName = String(student.name || "Student").trim() || "Student";
  const safeDistrict = student.district || "";
  const safeStream = student.stream || "A/L Student";
  const islandRank = formatRank(student.islandRank);
  const districtRank = formatRank(student.districtRank);
  const zScore = formatZScore(student.zScore);
  const initials = getInitials(safeName);
  const showPhoto = Boolean(student.photo) && failedPhoto !== student.photo;

  return (
    <article
      className={`group relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[28px] border bg-white transition-all duration-500 ${
        active
          ? "border-[#CBD5E1]/90 shadow-[0_24px_60px_-20px_rgba(15,42,68,0.28),0_4px_16px_-4px_rgba(15,42,68,0.08)]"
          : "border-[#E2E8F0] shadow-[0_14px_32px_-16px_rgba(15,42,68,0.18)]"
      }`}
    >
      {/* Congratulation particles (center/active card only, behind portrait & text) */}
      {active && (
        <div
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
          aria-hidden="true"
        >
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`al-confetti${
                p.shape === "circle"
                  ? " al-confetti-circle"
                  : p.shape === "diamond"
                  ? " al-confetti-diamond"
                  : ""
              }`}
              style={{
                left: `${p.left}%`,
                width: `${p.width}px`,
                height: `${p.height}px`,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                "--drift-x": `${p.drift}px`,
                "--spin": `${p.spin}deg`,
              }}
            />
          ))}

          {SPARKLES.map((s, i) => (
            <span
              key={`sp-${i}`}
              className="al-sparkle"
              style={{
                top: s.top,
                left: s.left,
                right: s.right,
                color: s.color,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Top atmospheric Learn-Steer navy header */}
      <div className="relative h-[132px] w-full overflow-hidden bg-gradient-to-br from-[#0F243B] via-[#12355B] to-[#0F5FA8] px-4 pt-4">
        {/* Soft glowing orbs */}
        <div
          className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-[#3BA9E0]/30 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-[#60A5FA]/20 blur-2xl"
          aria-hidden="true"
        />
        {/* Subtle dot grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden="true"
        />

        {/* Top pills: Stream + Z-score */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className="inline-flex max-w-[58%] items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.12] px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
            title={safeStream}
          >
            <GraduationCap size={12} className="shrink-0 text-[#7DD3FC]" />
            <span className="truncate">{safeStream}</span>
          </span>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/[0.12] px-3 py-1 text-[11px] font-bold tabular-nums text-white backdrop-blur-md">
            <BarChart3 size={12} className="shrink-0 text-[#7DD3FC]" />
            <span>Z {zScore}</span>
          </span>
        </div>

        {/* Soft bottom curve transition into card body */}
        <div
          className="pointer-events-none absolute -bottom-px left-0 right-0 h-5 rounded-t-[28px] bg-white"
          aria-hidden="true"
        />
      </div>

      {/* Body */}
      <div className="relative z-10 px-5 pb-5">
        {/* Elevated avatar overlapping the header curve */}
        <div className="-mt-[78px] flex justify-center">
          <div className="relative h-[134px] w-[134px] rounded-full bg-gradient-to-br from-[#3BA9E0] via-[#1E78C8] to-[#0F5FA8] p-[3px] shadow-[0_14px_30px_-10px_rgba(15,42,68,0.38)] transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="h-full w-full rounded-full bg-white p-[3px]">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#E0F5FF] to-[#CFEAFF] font-heading text-4xl font-extrabold tracking-tight text-[#0F5FA8]">
                {initials}
                {showPhoto && (
                  <img
                    src={student.photo}
                    alt={safeName}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    onError={() => setFailedPhoto(student.photo)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="mt-3.5 text-center">
          <h3 className="truncate font-heading text-[21px] font-extrabold leading-tight tracking-[-0.02em] text-[#13243A]">
            {safeName}
          </h3>

          {safeDistrict && (
            <p className="mt-1.5 inline-flex items-center justify-center gap-1 text-[12.5px] font-semibold text-[#5A6B80]">
              <MapPin size={13} className="text-[#1E78C8]" />
              {safeDistrict}
            </p>
          )}
        </div>

        {/* Subtle divider */}
        <div className="my-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Modern rank tiles */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center rounded-2xl border border-[#F5C975]/60 bg-gradient-to-br from-[#FFF9EC] to-[#FFE9B8] px-3 py-3 text-center transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#9A5008]">
              <Trophy size={12} />
              Island Rank
            </span>
            <span className="mt-1 font-heading text-[26px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-[#7C3E00]">
              {islandRank}
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-[#0F5FA8]/20 bg-gradient-to-br from-[#2B9BE0] via-[#1E78C8] to-[#0F5FA8] px-3 py-3 text-center shadow-[0_10px_22px_-10px_rgba(15,95,168,0.55)] transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-white/90">
              <Award size={12} />
              District Rank
            </span>
            <span className="mt-1 font-heading text-[26px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-white">
              {districtRank}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
