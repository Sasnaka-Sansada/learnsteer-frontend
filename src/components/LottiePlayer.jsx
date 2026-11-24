import React, { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";

/**
 * LottiePlayer (Optimized for low-end devices & battery efficiency)
 * 
 * Performance features:
 * - IntersectionObserver: Automatically pauses animation when scrolled off-screen
 * - VisibilityState: Automatically pauses animation when browser tab is inactive
 * - Low-end device mode: Disables subframe rendering (setSubframe(false)) to drastically reduce CPU overhead
 * - Reduced motion support: Respects system prefers-reduced-motion
 * - Zero default JSON payload: No unused animation data bundled
 */
const LottiePlayer = ({
  animationData,
  loop = true,
  autoplay = true,
  className = "w-64 h-64",
  speed = 1,
}) => {
  const containerRef = useRef(null);
  const animRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !animationData) return;

    setHasError(false);
    let anim = null;
    let observer = null;

    try {
      // Detect low-end hardware (<= 4 CPU cores or low memory)
      const isLowEnd = typeof navigator !== "undefined" && (
        (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4)
      );

      // Check user/system preference for reduced motion
      const prefersReducedMotion = typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: loop && !prefersReducedMotion,
        autoplay: autoplay && !prefersReducedMotion,
        animationData: animationData,
      });

      // Avoid expensive sub-pixel floating point calculations on low-end hardware
      if (isLowEnd && anim.setSubframe) {
        anim.setSubframe(false);
      }

      if (speed !== 1) {
        anim.setSpeed(speed);
      }

      animRef.current = anim;

      // 1. Intersection Observer: Pause when offscreen, resume when visible
      if (typeof IntersectionObserver !== "undefined") {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (animRef.current) {
                if (entry.isIntersecting && !document.hidden && !prefersReducedMotion) {
                  animRef.current.play();
                } else {
                  animRef.current.pause();
                }
              }
            });
          },
          { threshold: 0.05 }
        );
        observer.observe(containerRef.current);
      }

      // 2. Tab visibility listener: Pause when user switches tabs to save battery
      const handleVisibilityChange = () => {
        if (!animRef.current) return;
        if (document.hidden) {
          animRef.current.pause();
        } else if (!prefersReducedMotion) {
          animRef.current.play();
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        if (observer) {
          observer.disconnect();
        }
        try {
          if (anim) {
            anim.destroy();
          }
        } catch (e) {
          // ignore destroy cleanup error
        }
      };
    } catch (err) {
      console.warn("LottiePlayer load error:", err);
      setHasError(true);
    }
  }, [animationData, loop, autoplay, speed]);

  if (hasError || !animationData) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-sky-50/50 rounded-2xl border border-sky-1/20 text-sky-2`}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 rounded-full border-3 border-sky-1 border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`${className} flex items-center justify-center`}
      aria-hidden="true"
    />
  );
};

export default LottiePlayer;
