import React from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import LottiePlayer from "../components/LottiePlayer";
import defaultLottieJson from "../assets/lottie/edu.json";

/**
 * ComingSoon
 * Clean, modern Coming Soon component without outer margins or back buttons.
 * Contains only the Lottie animation, feature title, and description.
 */
const ComingSoon = ({
  title,
  sectionName,
  subtitle,
  animationData = defaultLottieJson,
}) => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Resolve section name and subtitle from props, location state, or URL search param
  const querySection =
    searchParams.get("section") ||
    searchParams.get("feature") ||
    searchParams.get("title");
  const queryDesc = searchParams.get("desc") || searchParams.get("description");

  const resolvedTitle =
    title ||
    sectionName ||
    location.state?.title ||
    location.state?.section ||
    querySection ||
    "This Feature";

  const resolvedSubtitle =
    subtitle ||
    location.state?.subtitle ||
    queryDesc ||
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
            <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
              <LottiePlayer
                animationData={animationData}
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
