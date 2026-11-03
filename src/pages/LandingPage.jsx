import React from 'react';
import HeroStage from '../components/landing/HeroStage';
import JoinWaitlistModal, {
  Provider as ModalProvider,
  OpenButton as ModalOpenButton,
  ModalBody,
} from '../components/landing/JoinWaitlistModal';
import SocialProof from '../components/landing/SocialProof';
import LandingContent from '../components/landing/LandingContent';

// Wrap named exports in a plain Modal namespace object.
const Modal = {
  Root: JoinWaitlistModal,
  Provider: ModalProvider,
  OpenButton: ModalOpenButton,
  Body: ModalBody,
};

export default function LandingPage() {
  return (
    <Modal.Provider>
      <main className="relative w-full min-h-screen bg-white text-brand-navy selection:bg-sky-1/25 selection:text-sky-deep">
        {/* GLOBAL HEADER & STICKY CTA */}
        <nav className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3 sm:py-4 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]/80 shadow-[0_4px_20px_-10px_rgba(15,42,68,0.05)] transition-all">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-5">
            <a href="#" className="flex items-center gap-2 sm:gap-[13px] group">
              <img
                src="/learnsteer-mark.png"
                alt="Learn-Steer logo: a globe centered on Sri Lanka, encircled by graduating students"
                className="drop-shadow-[0_6px_14px_rgba(30,120,200,0.28)] object-contain
                           w-10 h-10 sm:w-[52px] sm:h-[52px] group-hover:scale-105 transition-transform duration-400 ease-out"
              />
              <div className="flex flex-col leading-none">
                <b
                  aria-label="Learn-Steer version 2.0"
                  className="text-lg sm:text-[22px] font-extrabold tracking-[-0.4px] text-brand-ink flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  Learn-Steer
                  <span
                    className="inline-flex h-[18px] sm:h-5 items-center px-1.5 sm:px-2 rounded-[6px] sm:rounded-[7px]
                               bg-gradient-to-br from-sky-1 to-sky-2 text-white
                               text-[10px] sm:text-[11px] font-bold
                               shadow-[0_4px_10px_rgba(30,120,200,0.35)]"
                  >
                    2.0
                  </span>
                </b>
                <span className="mt-[3px] sm:mt-[5px] text-[10px] sm:text-[11px] font-semibold text-brand-slate tracking-[0.2px] max-[380px]:hidden">
                  by Sasnaka Sansada
                </span>
              </div>
            </a>
            <div className="flex items-center gap-3">
              <a
                href="/login"
                className="text-xs sm:text-sm font-semibold text-brand-slate hover:text-sky-2 px-3 py-1.5 transition"
              >
                Sign In
              </a>
              <Modal.OpenButton variant="nav">Join Now</Modal.OpenButton>
            </div>
          </div>
        </nav>

        {/* HERO SECTION */}
        <section className="relative w-full h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] min-h-[540px] sm:min-h-[580px] max-h-[1050px] overflow-hidden bg-white">
          {/* HERO copy */}
          <div
            className="absolute inset-x-0 top-0 bottom-1/2 max-md:bottom-[44%] z-[15]
                       flex flex-col items-center justify-center text-center
                       px-4 sm:px-6 pt-3 sm:pt-7 pb-3.5"
          >
            <SocialProof />
            <h1
              className="font-heading font-extrabold text-brand-ink whitespace-nowrap max-[560px]:whitespace-normal
                         tracking-[-0.03em] leading-[1.02]
                         text-[clamp(28px,7.2vw,68px)] max-md:text-[clamp(28px,7.6vw,46px)]"
            >
              Find Your Tribe,
              <br />
              <span className="text-sky-2">Build Your Future.</span>
            </h1>
            <p className="mt-3 sm:mt-4 max-w-[560px] text-brand-slate text-sm sm:text-base leading-[1.55] sm:leading-[1.6] font-medium">
              Connect with like-minded students for courses, community, and future opportunities.
              Be the first to know when Learn-Steer 2.0 launches.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-col items-center gap-2.5 sm:gap-[13px]">
              <Modal.OpenButton variant="hero">
                Join Waitlist Now <span aria-hidden>↗</span>
              </Modal.OpenButton>
              <p
                className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12.5px] font-semibold text-[#B05E12] whitespace-nowrap
                           before:content-[''] before:w-[7px] before:h-[7px] before:rounded-full
                           before:bg-coral before:shadow-[0_0_0_4px_rgba(255,138,101,0.22)]
                           motion-safe:before:animate-soft-pulse"
              >
                Only a few waitlist spots left
              </p>
            </div>
          </div>

          {/* HERO STAGE IMAGE */}
          <HeroStage />

          {/* Smooth Scroll Indicator to Mission Section */}
          <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-20 flex justify-center pointer-events-none">
            <a
              href="#mission"
              aria-label="Scroll down to Learn-Steer mission details"
              className="pointer-events-auto btn-fill-hover group inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full
                         bg-white/95 backdrop-blur-md border border-[#E2E8F0] shadow-sm text-xs font-bold
                         text-brand-slate hover:text-white hover:border-transparent hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>Explore Initiative</span>
                <svg className="w-3.5 h-3.5 text-sky-2 group-hover:text-white animate-bounce transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        {/* VALUE & ABOUT SECTIONS (BELOW HERO) */}
        <LandingContent />

        {/* JOIN NOW & INTERACTIVE MULTI-STEP MODAL */}
        <Modal.Body />
      </main>
    </Modal.Provider>
  );
}

