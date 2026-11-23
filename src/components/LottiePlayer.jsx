import React, { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";
import defaultAnimation from "../assets/lottie/edu.json";

/**
 * LottiePlayer
 * A flexible, fault-tolerant Lottie animation renderer using lottie-web.
 * 
 * Props:
 * - animationData: Object (JSON format)
 * - loop: boolean (default: true)
 * - autoplay: boolean (default: true)
 * - className: string
 * - speed: number (default: 1)
 */
const LottiePlayer = ({
  animationData = defaultAnimation,
  loop = true,
  autoplay = true,
  className = "w-64 h-64",
  speed = 1,
}) => {
  const containerRef = useRef(null);
  const animRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    setHasError(false);
    let anim = null;

    try {
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: loop,
        autoplay: autoplay,
        animationData: animationData,
      });

      if (speed !== 1) {
        anim.setSpeed(speed);
      }

      animRef.current = anim;
    } catch (err) {
      console.warn("LottiePlayer load error:", err);
      setHasError(true);
    }

    return () => {
      try {
        if (anim) {
          anim.destroy();
        }
      } catch (e) {
        // ignore destroy cleanup error
      }
    };
  }, [animationData, loop, autoplay, speed]);

  if (hasError) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-sky-50/50 rounded-2xl border border-sky-1/20 text-sky-2`}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full border-4 border-sky-1 border-t-transparent animate-spin" />
          <span className="text-xs font-semibold text-brand-slate">
            Loading animation...
          </span>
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
