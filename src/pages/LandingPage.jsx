import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroStage from "../components/landing/HeroStage";
import SocialProof from "../components/landing/SocialProof";
import LandingContent from "../components/landing/LandingContent";
import SignupToast from "../components/landing/SignupToast";
import AL2026Achievements from "../components/achievements/AL2026Achievements";

export default function LandingPage() {
  // Header: transparent at the top (Coming Soon look), frosted bar once the
  // page has scrolled more than 8px. It never hides.
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 8
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Skip link: move keyboard focus (not just the scroll position) to the
  // hero copy, so the next Tab lands on the first CTA instead of the logo.
  const skipToContent = (e) => {
    const el = document.getElementById("hero-content");
    if (!el) return;
    e.preventDefault();
    el.focus({ preventScroll: true });
  };

  return (
    <main className="ls-landing relative w-full min-h-screen bg-white text-brand-navy selection:bg-sky-1/25 selection:text-sky-deep">
      <a
        href="#hero-content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* HERO SECTION (matches the Coming Soon page; the fixed nav overlays it) */}
      <section className="relative w-full h-screen min-h-[600px] [@media(max-width:420px)_and_(max-height:700px)]:min-h-[690px] [@media(max-width:340px)_and_(max-height:700px)]:h-[800px] [@media(min-width:421px)_and_(max-height:830px)]:min-h-[860px] max-h-[1050px] overflow-hidden bg-white">
        {/* NAV: fixed, so it follows the user. A 1px bottom border is always
            present (transparent at the top) so the height stays exact:
            top 22+54+21+1 = 98px; scrolled 13+42+12+1 = 68px desktop,
            9+42+8+1 = 60px at max-[420px] (the 42px Sign In pill sets the row). */}
        <nav
          className={`fixed inset-x-0 top-0 z-40 px-5 sm:px-8 border-b
                      transition-[padding,background-color,border-color,box-shadow,backdrop-filter]
                      duration-[260ms] ease-[var(--ease-modal)] motion-reduce:transition-none
                      ${
                        scrolled
                          ? "pt-[13px] pb-[12px] max-[420px]:pt-[9px] max-[420px]:pb-[8px] bg-white/85 backdrop-blur-[12px] border-[#E2E8F0]/80 shadow-[0_4px_20px_-10px_rgba(15,42,68,0.08)]"
                          : "pt-[22px] pb-[21px] bg-transparent backdrop-blur-[0px] border-transparent shadow-none"
                      }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
            <Link to="/" className="flex items-center gap-[13px] max-[420px]:gap-2">
              <img
                src="/learnsteer-mark.png"
                alt=""
                width={54}
                height={54}
                loading="eager"
                decoding="async"
                className={`drop-shadow-[0_6px_14px_rgba(30,120,200,0.28)] object-contain
                            transition-[width,height] duration-[260ms] ease-[var(--ease-modal)] motion-reduce:transition-none
                            ${
                              scrolled
                                ? "w-10 h-10 max-[420px]:w-[30px] max-[420px]:h-[30px]"
                                : "w-[54px] h-[54px] max-[420px]:w-9 max-[420px]:h-9"
                            }`}
              />
              <div className="flex flex-col leading-none">
                <span className="text-[22px] font-extrabold tracking-[-0.4px] text-brand-ink flex items-center gap-2 whitespace-nowrap">
                  Learn-Steer
                  <span
                    className="inline-flex h-5 items-center px-2 rounded-[7px]
                               bg-gradient-to-br from-sky-1 to-sky-2 text-white
                               text-[11px] font-bold
                               shadow-[0_4px_10px_rgba(30,120,200,0.35)]"
                  >
                    2.0
                  </span>
                </span>
                <span className="mt-[5px] text-[11px] font-semibold text-brand-slate tracking-[0.2px] max-[380px]:hidden">
                  by Sasnaka Sansada
                </span>
              </div>
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 whitespace-nowrap
                         bg-brand-ink text-white font-semibold text-sm px-5 py-[11px] rounded-pill
                         shadow-pill-sm transition
                         hover:-translate-y-0.5 hover:bg-[#1d3350]
                         hover:shadow-pill-sm-hover"
            >
              Sign In
            </Link>
          </div>
        </nav>

        {/* HERO copy */}
        <div
          id="hero-content"
          tabIndex={-1}
          className="outline-none absolute inset-x-0 top-0 bottom-1/2 max-md:bottom-[44%] z-[15]
                     flex flex-col items-center justify-center text-center
                     px-6 pt-[110px] pb-3.5
                     [@media(max-width:420px)_and_(max-height:700px)]:justify-start [@media(max-width:420px)_and_(max-height:700px)]:pt-[90px] [@media(max-width:420px)_and_(max-height:700px)]:pb-8"
        >
          <SocialProof />
          <h1
            className="font-heading font-extrabold text-brand-ink whitespace-nowrap max-[560px]:whitespace-normal
                       tracking-[-0.03em] leading-[1.02]
                       text-[clamp(32px,5.4vw,68px)] max-md:text-[clamp(32px,8vw,48px)]"
          >
            Find Your Tribe,
            <br />
            <span className="text-sky-2">Build Your Future.</span>
          </h1>
          <p className="ls-balance mt-4 max-w-[560px] text-brand-slate text-base leading-[1.6] font-medium">
            Free past paper wiwarana, timed MCQ quizzes, and university mentorship for Sri Lankan A/L students.
          </p>
          <div className="mt-6 [@media(max-width:420px)_and_(max-height:700px)]:mt-5 flex flex-col items-center gap-[13px]">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-2.5 whitespace-nowrap
                           bg-brand-ink text-white font-bold text-base px-[38px] max-[420px]:px-7 py-[17px] rounded-pill
                           shadow-pill-lg transition
                           hover:-translate-y-0.5 hover:bg-[#1d3350]
                           hover:shadow-pill-lg-hover"
              >
                <span>Sign In</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                to="/mcq-exam"
                className="inline-flex items-center whitespace-nowrap px-[30px] max-[420px]:px-6 py-[16px] rounded-pill
                           border border-slate-200 bg-white/90 text-brand-ink font-bold text-base
                           hover:bg-slate-50 hover:border-slate-300 transition shadow-sm"
              >
                Try a Free Quiz
              </Link>
            </div>
          </div>
        </div>

        {/* HERO STAGE IMAGE */}
        <HeroStage />
      </section>

      {/* 2026 A/L STUDENT ACHIEVEMENTS */}
      <AL2026Achievements />

      {/* VALUE & ABOUT SECTIONS (BELOW HERO) */}
      <LandingContent />

      {/* SOCIAL PROOF SIGNUP NOTIFICATION (GUESTS ONLY) */}
      <SignupToast />
    </main>
  );
}
