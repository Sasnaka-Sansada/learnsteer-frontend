import React, { useState, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import LottiePlayer from "../components/LottiePlayer";
import eduLottie from "../assets/lottie/edu.json";
import devLottie from "../assets/lottie/dev.json";
import researchLottie from "../assets/lottie/research.json";

// Pool of curated animations for coming soon / under development views
const COMING_SOON_ANIMATIONS = [eduLottie, devLottie, researchLottie];

// Pick a random animation, preferring a different one from the current one on page switch
const getRandomAnimation = (prevAnimation) => {
  if (COMING_SOON_ANIMATIONS.length <= 1) return COMING_SOON_ANIMATIONS[0];
  const alternatives = COMING_SOON_ANIMATIONS.filter((anim) => anim !== prevAnimation);
  const pool = alternatives.length > 0 ? alternatives : COMING_SOON_ANIMATIONS;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

// Contextual fallback titles & descriptions based on route
const ROUTE_CONTEXTS = {
  "/subjectlist": {
    title: "Subjects & Syllabus",
    subtitle:
      "We're curating lesson outlines, video tutorials, and syllabus materials for G.C.E. A/L subjects. Check back soon!",
  },
  "/revision": {
    title: "Revision Modules",
    subtitle:
      "High-yield revision flashcards, chapter summaries, and quick recall assessments are currently in production.",
  },
  "/resources": {
    title: "Learning Resources",
    subtitle:
      "Comprehensive reference guides, formula sheets, and supplementary study materials will be available here soon.",
  },
  "/pastpapers": {
    title: "Past Papers & Schemes",
    subtitle:
      "Official G.C.E. A/L national past papers, detailed answer keys, and marking criteria are being organized.",
  },
  "/progress": {
    title: "Progress & Island Rankings",
    subtitle:
      "Personalized learning analytics, island rank percentiles, and subject mastery trackers are on the way.",
  },
};

/**
 * ComingSoon
 * Clean, modern Coming Soon component without outer margins or back buttons.
 * Dynamically randomizes Lottie animations (dev.json & research.json) across page loads.
 */
const ComingSoon = ({
  title,
  sectionName,
  subtitle,
  animationData = null,
}) => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Manage active animation, randomizing on initial load and route changes
  const [activeAnimation, setActiveAnimation] = useState(() => {
    if (animationData) return animationData;
    const initialIndex = Math.floor(Math.random() * COMING_SOON_ANIMATIONS.length);
    return COMING_SOON_ANIMATIONS[initialIndex];
  });

  useEffect(() => {
    if (animationData) {
      setActiveAnimation(animationData);
    } else {
      setActiveAnimation((prev) => getRandomAnimation(prev));
    }
  }, [location.pathname, location.key, animationData]);

  // Resolve section name and subtitle from props, location state, search params, or route context
  const querySection =
    searchParams.get("section") ||
    searchParams.get("feature") ||
    searchParams.get("title");
  const queryDesc = searchParams.get("desc") || searchParams.get("description");

  const routeContext = ROUTE_CONTEXTS[location.pathname];

  const resolvedTitle =
    title ||
    sectionName ||
    location.state?.title ||
    location.state?.section ||
    querySection ||
    routeContext?.title ||
    "This Feature";

  const resolvedSubtitle =
    subtitle ||
    location.state?.subtitle ||
    queryDesc ||
    routeContext?.subtitle ||
    "We're crafting an exceptional, exam-calibrated learning experience for G.C.E. A/L students. Stay tuned as we finalize the syllabus content and interactive modules.";

  return (
    <div className="w-full flex items-center justify-center p-0 m-0">
      <div className="w-full max-w-2xl bg-white rounded-[26px] border border-[#C3C6D7]/70 shadow-modal overflow-hidden p-6 sm:p-12 text-center relative animate-modal-in">
        {/* Ambient Background Decorative Glow */}
        <div
          className="absolute -top-20 -right-20 w-72 h-72 bg-sky-1/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-20 w-72 h-72 bg-coral/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Lottie Animation Display */}
          <div className="relative flex items-center justify-center">
            <div
              className="absolute inset-0 bg-gradient-to-tr from-sky-1/20 via-transparent to-coral/15 rounded-full blur-2xl transform scale-110"
              aria-hidden="true"
            />
            <div className="relative z-10 w-48 h-48 sm:w-60 sm:h-60 flex items-center justify-center">
              <LottiePlayer
                key={location.pathname + (activeAnimation === devLottie ? "-dev" : "-research")}
                animationData={activeAnimation}
                className="w-full h-full object-contain"
                loop={true}
                autoplay={true}
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-brand-ink tracking-tight font-heading mt-4 max-w-xl leading-tight">
            {resolvedTitle}{" "}
            <span className="text-sky-2 block sm:inline">
              is Coming Soon
            </span>
          </h1>

          {/* Subtitle Description */}
          <p className="mt-3 text-sm sm:text-base text-brand-slate max-w-lg leading-relaxed font-normal">
            {resolvedSubtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
