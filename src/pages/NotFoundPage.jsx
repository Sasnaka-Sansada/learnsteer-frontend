import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, LayoutDashboard } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer_2 from "../components/Footer_2";
import LottiePlayer from "../components/LottiePlayer";
import nightEvilAnimation from "../assets/lottie/find_anim.json";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between selection:bg-sky-1/20 selection:text-sky-deep font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-xl w-full text-center flex flex-col items-center animate-modal-in">
          {/* Error Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-coral/10 border border-coral/30 text-coral-deep text-xs font-bold tracking-wider uppercase mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-coral-deep"></span>
            </span>
            <span>404 Error · Lost in Syllabus</span>
          </div>

          {/* Lottie Animation Display */}
          <div className="relative my-2 flex items-center justify-center">
            <div className="w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
              <LottiePlayer
                animationData={nightEvilAnimation}
                className="w-full h-full object-contain"
                loop={true}
                autoplay={true}
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-brand-ink tracking-tight font-heading mt-2 max-w-xl leading-tight">
            Page Not Found
          </h1>

          {/* Subtitle Description */}
          <p className="mt-3 text-sm sm:text-base text-brand-slate max-w-md leading-relaxed font-normal">
            Oops! The page you are looking for doesn&#39;t seem to exist, has
            been relocated, or is temporarily unavailable. Let&#39;s get you
            back on track with your study session.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8 w-full">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-brand-ink border border-slate-300 text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-brand-ink hover:bg-brand-navy text-white text-sm font-semibold shadow-pill-sm hover:shadow-pill-sm-hover hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Student Dashboard</span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-brand-ink text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-1"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer_2 />
    </div>
  );
}
