import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, X } from "lucide-react";
import useAuth from "../../hooks/useAuth";

export const SRI_LANKA_DISTRICTS = Object.freeze({
  AMPARA: "Ampara",
  ANURADHAPURA: "Anuradhapura",
  BADULLA: "Badulla",
  BATTICALOA: "Batticaloa",
  COLOMBO: "Colombo",
  GALLE: "Galle",
  GAMPAHA: "Gampaha",
  HAMBANTOTA: "Hambantota",
  JAFFNA: "Jaffna",
  KALUTARA: "Kalutara",
  KANDY: "Kandy",
  KEGALLE: "Kegalle",
  KILINOCHCHI: "Kilinochchi",
  KURUNEGALA: "Kurunegala",
  MANNAR: "Mannar",
  MATALE: "Matale",
  MATARA: "Matara",
  MONERAGALA: "Moneragala",
  MULLAITIVU: "Mullaitivu",
  NUWARA_ELIYA: "Nuwara Eliya",
  POLONNARUWA: "Polonnaruwa",
  PUTTALAM: "Puttalam",
  RATNAPURA: "Ratnapura",
  TRINCOMALEE: "Trincomalee",
  VAVUNIYA: "Vavuniya",
});

// Approximate population weights (in thousands, Sri Lanka Census) so high-population
// districts like Colombo & Gampaha appear much more frequently than Mullaitivu or Mannar.
const DISTRICT_POPULATION_WEIGHTS = Object.freeze({
  [SRI_LANKA_DISTRICTS.GAMPAHA]: 2417,
  [SRI_LANKA_DISTRICTS.COLOMBO]: 2350,
  [SRI_LANKA_DISTRICTS.KURUNEGALA]: 1720,
  [SRI_LANKA_DISTRICTS.KANDY]: 1480,
  [SRI_LANKA_DISTRICTS.KALUTARA]: 1290,
  [SRI_LANKA_DISTRICTS.RATNAPURA]: 1170,
  [SRI_LANKA_DISTRICTS.GALLE]: 1130,
  [SRI_LANKA_DISTRICTS.ANURADHAPURA]: 935,
  [SRI_LANKA_DISTRICTS.BADULLA]: 885,
  [SRI_LANKA_DISTRICTS.KEGALLE]: 880,
  [SRI_LANKA_DISTRICTS.MATARA]: 860,
  [SRI_LANKA_DISTRICTS.PUTTALAM]: 830,
  [SRI_LANKA_DISTRICTS.NUWARA_ELIYA]: 765,
  [SRI_LANKA_DISTRICTS.AMPARA]: 735,
  [SRI_LANKA_DISTRICTS.HAMBANTOTA]: 665,
  [SRI_LANKA_DISTRICTS.JAFFNA]: 620,
  [SRI_LANKA_DISTRICTS.BATTICALOA]: 575,
  [SRI_LANKA_DISTRICTS.MATALE]: 525,
  [SRI_LANKA_DISTRICTS.MONERAGALA]: 495,
  [SRI_LANKA_DISTRICTS.POLONNARUWA]: 440,
  [SRI_LANKA_DISTRICTS.TRINCOMALEE]: 425,
  [SRI_LANKA_DISTRICTS.VAVUNIYA]: 185,
  [SRI_LANKA_DISTRICTS.KILINOCHCHI]: 123,
  [SRI_LANKA_DISTRICTS.MANNAR]: 106,
  [SRI_LANKA_DISTRICTS.MULLAITIVU]: 98,
});

const DISTRICT_LIST = Object.values(SRI_LANKA_DISTRICTS);

const pickWeightedDistrict = (prev) => {
  const pool = DISTRICT_LIST.filter((d) => d !== prev);
  const totalWeight = pool.reduce((sum, d) => sum + (DISTRICT_POPULATION_WEIGHTS[d] || 100), 0);
  let r = Math.random() * totalWeight;
  for (const d of pool) {
    r -= DISTRICT_POPULATION_WEIGHTS[d] || 100;
    if (r <= 0) return d;
  }
  return pool[0];
};

const TIME_LABELS = [
  "A few mins ago",
  "2 mins ago",
  "3 mins ago",
  "4 mins ago",
  "5 mins ago",
  "7 mins ago",
];

const SUBJECTS = [
  "Biology",
];

const STREAK_MILESTONES = [3];
const XP_MILESTONES = [250, 500, 750, 1000, 1500, 2000];
const RANK_MILESTONES = [10, 25, 50, 100];
const SCORE_MILESTONES = [75, 80, 85, 90, 95];

const ACTIVITY_TYPES = [
  "signup",
  "quiz_completed",
  "quiz_score",
  "streak",
  "xp",
  "rank",
  "mock_exam",
  "lesson",
];

function buildActivityMessage(activity) {
  const { kind, grade, district, subject, streak, xp, rank, score, gender } = activity;
  const pronoun = gender === "girl" ? "her" : "his";
  const gradeEl = <span className="text-sky-2">Grade {grade}</span>;
  const districtEl = (
    <span className="text-brand-ink underline decoration-sky-1/60 decoration-2 underline-offset-2">
      {district}
    </span>
  );

  switch (kind) {
    case "quiz_completed":
      return (
        <>
          A {gradeEl} student from {districtEl} completed a{" "}
          <span className="text-brand-ink">{subject}</span> MCQ quiz
        </>
      );
    case "quiz_score":
      return (
        <>
          A {gradeEl} student from {districtEl} scored{" "}
          <span className="text-emerald-600">{score}%</span> in {subject}
        </>
      );
    case "streak":
      return (
        <>
          A {gradeEl} student reached {pronoun}{" "}
          <span className="text-amber-600">{streak}-day</span> study streak
        </>
      );
    case "xp":
      return (
        <>
          A {gradeEl} student from {districtEl} earned{" "}
          <span className="text-violet-600">{xp} XP</span> on Learn-Steer
        </>
      );
    case "rank":
      return (
        <>
          A {gradeEl} student climbed into the{" "}
          <span className="text-amber-600">Top {rank}</span> weekly leaderboard
        </>
      );
    case "mock_exam":
      return (
        <>
          A {gradeEl} student from {districtEl} started a{" "}
          <span className="text-brand-ink">{subject}</span> mock exam
        </>
      );
    case "lesson":
      return (
        <>
          A {gradeEl} student from {districtEl} completed a{" "}
          <span className="text-brand-ink">{subject}</span> lesson
        </>
      );
    case "signup":
    default:
      return (
        <>
          A new {gradeEl} student signed up from {districtEl}
        </>
      );
  }
}

// 8 Bitmoji-style SVG portraits (4 girls, 4 boys)
const STUDENT_AVATARS = [
  {
    id: "girl-1",
    gender: "girl",
    bg: "from-sky-400 to-blue-600",
    skin: "#F4C29F",
    hair: "#23192D",
    shirt: "#0EA5E9",
    glasses: false,
    hairStyle: "long-wave",
  },
  {
    id: "boy-1",
    gender: "boy",
    bg: "from-sky-1 to-sky-2",
    skin: "#DDA67D",
    hair: "#1B1B22",
    shirt: "#2563EB",
    glasses: true,
    hairStyle: "quiff",
  },
  {
    id: "girl-2",
    gender: "girl",
    bg: "from-rose-400 to-orange-400",
    skin: "#E5AF88",
    hair: "#2D1E1A",
    shirt: "#F43F5E",
    glasses: true,
    hairStyle: "bun",
  },
  {
    id: "boy-2",
    gender: "boy",
    bg: "from-emerald-400 to-teal-500",
    skin: "#C98D64",
    hair: "#171717",
    shirt: "#059669",
    glasses: false,
    hairStyle: "curly",
  },
  {
    id: "girl-3",
    gender: "girl",
    bg: "from-coral to-coral-deep",
    skin: "#F7CBA8",
    hair: "#3B2314",
    shirt: "#0F5FA8",
    glasses: false,
    hairStyle: "ponytail",
  },
  {
    id: "boy-3",
    gender: "boy",
    bg: "from-amber-400 to-orange-500",
    skin: "#F0B992",
    hair: "#281D18",
    shirt: "#EA580C",
    glasses: false,
    hairStyle: "side-part",
  },
  {
    id: "girl-4",
    gender: "girl",
    bg: "from-sky-1 to-sky-deep",
    skin: "#D69B72",
    hair: "#191520",
    shirt: "#0284C7",
    glasses: true,
    hairStyle: "bob",
  },
  {
    id: "boy-4",
    gender: "boy",
    bg: "from-sky-2 to-brand-navy",
    skin: "#E9B48B",
    hair: "#221D23",
    shirt: "#FF8A65",
    glasses: true,
    hairStyle: "spiky",
  },
];

function BitmojiAvatar({ avatar }) {
  return (
    <div
      className={`relative flex-shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br ${avatar.bg} p-0.5 shadow-sm overflow-hidden`}
    >
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full rounded-[14px]"
        aria-hidden="true"
      >
        {/* Hair back layer for girls */}
        {avatar.hairStyle === "long-wave" && (
          <path
            d="M15 28 C14 42 15 52 19 56 L45 56 C49 52 50 42 49 28 C49 16 42 11 32 11 C22 11 15 16 15 28 Z"
            fill={avatar.hair}
          />
        )}
        {avatar.hairStyle === "ponytail" && (
          <>
            <circle cx="48" cy="24" r="7" fill={avatar.hair} />
            <path d="M48 25 C55 32 54 45 48 49 C45 43 45 33 48 25 Z" fill={avatar.hair} />
          </>
        )}
        {avatar.hairStyle === "bun" && (
          <circle cx="32" cy="11" r="7.5" fill={avatar.hair} />
        )}
        {avatar.hairStyle === "bob" && (
          <path
            d="M16 29 C15 41 18 47 22 49 L42 49 C46 47 49 41 48 29 C48 17 41 11 32 11 C23 11 16 17 16 29 Z"
            fill={avatar.hair}
          />
        )}

        {/* Shirt / Shoulders */}
        <path
          d="M12 64 C13 51 21 47 32 47 C43 47 51 51 52 64 Z"
          fill={avatar.shirt}
        />
        {/* Neck */}
        <rect x="27" y="40" width="10" height="10" rx="4" fill={avatar.skin} />

        {/* Ears */}
        <circle cx="19" cy="31" r="3.4" fill={avatar.skin} />
        <circle cx="45" cy="31" r="3.4" fill={avatar.skin} />

        {/* Face */}
        <path
          d="M20 27 C20 18 44 18 44 27 C44 37 39 43 32 43 C25 43 20 37 20 27 Z"
          fill={avatar.skin}
        />

        {/* Rosy Cheeks */}
        <ellipse cx="24" cy="34" rx="2.6" ry="1.4" fill="#F43F5E" opacity="0.22" />
        <ellipse cx="40" cy="34" rx="2.6" ry="1.4" fill="#F43F5E" opacity="0.22" />

        {/* Eyes */}
        <circle cx="26.5" cy="30" r="2" fill="#1E293B" />
        <circle cx="37.5" cy="30" r="2" fill="#1E293B" />
        <circle cx="27.2" cy="29.3" r="0.65" fill="#FFFFFF" />
        <circle cx="38.2" cy="29.3" r="0.65" fill="#FFFFFF" />

        {/* Eyebrows */}
        <path
          d="M23.5 26.2 Q26.5 24.8 29.2 26.2"
          stroke={avatar.hair}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M34.8 26.2 Q37.5 24.8 40.5 26.2"
          stroke={avatar.hair}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Glasses */}
        {avatar.glasses && (
          <g stroke="#1E293B" strokeWidth="1.5" fill="none">
            <rect x="22.5" y="27.2" width="7.8" height="5.6" rx="2" />
            <rect x="33.7" y="27.2" width="7.8" height="5.6" rx="2" />
            <line x1="30.3" y1="29.8" x2="33.7" y2="29.8" />
          </g>
        )}

        {/* Happy Smile */}
        <path
          d="M27.5 36.2 Q32 40.2 36.5 36.2"
          stroke="#7C2D12"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Hair front layer */}
        {avatar.gender === "girl" && (
          <path
            d="M19 26 C19 16 25 12 32 12 C39 12 45 16 45 26 C42 21 37 19 32 20 C27 19 22 21 19 26 Z"
            fill={avatar.hair}
          />
        )}
        {avatar.hairStyle === "quiff" && (
          <path
            d="M19 27 C18 16 25 11 33 11 C40 11 45 16 44 26 C41 20 35 18 28 19 C23 20 21 23 19 27 Z"
            fill={avatar.hair}
          />
        )}
        {avatar.hairStyle === "curly" && (
          <path
            d="M18 26 C17 17 23 11 32 11 C41 11 47 17 46 26 C43 22 40 20 36 21 C33 19 30 19 27 21 C23 20 20 22 18 26 Z"
            fill={avatar.hair}
          />
        )}
        {avatar.hairStyle === "side-part" && (
          <path
            d="M19 27 C19 16 25 12 32 12 C39 12 45 17 44 26 C39 21 33 18 24 21 C21 22 20 24 19 27 Z"
            fill={avatar.hair}
          />
        )}
        {avatar.hairStyle === "spiky" && (
          <path
            d="M19 26 L21 16 L26 19 L30 12 L35 18 L40 13 L44 20 L45 26 C40 21 24 21 19 26 Z"
            fill={avatar.hair}
          />
        )}
      </svg>
    </div>
  );
}

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const pickRandomDifferent = (list, prev) => {
  const pool = list.filter((item) => item !== prev);
  return pool[Math.floor(Math.random() * pool.length)] || list[0];
};

export default function SignupToast() {
  const { isLoggedIn } = useAuth();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [currentPopup, setCurrentPopup] = useState(null);

  const isHoveredRef = useRef(false);
  const lastDistrictRef = useRef(null);
  const lastAvatarRef = useRef(null);

  useEffect(() => {
    if (isLoggedIn || dismissed) {
      setVisible(false);
      return;
    }

    let cancelled = false;
    let activeTimeout = null;

    const sleep = (ms) =>
      new Promise((resolve) => {
        activeTimeout = setTimeout(resolve, ms);
      });

    // Wait while user is hovering so they can read or click comfortably
    const showAndWait = async (durationMs) => {
      setVisible(true);
      await sleep(durationMs);
      while (!cancelled && isHoveredRef.current) {
        await sleep(350);
      }
      if (!cancelled) {
        setVisible(false);
      }
    };

    const runQueue = async () => {
      // Initial delay before first burst
      await sleep(randomInt(2200, 3800));

      while (!cancelled) {
        const burstCount = randomInt(3, 5);

        for (let i = 0; i < burstCount; i++) {
          if (cancelled) return;

          const district = pickWeightedDistrict(lastDistrictRef.current);
          const avatar = pickRandomDifferent(STUDENT_AVATARS, lastAvatarRef.current);
          const kind = pickRandomDifferent(ACTIVITY_TYPES, lastDistrictRef.current);
          lastDistrictRef.current = district;
          lastAvatarRef.current = avatar;

          setCurrentPopup({
            type: "signup",
            kind,
            grade: Math.random() < 0.5 ? 12 : 13,
            district,
            subject: SUBJECTS[randomInt(0, SUBJECTS.length - 1)],
            streak: STREAK_MILESTONES[randomInt(0, STREAK_MILESTONES.length - 1)],
            xp: XP_MILESTONES[randomInt(0, XP_MILESTONES.length - 1)],
            rank: RANK_MILESTONES[randomInt(0, RANK_MILESTONES.length - 1)],
            score: SCORE_MILESTONES[randomInt(0, SCORE_MILESTONES.length - 1)],
            gender: avatar.gender,
            avatar,
            timeLabel: TIME_LABELS[randomInt(0, TIME_LABELS.length - 1)],
          });

          await showAndWait(randomInt(3800, 4800));
          if (cancelled) return;

          // Short random gap between items inside the 3-5 popup queue
          if (i < burstCount - 1) {
            await sleep(randomInt(1800, 3800));
          }
        }

        // Considerable interval until next popup burst: show "Want to join the crowd?" CTA
        await sleep(randomInt(2600, 3800));
        if (cancelled) return;

        setCurrentPopup({ type: "cta" });
        await showAndWait(7000);
        if (cancelled) return;

        // Rest of the considerable interval before starting the next burst
        await sleep(randomInt(12000, 18000));
      }
    };

    runQueue();

    return () => {
      cancelled = true;
      clearTimeout(activeTimeout);
    };
  }, [isLoggedIn, dismissed]);

  if (isLoggedIn || dismissed || !currentPopup) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className={`fixed bottom-5 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-[355px] transition-all duration-500 ease-out ${
        visible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-8 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {currentPopup.type === "signup" ? (
        <div className="group flex items-center gap-3 bg-white/95 backdrop-blur-md border border-[#E2E8F0] hover:border-sky-2/50 shadow-[0_14px_34px_-8px_rgba(15,42,68,0.2)] rounded-2xl px-3.5 py-3 pr-2.5 transition-all duration-200 hover:-translate-y-0.5">
          <div className="relative flex-shrink-0">
            <BitmojiAvatar avatar={currentPopup.avatar} />
            <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white" />
            </span>
          </div>

          <div className="flex-1 min-w-0 text-left">
            <p className="text-xs sm:text-[13px] font-bold text-brand-ink leading-snug">
              {buildActivityMessage(currentPopup)}
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-brand-slate">
                {currentPopup.timeLabel} · G.C.E. A/L
              </span>
              <Link
                to="/register"
                className="inline-flex items-center gap-0.5 text-[11px] font-bold text-sky-2 hover:text-brand-ink transition-colors whitespace-nowrap"
              >
                Sign In
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss notification"
            className="flex-shrink-0 self-start p-1 rounded-lg text-brand-slate/70 hover:text-brand-ink hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="relative overflow-hidden bg-white/95 backdrop-blur-md border border-sky-2/30 shadow-[0_16px_38px_-8px_rgba(15,42,68,0.24)] rounded-2xl p-4">

          <div className="relative z-10 flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-sky-1 to-sky-2 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-extrabold text-brand-ink leading-snug">
                Want to join the crowd?
              </p>
              <p className="text-xs font-medium text-brand-slate mt-0.5 leading-relaxed">
                Practice G.C.E. A/L quizzes with students islandwide.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-ink text-white text-xs font-bold shadow-sm hover:opacity-95 hover:-translate-y-0.5 transition-all"
                >
                  Get Started Free
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss notification"
              className="flex-shrink-0 p-1 rounded-lg text-brand-slate/70 hover:text-brand-ink hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
