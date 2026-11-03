import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { WaitlistSchema, submitWaitlist } from '../../lib/waitlist';

/* =========================================================================
   VECTOR SVG ICONS (NO RAW EMOJIS)
   ========================================================================= */

function RocketIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96l-5.96-5.96m0 0A6 6 0 002.25 14.25h4.8m2.58-5.84l-4.5 4.5" />
    </svg>
  );
}

function CompassIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L9.75 14.25m4.5-4.5L16.5 7.5 12 12l4.5-4.5zM9.75 14.25L7.5 16.5 12 12 9.75 14.25z" />
    </svg>
  );
}

function MicroscopeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75h4.5M12 3.75v6m-4.5 10.5h9m-9-3h9m-4.5-7.5a4.5 4.5 0 014.5 4.5v3h-9v-3a4.5 4.5 0 014.5-4.5z" />
    </svg>
  );
}

function CogIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function GraduationCapIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-5.25 6.557q.53.078 1.066.138" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function PlusIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function ZapIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  );
}

function TargetIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function LightBulbIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6 6 0 10-6-6 6 6 0 006 6zm-3 8.25h6m-4.5 2.25h3" />
    </svg>
  );
}

function UsersIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  );
}

function SparklesIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}

const Ctx = createContext(null);

export function useModalCtx() {
  const v = useContext(Ctx);
  if (!v) throw new Error('JoinWaitlistModal components used outside ModalProvider');
  return v;
}

/* ---------- Provider ---------- */

const DEFAULT_SURVEY = {
  name: '',
  email: '',
  phone: '+94 ',
  stream: '',
  features: [],
  obstacleCategory: 'Expensive Tutes & High Tuition Fees',
  obstacleDetail: '',
  dreamFeature: '',
  collaborationTags: ['District Study Circles', 'Past Paper Discussion Boards'],
  collaborationFeedback: '',
};

export function Provider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState('page2-contact');
  const [surveyData, setSurveyData] = useState(DEFAULT_SURVEY);
  const lastFocused = useRef(null);

  const open = useCallback((preselectedStream) => {
    lastFocused.current = document.activeElement;
    if (preselectedStream) {
      setSurveyData((prev) => ({ ...prev, stream: preselectedStream }));
    }
    setStep('page2-contact');
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const updateSurvey = useCallback((patch) => {
    setSurveyData((prev) => ({ ...prev, ...patch }));
  }, []);

  // Lock body scroll and restore focus
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (lastFocused.current && lastFocused.current.focus) {
        lastFocused.current.focus();
      }
    }
  }, [isOpen]);

  const value = useMemo(
    () => ({ isOpen, open, close, step, setStep, surveyData, updateSurvey }),
    [isOpen, open, close, step, setStep, surveyData, updateSurvey],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/* ---------- OpenButton ---------- */

export function OpenButton({ variant, children, stream }) {
  const { open } = useModalCtx();
  if (variant === 'nav') {
    return (
      <button
        type="button"
        onClick={() => open(stream)}
        className="btn-fill-hover inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap
                   bg-brand-ink text-white font-semibold text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5 rounded-full
                   shadow-[0_8px_22px_-6px_rgba(15,36,58,0.6)] hover:shadow-[0_14px_28px_-6px_rgba(15,36,58,0.75)]
                   focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-1/30"
      >
        <span className="relative z-10 flex items-center gap-1.5 sm:gap-2">{children}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => open(stream)}
      className="btn-fill-hover group inline-flex items-center gap-2 sm:gap-2.5 cursor-pointer whitespace-nowrap
                 bg-brand-ink text-white font-bold text-sm sm:text-base px-7 sm:px-[38px] py-3.5 sm:py-[17px] rounded-full
                 shadow-[0_18px_38px_-10px_rgba(15,36,58,0.65)] hover:shadow-[0_24px_48px_-10px_rgba(15,36,58,0.8)]
                 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-1/30"
    >
      <span className="relative z-10 flex items-center gap-2 sm:gap-2.5">{children}</span>
    </button>
  );
}

/* ---------- Helpers ---------- */

function getFocusable(root) {
  return Array.from(
    root.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled') && !el.hidden);
}

/* ---------- Confetti Component for Page 4 ---------- */

const STATIC_CONFETTI_PIECES = Array.from({ length: 32 }, (_, i) => ({
  id: i,
  x: (i * 13.7) % 100,
  y: -10 - ((i * 7) % 25),
  size: 6 + (i % 8),
  color: ['#0284C7', '#2563EB', '#FF8A65', '#10B981', '#F59E0B', '#8B5CF6'][i % 6],
  delay: (i * 0.12) % 1.5,
  duration: 2.2 + ((i * 0.17) % 1.8),
  rotation: (i * 47) % 360,
}));

function ConfettiParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-30">
      {STATIC_CONFETTI_PIECES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-sm opacity-90"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.4}px`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
            animation: `fall ${p.duration}s ease-out ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- ModalBody ---------- */

export function ModalBody() {
  const { isOpen, close, step, setStep, surveyData, updateSurvey } = useModalCtx();
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const nameInputRef = useRef(null);

  // Form error state
  const [errorMsg, setErrorMsg] = useState('');
  const [errorField, setErrorField] = useState(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(5);

  const handleClose = useCallback(() => {
    setErrorMsg('');
    setErrorField(undefined);
    setIsSubmitting(false);
    setRedirectCountdown(5);
    close();
  }, [close]);

  // Final Survey Submission
  const handleFinalSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await submitWaitlist(surveyData);
      if (res && res.ok) {
        setRedirectCountdown(5);
        setStep('page4-thankyou');
      } else {
        setErrorMsg('Failed to submit. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please verify your connection.');
    } finally {
      setIsSubmitting(false);
    }
  }, [isSubmitting, surveyData, setStep]);

  // Auto-focus first input on open
  useEffect(() => {
    if (!isOpen || step !== 'page2-contact') return;
    const t = setTimeout(() => nameInputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [isOpen, step]);

  // Trap focus, ESC, Enter, and keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        handleClose();
        return;
      }

      const activeTag = document.activeElement?.tagName;

      // Wizard keyboard navigation
      if (step.startsWith('page3-wizard')) {
        if (e.key === 'Enter' && activeTag !== 'TEXTAREA') {
          e.preventDefault();
          if (step === 'page3-wizard-1') {
            if (surveyData.stream) setStep('page3-wizard-2');
          } else if (step === 'page3-wizard-2') {
            setStep('page3-wizard-3');
          } else if (step === 'page3-wizard-3') {
            setStep('page3-wizard-4');
          } else if (step === 'page3-wizard-4') {
            setStep('page3-wizard-5');
          } else if (step === 'page3-wizard-5') {
            handleFinalSubmit();
          }
          return;
        }

        // Single select shortcuts on Question 1
        if (step === 'page3-wizard-1' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
          const k = e.key.toLowerCase();
          if (k === 'a' || k === '1') {
            updateSurvey({ stream: 'Physical Science' });
            setStep('page3-wizard-2');
            return;
          }
          if (k === 'b' || k === '2') {
            updateSurvey({ stream: 'Biological Science' });
            setStep('page3-wizard-2');
            return;
          }
          if (k === 'c' || k === '3') {
            updateSurvey({ stream: 'Technology Stream' });
            setStep('page3-wizard-2');
            return;
          }
          if (k === 'd' || k === '4') {
            updateSurvey({ stream: 'Other / Educator / Parent' });
            setStep('page3-wizard-2');
            return;
          }
        }
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = getFocusable(modalRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, isSubmitting, handleClose, step, surveyData.stream, updateSurvey, setStep, handleFinalSubmit]);

  // Page 4 Auto-redirect 5s countdown
  useEffect(() => {
    if (!isOpen || step !== 'page4-thankyou') return;
    const interval = setInterval(() => {
      setRedirectCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, step, handleClose]);

  // Page 2 Submission -> Transition to Page 3
  const handlePage2Submit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setErrorField(undefined);

    const validation = WaitlistSchema.safeParse({
      name: surveyData.name,
      email: surveyData.email,
      phone: surveyData.phone,
    });

    if (!validation.success) {
      const first = validation.error.issues[0];
      setErrorMsg(first.message);
      setErrorField(first.path[0]);
      return;
    }

    // Phone minimal sanity check for Sri Lankan number
    const cleanPhone = (surveyData.phone || '').replace(/[\s\-()]/g, '');
    if (cleanPhone.length < 9) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      setErrorField('phone');
      return;
    }

    setStep('page3-wizard-1');
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current && !isSubmitting) close();
      }}
      className="fixed inset-0 z-[100] p-3 sm:p-6 backdrop-blur-md bg-slate-900/40 flex items-center justify-center motion-safe:animate-modal-in"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-[560px] max-h-[calc(100dvh-24px)] overflow-y-auto bg-white rounded-2xl sm:rounded-[28px] p-5 sm:p-8 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.35)] border border-[#E2E8F0] motion-safe:animate-modal-in"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={close}
          disabled={isSubmitting}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 text-brand-slate hover:bg-slate-200 hover:text-brand-ink grid place-items-center text-lg leading-none transition-all cursor-pointer z-20 disabled:opacity-50"
        >
          ×
        </button>

        {/* =========================================================================
            PAGE 2: "JOIN NOW" MODAL DIALOG (Pop-up Overlay)
           ========================================================================= */}
        {step === 'page2-contact' && (
          <div>
            {/* Header */}
            <div className="text-center mb-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-1/10 border border-sky-1/25 text-sky-deep text-xs font-bold mb-3 shadow-xs">
                <RocketIcon className="w-3.5 h-3.5 text-sky-deep" /> Exclusive Early Access
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-[28px] text-brand-ink tracking-tight leading-tight">
                Join the Learn-Steer 2.0 Initiative
              </h2>
              <p className="mt-2 text-sm text-brand-slate leading-relaxed">
                Help us shape the future of free A/L education across Sri Lanka.
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handlePage2Submit} noValidate className="space-y-4">
              {/* Full Name */}
              <div className="relative">
                <label
                  htmlFor="contactName"
                  className="block text-xs font-bold text-brand-ink mb-1.5"
                >
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-slate-400 text-sm pointer-events-none">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <input
                    ref={nameInputRef}
                    id="contactName"
                    type="text"
                    required
                    placeholder="e.g. Nimasha Perera"
                    value={surveyData.name}
                    onChange={(e) => {
                      updateSurvey({ name: e.target.value });
                      if (errorField === 'name') setErrorMsg('');
                    }}
                    className={`w-full text-sm text-brand-navy pl-10 pr-4 py-3 rounded-xl border bg-slate-50/50 outline-none transition-all placeholder:text-slate-400 ${
                      errorField === 'name'
                        ? 'border-red-500 ring-2 ring-red-500/15'
                        : 'border-[#E2E8F0] focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 focus:bg-white'
                    }`}
                  />
                </div>
              </div>

              {/* Student Email Address */}
              <div className="relative">
                <label
                  htmlFor="contactEmail"
                  className="block text-xs font-bold text-brand-ink mb-1.5"
                >
                  Student Email Address
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-slate-400 text-sm pointer-events-none">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={surveyData.email}
                    onChange={(e) => {
                      updateSurvey({ email: e.target.value });
                      if (errorField === 'email') setErrorMsg('');
                    }}
                    className={`w-full text-sm text-brand-navy pl-10 pr-4 py-3 rounded-xl border bg-slate-50/50 outline-none transition-all placeholder:text-slate-400 ${
                      errorField === 'email'
                        ? 'border-red-500 ring-2 ring-red-500/15'
                        : 'border-[#E2E8F0] focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 focus:bg-white'
                    }`}
                  />
                </div>
              </div>

              {/* WhatsApp / Phone Number */}
              <div className="relative">
                <label
                  htmlFor="contactPhone"
                  className="block text-xs font-bold text-brand-ink mb-1.5"
                >
                  WhatsApp / Phone Number
                </label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 flex items-center gap-1.5 text-slate-500 text-xs font-semibold pointer-events-none">
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>🇱🇰</span>
                  </div>
                  <input
                    id="contactPhone"
                    type="tel"
                    required
                    placeholder="+94 77 123 4567"
                    value={surveyData.phone}
                    onChange={(e) => {
                      updateSurvey({ phone: e.target.value });
                      if (errorField === 'phone') setErrorMsg('');
                    }}
                    className={`w-full text-sm text-brand-navy pl-16 pr-4 py-3 rounded-xl border bg-slate-50/50 outline-none transition-all placeholder:text-slate-400 ${
                      errorField === 'phone'
                        ? 'border-red-500 ring-2 ring-red-500/15'
                        : 'border-[#E2E8F0] focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 focus:bg-white'
                    }`}
                  />
                </div>
              </div>

              {/* Error prompt */}
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium text-center">
                  {errorMsg}
                </div>
              )}

              {/* CTA Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-brand-ink hover:bg-[#1d3350] text-white font-bold text-sm sm:text-base shadow-pill-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Continue to Quick Survey</span>
                  <span aria-hidden>→</span>
                </button>
              </div>

              {/* Micro-copy */}
              <p className="flex items-center justify-center gap-1.5 text-xs text-brand-slate text-center pt-1 font-medium">
                <svg className="w-3.5 h-3.5 text-emerald-600 flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Zero spam. 100% free forever for Sri Lankan students.</span>
              </p>
            </form>
          </div>
        )}

        {/* =========================================================================
            PAGE 3: MULTI-STEP INTERACTIVE QUESTION FLOW (Wizard Style)
           ========================================================================= */}
        {step.startsWith('page3-wizard') && (
          <div className="space-y-6">
            {/* Top Wizard Bar: Back Button, Progress & Step indicator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between pr-8 sm:pr-10">
                <button
                  type="button"
                  onClick={() => {
                    if (step === 'page3-wizard-1') setStep('page2-contact');
                    else if (step === 'page3-wizard-2') setStep('page3-wizard-1');
                    else if (step === 'page3-wizard-3') setStep('page3-wizard-2');
                    else if (step === 'page3-wizard-4') setStep('page3-wizard-3');
                    else if (step === 'page3-wizard-5') setStep('page3-wizard-4');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-slate hover:text-brand-ink transition cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Back</span>
                </button>

                <div className="text-xs font-bold text-sky-2 uppercase tracking-wider">
                  {step === 'page3-wizard-1' && 'Step 1 of 5'}
                  {step === 'page3-wizard-2' && 'Step 2 of 5'}
                  {step === 'page3-wizard-3' && 'Step 3 of 5'}
                  {step === 'page3-wizard-4' && 'Step 4 of 5'}
                  {step === 'page3-wizard-5' && 'Step 5 of 5'}
                </div>

                <div className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md hidden sm:inline-flex items-center gap-1">
                  <span>Enter</span>
                  <span className="font-mono">↵</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-1 to-sky-2 transition-all duration-300"
                  style={{
                    width:
                      step === 'page3-wizard-1'
                        ? '20%'
                        : step === 'page3-wizard-2'
                        ? '40%'
                        : step === 'page3-wizard-3'
                        ? '60%'
                        : step === 'page3-wizard-4'
                        ? '80%'
                        : '100%',
                  }}
                />
              </div>
            </div>

            {/* ---------------- Question 1: Stream MCQ Single Select Card ---------------- */}
            {step === 'page3-wizard-1' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-1/15 text-sky-deep flex items-center justify-center flex-none">
                    <CompassIcon className="w-5 h-5 text-sky-2" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-ink leading-tight">
                      Which A/L stream are you preparing for?
                    </h3>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Select your target syllabus to personalize your platform experience.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  {[
                    {
                      key: 'A',
                      val: 'Physical Science',
                      icon: <CompassIcon className="w-4 h-4 text-sky-2" />,
                      title: 'Physical Science',
                      desc: 'Combined Maths, Physics, Chemistry / ICT',
                    },
                    {
                      key: 'B',
                      val: 'Biological Science',
                      icon: <MicroscopeIcon className="w-4 h-4 text-emerald-600" />,
                      title: 'Biological Science',
                      desc: 'Biology, Chemistry, Physics / Agriculture',
                    },
                    {
                      key: 'C',
                      val: 'Technology Stream',
                      icon: <CogIcon className="w-4 h-4 text-amber-600" />,
                      title: 'Technology Stream',
                      desc: 'Engineering / Biosystems Tech & Science for Tech',
                    },
                    {
                      key: 'D',
                      val: 'Other / Educator / Parent',
                      icon: <GraduationCapIcon className="w-4 h-4 text-purple-600" />,
                      title: 'Other / Educator / Parent',
                      desc: 'Commerce, Arts, or Academic Mentor',
                    },
                  ].map((opt) => {
                    const isSelected = surveyData.stream === opt.val;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          updateSurvey({ stream: opt.val });
                          setStep('page3-wizard-2');
                        }}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer group ${
                          isSelected
                            ? 'border-sky-2 bg-sky-1/10 ring-2 ring-sky-2/20'
                            : 'border-[#E2E8F0] hover:border-sky-2/50 hover:bg-slate-50/70'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-sky-1/20 font-mono font-bold text-xs text-brand-ink flex items-center justify-center flex-none">
                            {opt.key}
                          </span>
                          <div>
                            <div className="text-sm font-bold text-brand-ink flex items-center gap-1.5">
                              <span>{opt.icon}</span>
                              <span>{opt.title}</span>
                            </div>
                            <div className="text-xs text-brand-slate mt-0.5">{opt.desc}</div>
                          </div>
                        </div>
                        <span className={`w-5 h-5 rounded-full border grid place-items-center text-xs ${
                          isSelected ? 'border-sky-2 bg-sky-2 text-white' : 'border-slate-300'
                        }`}>
                          {isSelected && <CheckIcon className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ---------------- Question 2: Multi-Select Feature Pills ---------------- */}
            {step === 'page3-wizard-2' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-1/15 text-sky-deep flex items-center justify-center flex-none">
                    <ZapIcon className="w-5 h-5 text-sky-2" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-ink leading-tight">
                      Which feature would elevate your preparation most?
                    </h3>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Select all that apply to your study needs.
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  {[
                    'Comprehensive Past Paper Wiwarana (Detailed Explanations)',
                    'Real-time Timed Mock Exams with Island Ranking',
                    'Smart Flashcards & Formula Summaries',
                    '1-on-1 Peer Discussion & Mentor Forums',
                    'Predictive Weakness Diagnostics',
                  ].map((feat) => {
                    const isChecked = surveyData.features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => {
                          const updated = isChecked
                            ? surveyData.features.filter((f) => f !== feat)
                            : [...surveyData.features, feat];
                          updateSurvey({ features: updated });
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                          isChecked
                            ? 'border-sky-2 bg-sky-1/10 text-brand-ink font-semibold shadow-xs'
                            : 'border-[#E2E8F0] hover:border-sky-2/40 text-brand-slate bg-white'
                        }`}
                      >
                        <span className="text-xs sm:text-sm">{feat}</span>
                        <span
                          className={`w-5 h-5 rounded-md border grid place-items-center text-xs flex-none ${
                            isChecked
                              ? 'border-sky-2 bg-sky-2 text-white'
                              : 'border-slate-300 bg-slate-50'
                          }`}
                        >
                          {isChecked && <CheckIcon className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setStep('page3-wizard-3')}
                    className="w-full py-3 px-6 rounded-full bg-brand-ink hover:bg-[#1d3350] text-white font-bold text-sm shadow-pill-sm hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Continue to Obstacles</span>
                    <span aria-hidden>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* ---------------- Question 3: Obstacle Category + Textarea Combo ---------------- */}
            {step === 'page3-wizard-3' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-coral/20 text-[#B05E12] flex items-center justify-center flex-none">
                    <TargetIcon className="w-5 h-5 text-coral" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-ink leading-tight">
                      What is your biggest obstacle with study resources?
                    </h3>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Select primary roadblock and share what you wish was free.
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-brand-ink mb-1.5">
                      Obstacle Category
                    </label>
                    <select
                      value={surveyData.obstacleCategory}
                      onChange={(e) => updateSurvey({ obstacleCategory: e.target.value })}
                      className="w-full text-xs sm:text-sm text-brand-navy px-3.5 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50/50 outline-none focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 cursor-pointer"
                    >
                      <option value="Expensive Tutes & High Tuition Fees">Expensive Tutes / Tuition Fees</option>
                      <option value="Lack of Clear Past Paper Wiwarana">Lack of Clear Past Paper Wiwarana</option>
                      <option value="Overwhelming Syllabus Pace & School Pressure">Overwhelming Syllabus Pace</option>
                      <option value="No Practical Laboratory Guidance or Support">No Practical Guidance</option>
                      <option value="Other Study Challenges">Other Study Challenges</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-ink mb-1.5">
                      Tell us what you wish was available for free...
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Past paper mark schemes explained by island rankers, organic conversions flashcards, free mock tests..."
                      value={surveyData.obstacleDetail}
                      onChange={(e) => updateSurvey({ obstacleDetail: e.target.value })}
                      className="w-full text-xs sm:text-sm text-brand-navy p-3.5 rounded-xl border border-[#E2E8F0] bg-slate-50/50 outline-none focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('page3-wizard-4')}
                    className="w-full py-3 px-6 rounded-full bg-brand-ink hover:bg-[#1d3350] text-white font-bold text-sm shadow-pill-sm hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Next: Dream Feature</span>
                    <span aria-hidden>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* ---------------- Question 4: Dream Feature Textarea + Counter ---------------- */}
            {step === 'page3-wizard-4' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-1/15 text-sky-deep flex items-center justify-center flex-none">
                    <LightBulbIcon className="w-5 h-5 text-sky-2" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-ink leading-tight">
                      If you could design a dream feature, what would it be?
                    </h3>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Your response directly guides our engineering team.
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <textarea
                    rows={4}
                    maxLength={300}
                    placeholder="e.g., Audio notes, AI revision assistant, paper marking rubrics, timed formula recall challenges..."
                    value={surveyData.dreamFeature}
                    onChange={(e) => updateSurvey({ dreamFeature: e.target.value })}
                    className="w-full text-xs sm:text-sm text-brand-navy p-3.5 rounded-xl border border-[#E2E8F0] bg-slate-50/50 outline-none focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 placeholder:text-slate-400"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 px-1">
                    <span>Keep it short & impactful</span>
                    <span>{surveyData.dreamFeature.length} / 300</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('page3-wizard-5')}
                    className="w-full py-3 px-6 rounded-full bg-brand-ink hover:bg-[#1d3350] text-white font-bold text-sm shadow-pill-sm hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Final Question: Collaboration</span>
                    <span aria-hidden>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* ---------------- Question 5: Collaboration Tags + Submit ---------------- */}
            {step === 'page3-wizard-5' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-none">
                    <UsersIcon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-brand-ink leading-tight">
                      How would you like students to collaborate?
                    </h3>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Select preferred study formats & share any ideas.
                    </p>
                  </div>
                </div>

                {/* Collaboration Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'District Study Circles',
                    'Silent Virtual Study Rooms',
                    'Past Paper Discussion Boards',
                    '1-on-1 University Mentorship',
                    'Island-Wide Doubt Solving',
                  ].map((tag) => {
                    const isSelected = surveyData.collaborationTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          const updated = isSelected
                            ? surveyData.collaborationTags.filter((t) => t !== tag)
                            : [...surveyData.collaborationTags, tag];
                          updateSurvey({ collaborationTags: updated });
                        }}
                        className={`text-xs px-3 py-2 rounded-full border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-sky-2 text-white border-sky-2 font-semibold shadow-xs'
                            : 'bg-slate-50 text-brand-slate border-slate-200 hover:border-sky-2/40'
                        }`}
                      >
                        {isSelected ? <CheckIcon className="w-3 h-3 text-white" /> : <PlusIcon className="w-3 h-3 text-brand-slate" />}
                        <span>{tag}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Optional Feedback Box */}
                <div className="pt-1">
                  <label className="block text-xs font-bold text-brand-ink mb-1">
                    Collaboration Suggestions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Anonymous doubt channels, weekly university live Q&A..."
                    value={surveyData.collaborationFeedback}
                    onChange={(e) => updateSurvey({ collaborationFeedback: e.target.value })}
                    className="w-full text-xs text-brand-navy p-3 rounded-xl border border-[#E2E8F0] bg-slate-50/50 outline-none focus:border-sky-2 focus:ring-4 focus:ring-sky-1/15 placeholder:text-slate-400"
                  />
                </div>

                {/* Final Error Prompt */}
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium text-center">
                    {errorMsg}
                  </div>
                )}

                {/* Final Submit CTA Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-sky-2 to-blue-600 hover:from-blue-600 hover:to-sky-deep text-white font-bold text-sm sm:text-base shadow-pill-lg hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span>Saving Response…</span>
                    ) : (
                      <>
                        <span>Submit Ideas & Complete Registration</span>
                        <SparklesIcon className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            PAGE 4: THANK-YOU & AUTO-REDIRECT SCREEN
           ========================================================================= */}
        {step === 'page4-thankyou' && (
          <div className="relative text-center py-4 sm:py-6 overflow-hidden">
            <ConfettiParticles />

            {/* Glowing circular badge with animated checkmark */}
            <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-xl animate-pulse" />
              <div className="relative w-18 h-18 rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-400 text-emerald-600 flex items-center justify-center shadow-lg">
                <svg
                  className="w-9 h-9 animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.8}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Headline */}
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-ink tracking-tight">
              You&apos;re Officially on Board!
            </h2>

            {/* Body */}
            <p className="mt-3 text-sm text-brand-slate leading-relaxed max-w-md mx-auto">
              Thank you for empowering Sri Lanka&apos;s education movement. Your insights will directly shape Learn-Steer 2.0.
            </p>

            {/* Student Badge Card */}
            <div className="my-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left text-xs max-w-sm mx-auto space-y-1.5">
              <div className="flex justify-between text-brand-ink font-bold">
                <span>{surveyData.name || 'Student Partner'}</span>
                <span className="text-sky-2 font-mono">EARLY ACCESS #LS-2026</span>
              </div>
              <div className="text-brand-slate truncate">{surveyData.email}</div>
              {surveyData.stream && (
                <div className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-sky-1/15 text-sky-deep font-semibold text-[11px]">
                  {surveyData.stream}
                </div>
              )}
            </div>

            {/* Circular Countdown Redirect Mechanism */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-brand-slate">
                {/* Small SVG circle countdown */}
                <div className="relative w-6 h-6 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-200"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-sky-2 transition-all duration-1000 ease-linear"
                      strokeDasharray="100, 100"
                      strokeDashoffset={`${100 - (redirectCountdown / 5) * 100}`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-bold text-brand-ink">
                    {redirectCountdown}
                  </span>
                </div>
                <span>Redirecting to landing page in {redirectCountdown} seconds...</span>
              </div>

              {/* Fallback Link */}
              <button
                type="button"
                onClick={close}
                className="text-xs font-semibold text-sky-2 hover:text-sky-deep hover:underline transition cursor-pointer"
              >
                Click here if you are not redirected automatically →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Compound Export ---------- */

export default function JoinWaitlistModal() {
  return (
    <Provider>
      <ModalBody />
    </Provider>
  );
}

