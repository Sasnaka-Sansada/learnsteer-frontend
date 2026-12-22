import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trophy,
  Heart,
  GraduationCap,
  PartyPopper,
  LoaderCircle,
  AlertCircle,
  Play,
  Pause,
  Maximize2,
  X,
} from "lucide-react";

import { getAchievements } from "../../services/achievementService";
import AchievementCard from "./AchievementCard";
import "./achievements.css";

const SLIDE_SECONDS = 6;

export default function AL2026Achievements() {
  const [students, setStudents] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay starts off for users who prefer reduced motion.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [hovered, setHovered] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const total = students.length;

  // Fetch achievements from Google Sheets.
  useEffect(() => {
    let isMounted = true;
    let firstLoad = true;

    const loadStudents = async () => {
      try {
        const data = await getAchievements();

        if (!isMounted) return;

        setStudents(data);
        setError("");

        console.log("Achievements loaded:", data);
      } catch (err) {
        console.error("Achievement loading error:", err);

        if (isMounted) {
          setError(
            err.message || "Unable to load achievements."
          );
        }
      } finally {
        if (isMounted && firstLoad) {
          setLoading(false);
          firstLoad = false;
        }
      }
    };

    loadStudents();

    // Refresh Google Sheets data every 60 seconds.
    const interval = setInterval(loadStudents, 60000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Keep the active slide valid when data changes.
  const current = activeIndex < total ? activeIndex : 0;

  const nextSlide = () => {
    if (total <= 1) return;

    setActiveIndex((current + 1) % total);
  };

  const prevSlide = () => {
    if (total <= 1) return;

    setActiveIndex((current - 1 + total) % total);
  };

  // Full-screen slideshow: lock page scroll, support keyboard.
  useEffect(() => {
    if (!fullscreen) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [fullscreen]);

  useEffect(() => {
    if (!fullscreen) return;

    const onKey = (event) => {
      if (event.key === "Escape") setFullscreen(false);
      if (event.key === "ArrowRight") setActiveIndex((i) => (i + 1) % total);
      if (event.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + total) % total);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, total]);

  // Mobile swipe support.
  const handleTouchStart = (event) => {
    setTouchStart(event.touches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const difference =
      touchStart - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    setTouchStart(null);
  };

  // Initial loading state.
  if (loading) {
    return (
      <section
        id="al-2026-achievers"
        className="flex min-h-[400px] items-center justify-center bg-[#f8fafc] px-4 py-20"
      >
        <div className="text-center">
          <LoaderCircle
            className="mx-auto mb-4 animate-spin text-amber-500"
            size={42}
          />

          <h2 className="text-xl font-bold text-slate-800">
            Loading A/L Achievers...
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Fetching achievements from Google Sheets.
          </p>
        </div>
      </section>
    );
  }

  // Error state when no data has been loaded.
  if (error && total === 0) {
    return (
      <section
        id="al-2026-achievers"
        className="bg-[#f8fafc] px-4 py-20"
      >
        <div className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle
            className="mx-auto mb-4 text-red-500"
            size={40}
          />

          <h2 className="text-xl font-bold text-slate-900">
            Unable to Load Achievements
          </h2>

          <p className="mt-3 break-words text-sm text-slate-500">
            {error}
          </p>

          <p className="mt-3 text-xs text-slate-400">
            Please check your CSV link and Google Sheets
            publishing settings.
          </p>
        </div>
      </section>
    );
  }

  // Empty state when the public sheet has no student records.
  if (total === 0) {
    return (
      <section
        id="al-2026-achievers"
        className="bg-[#f8fafc] px-4 py-20"
      >
        <div className="mx-auto max-w-2xl rounded-3xl border border-amber-100 bg-white p-10 text-center shadow-sm">
          <Trophy
            className="mx-auto mb-5 text-amber-500"
            size={45}
          />

          <h2 className="text-2xl font-black text-slate-900">
            2026 A/L Achievers
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            We are preparing our verified student achievements.
            Check back soon to celebrate their success!
          </p>
        </div>
      </section>
    );
  }

  // Position of a card relative to the current one: -1 left, 0 centre, 1 right.
  const getOffset = (index) => {
    let offset = (index - current + total) % total;
    if (offset > total / 2) offset -= total;
    return offset;
  };

  const openSlideshow = () => {
    setHovered(false);
    setPlaying(true);
    setFullscreen(true);
  };

  const buttonClass =
    "flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-lg transition hover:scale-110 hover:bg-amber-400";

  const stage = (
    <div className="w-full">
      {/* 3D carousel */}
      <div
        className="al-stage grid overflow-hidden py-6"
        role="region"
        aria-roledescription="carousel"
        aria-label="2026 A/L achievers"
        tabIndex={0}
        onKeyDown={(event) => {
          if (fullscreen) return;
          if (event.key === "ArrowRight") nextSlide();
          if (event.key === "ArrowLeft") prevSlide();
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && !fullscreen) setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {students.map((student, index) => {
          const offset = getOffset(index);
          const isActive = offset === 0;
          const isSide = Math.abs(offset) === 1;

          return (
            <div
              key={student.id}
              className={`al-slide w-[88%] justify-self-center md:w-[76%] ${
                isActive ? "al-active" : "cursor-pointer"
              }`}
              style={{
                transform: `translateX(${offset * 86}%) scale(${isActive ? 1 : 0.8}) rotateY(${offset * -18}deg)`,
                opacity: isActive ? 1 : isSide ? 0.4 : 0,
                zIndex: isActive ? 3 : isSide ? 2 : 1,
                visibility: isActive || isSide ? "visible" : "hidden",
              }}
              onClick={isActive ? undefined : () => setActiveIndex(index)}
              aria-hidden={!isActive}
            >
              <AchievementCard student={student} active={isActive} />
            </div>
          );
        })}
      </div>

      {total > 1 && (
        <>
          {/* Progress bar: the next slide starts when it is full */}
          <div className="mx-auto mt-2 h-1.5 w-56 overflow-hidden rounded-full bg-slate-300/50">
            <div
              key={current}
              className="al-progress h-full bg-gradient-to-r from-amber-400 to-yellow-600"
              style={{
                animationDuration: `${SLIDE_SECONDS}s`,
                animationPlayState: playing && !hovered ? "running" : "paused",
              }}
              onAnimationEnd={nextSlide}
            />
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={prevSlide} aria-label="Previous student" className={buttonClass}>
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className={buttonClass}
            >
              {playing ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button type="button" onClick={nextSlide} aria-label="Next student" className={buttonClass}>
              <ChevronRight size={22} />
            </button>
            {!fullscreen && (
              <button type="button" onClick={openSlideshow} aria-label="Full-screen slideshow" className={buttonClass}>
                <Maximize2 size={20} />
              </button>
            )}
          </div>

          {/* Dots, only for a small number of students */}
          {total <= 12 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {students.map((student, index) => (
                <button
                  key={student.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show student ${index + 1}`}
                  aria-current={current === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === index ? "w-10 bg-amber-500" : "w-2.5 bg-slate-300 hover:bg-amber-300"
                  }`}
                />
              ))}
            </div>
          )}
        </>
      )}

      <p className="mt-4 text-center text-xs font-semibold tracking-widest text-slate-400">
        STUDENT {current + 1} OF {total}
      </p>
    </div>
  );

  return (
    <section
      id="al-2026-achievers"
      className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-amber-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="al-fade-up mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-2 text-xs font-extrabold tracking-widest text-amber-700">
            <Sparkles size={16} />
            G.C.E. ADVANCED LEVEL EXAMINATION 2026
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Celebrating{" "}
            <span className="al-shimmer bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <h3 className="mt-4 text-xl font-bold text-blue-950 sm:text-2xl">
            Congratulations to Our Brilliant Sasnaka Sansada Members!
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Every achievement tells a story of dedication,
            perseverance, and determination. Today, we proudly
            celebrate our verified 2026 A/L achievers, all proud members
            of Sasnaka Sansada.
          </p>
        </div>

        {/* Statistics */}
        <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-3">
          <div className="al-fade-up rounded-2xl border border-amber-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Trophy
              className="mx-auto mb-2 text-amber-500"
              size={26}
            />

            <p className="text-3xl font-black text-slate-900">
              {total}
            </p>

            <p className="mt-1 text-xs font-semibold text-slate-500">
              Verified Achievers
            </p>
          </div>

          <div className="al-fade-up rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <GraduationCap
              className="mx-auto mb-2 text-blue-600"
              size={26}
            />

            <p className="text-3xl font-black text-slate-900">
              2026
            </p>

            <p className="mt-1 text-xs font-semibold text-slate-500">
              A/L Examination
            </p>
          </div>

          <div className="al-fade-up col-span-2 rounded-2xl border border-pink-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:col-span-1">
            <Heart
              className="mx-auto mb-2 text-pink-500"
              size={26}
            />

            <p className="text-xl font-black text-slate-900">
              Proud of You!
            </p>

            <p className="mt-1 text-xs font-semibold text-slate-500">
              LearnSteer Family
            </p>
          </div>
        </div>

        {/* Achievement carousel */}
        {!fullscreen && stage}

        {/* Refresh warning */}
        {error && (
          <p className="mt-4 text-center text-xs text-amber-700">
            Could not refresh the latest data. Showing previously
            loaded achievements.
          </p>
        )}


        {/* Congratulations message */}
        <div className="mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-8 text-center shadow-2xl md:p-12">
          <PartyPopper
            className="mx-auto mb-5 text-amber-300"
            size={38}
          />

          <h3 className="text-2xl font-black text-white md:text-3xl">
            Your Success Inspires Us All!
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 md:text-base">
            Your success is more than an achievement; it is an
            inspiration to everyone around you. Your dedication,
            determination and countless hours of hard work have
            brought you to this remarkable milestone.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-blue-100 md:text-base">
            Congratulations to all our Sasnaka Sansada 2026 A/L achievers!
            May this success be the beginning of an extraordinary
            journey. We are incredibly proud of you!
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-6 py-3 text-sm font-bold text-amber-200">
            <Sparkles size={17} />
            With Love, The LearnSteer Family
          </div>
        </div>
      </div>

      {/* Full-screen slideshow */}
      {fullscreen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-900/95 backdrop-blur"
            role="dialog"
            aria-modal="true"
            aria-label="Achievers slideshow"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setFullscreen(false)}
              aria-label="Close slideshow"
              className="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg"
            >
              <X size={22} />
            </button>
            <div className="mx-auto flex min-h-full max-w-7xl items-center px-4 py-16">
              {stage}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}