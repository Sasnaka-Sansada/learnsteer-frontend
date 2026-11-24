import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SideBarLayout from "../components/SideBarLayout";
import {
  Calendar,
  Clock,
  Lock,
  CheckCircle2,
  AlertCircle,
  Shield,
  Zap,
  ArrowRight,
  ChevronRight,
  Info,
  X,
  Sparkles,
  Award,
  History,
  Check,
  CalendarDays
} from "lucide-react";
import strategyBanner from "../assets/images/exam-strategy-banner.webp";

// Mock data for exams
const mockExamsData = [
  {
    id: "bio-mock-4",
    subject: "BIOLOGY",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
    session: "Session #4",
    title: "Bio Mock #4 - May 20, 2025",
    dateMonth: "MAY",
    dateDay: "20",
    dateBg: "bg-[#004AC6] text-white",
    time: "08:30 AM - 11:30 AM",
    format: "MCQ & Essay",
    status: "bookable", // 'bookable', 'registered', 'locked'
    unlockProgress: 0,
  },
  {
    id: "maths-mock-2",
    subject: "COMBINED MATHS",
    badgeColor: "bg-orange-50 text-orange-700 border-orange-100",
    session: "Session #2",
    title: "Combined Maths Mock #2 - June 05, 2025",
    dateMonth: "JUN",
    dateDay: "05",
    dateBg: "bg-blue-50 text-[#004AC6] border border-blue-200",
    time: "01:00 PM - 04:00 PM",
    format: "Full Syllabus",
    status: "registerable",
    unlockProgress: 0,
  },
  {
    id: "chem-mock-5",
    subject: "CHEMISTRY",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-100",
    session: "Session #5",
    title: "Chemistry Mock #5 - June 18, 2025",
    dateMonth: "JUN",
    dateDay: "18",
    dateBg: "bg-slate-100 text-slate-400 border border-slate-200",
    time: "Unlocks at 80% Progress",
    format: "Locked",
    status: "locked",
    unlockProgress: 80,
  }
];

const MockExamSchedullingPage = () => {
  // Animating progress state
  const [progressBio, setProgressBio] = useState(0);
  const [progressMaths, setProgressMaths] = useState(0);
  const [progressChem, setProgressChem] = useState(0);

  // States for interactive actions
  const [exams, setExams] = useState(mockExamsData);
  const [bookingModal, setBookingModal] = useState(null); // 'bio-mock-4' or 'maths-mock-2' or null
  const [successToast, setSuccessToast] = useState("");
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState("20");

  useEffect(() => {
    // Animate eligibility progress bars on mount
    const timer1 = setTimeout(() => setProgressBio(75), 100);
    const timer2 = setTimeout(() => setProgressMaths(62), 300);
    const timer3 = setTimeout(() => setProgressChem(40), 500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  // Handle Action Button click
  const handleAction = (exam) => {
    if (exam.status === "locked") return;
    setBookingModal(exam);
  };

  // Confirm booking/registration
  const confirmAction = () => {
    if (!bookingModal) return;

    // Update state to booked/registered
    setExams((prevExams) =>
      prevExams.map((ex) => {
        if (ex.id === bookingModal.id) {
          return {
            ...ex,
            status: ex.status === "bookable" ? "booked" : "registered_done",
          };
        }
        return ex;
      })
    );

    const message =
      bookingModal.status === "bookable"
        ? `Seat booked successfully for ${bookingModal.title}! Your index is SS-2025-0482.`
        : `Registered successfully for ${bookingModal.title}!`;

    setSuccessToast(message);
    setBookingModal(null);

    // Auto dismiss toast
    setTimeout(() => {
      setSuccessToast("");
    }, 5000);
  };

  // Mock Calendar events
  const calendarEvents = {
    "20": { title: "Biology Mock #4", time: "08:30 AM - 11:30 AM", type: "MCQ & Essay" },
    "05": { title: "Combined Maths Mock #2", time: "01:00 PM - 04:00 PM", type: "Full Syllabus" },
    "18": { title: "Chemistry Mock #5 (Unlocks at 80%)", time: "Pending", type: "Locked" },
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3.5 rounded-xl shadow-xl border border-emerald-500 animate-bounce">
          <CheckCircle2 size={20} className="text-emerald-100 flex-shrink-0" />
          <p className="text-sm font-semibold">{successToast}</p>
          <button onClick={() => setSuccessToast("")} className="text-emerald-100 hover:text-white ml-2">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[12px] font-bold text-slate-400">
        <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
        <ChevronRight size={11} />
        <span className="text-[#0B56D2] font-semibold">Mock Exams Hub</span>
      </div>

      {/* Main Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-7 rounded-full bg-gradient-to-b from-[#0B56D2] to-[#1a6cf0]" />
            <h1 className="text-[1.8rem] font-extrabold text-slate-900 leading-tight">
              Mock Exam Hub
            </h1>
          </div>
          <p className="text-[14px] text-slate-500 ml-4">
            Simulate your A/L experience with Sasnaka Sansada proctored exams.
          </p>
        </div>

        {/* Last Result Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl px-5 py-3.5 shadow-sm flex items-center gap-3.5 min-w-[210px] self-start md:self-auto hover:shadow-md transition-all duration-200">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#004AC6]">
            <History size={20} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">
              Last Result
            </p>
            <p className="text-[15px] font-extrabold text-[#004AC6]">
              Mock #3: 72%
            </p>
          </div>
        </div>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">

        {/* ── LEFT COLUMN ──────────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Upcoming Schedule Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Calendar size={18} className="text-[#004AC6]" />
                </div>
                <h2 className="text-[15px] font-extrabold text-slate-800">Upcoming Schedule</h2>
              </div>
              <button
                onClick={() => setShowCalendarModal(true)}
                className="text-[12px] font-bold text-[#004AC6] hover:text-[#003A9E] flex items-center gap-1 transition-colors group"
              >
                View Full Calendar
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* List of Mock Exams */}
            <div className="p-6 divide-y divide-slate-100">
              {exams.map((exam) => {
                const isBooked = exam.status === "booked";
                const isRegistered = exam.status === "registered_done";
                const isLocked = exam.status === "locked";

                return (
                  <div
                    key={exam.id}
                    className="py-5 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-5 group/item transition-all"
                  >
                    <div className="flex items-start gap-4">
                      {/* Date Badge */}
                      <div
                        className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-bold flex-shrink-0 transition-transform duration-300 group-hover/item:scale-105 ${exam.dateBg}`}
                      >
                        <span className="text-[10px] tracking-widest uppercase leading-none opacity-80 mb-0.5">
                          {exam.dateMonth}
                        </span>
                        <span className="text-2xl font-black leading-none">
                          {exam.dateDay}
                        </span>
                      </div>

                      {/* Details */}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span
                            className={`px-2 py-0.5 text-[9px] font-extrabold tracking-wider border rounded-md uppercase ${exam.badgeColor}`}
                          >
                            {exam.subject}
                          </span>
                          <span className="text-xs font-semibold text-slate-400">
                            {exam.session}
                          </span>
                        </div>
                        <h3
                          className={`text-[15px] font-extrabold transition-colors ${
                            isLocked
                              ? "text-slate-400 line-through"
                              : "text-slate-800 group-hover/item:text-[#004AC6]"
                          }`}
                        >
                          {exam.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-2 text-[12px] text-slate-500 flex-wrap">
                          <span className="flex items-center gap-1.5 font-medium">
                            <Clock size={13} className="text-slate-400" />
                            {exam.time}
                          </span>
                          {!isLocked && (
                            <span className="flex items-center gap-1.5 font-semibold text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                              {exam.format}
                            </span>
                          )}
                          {isLocked && (
                            <span className="flex items-center gap-1 font-bold text-amber-600 bg-amber-50/70 border border-amber-100 rounded px-2 py-0.5">
                              <Lock size={11} />
                              Unlocks at 80% progress
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div>
                      {isBooked ? (
                        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-[13px] font-bold shadow-sm">
                          <CheckCircle2 size={15} />
                          Seat Confirmed
                        </div>
                      ) : isRegistered ? (
                        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl text-[13px] font-bold shadow-sm">
                          <CheckCircle2 size={15} />
                          Registered
                        </div>
                      ) : isLocked ? (
                        <button
                          disabled
                          className="px-5 py-2.5 bg-slate-100 border border-slate-200 text-slate-400 text-[13px] font-bold rounded-xl flex items-center gap-1 cursor-not-allowed"
                        >
                          Locked
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAction(exam)}
                          className="px-5 py-2.5 bg-[#004AC6] hover:bg-[#003A9E] text-white text-[13px] font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg shadow-blue-500/10 active:scale-[0.98]"
                        >
                          {exam.status === "bookable" ? "Book a Seat" : "Register Now"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Grid: Proctored Environment & Exam Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Proctored Environment Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <AlertCircle size={18} className="text-amber-500" />
                </div>
                <h3 className="text-[14px] font-extrabold text-slate-800">Proctored Environment</h3>
              </div>
              <ul className="space-y-3.5">
                {[
                  "Webcam must be active throughout the exam.",
                  "Stable internet connection is required.",
                  "Browser lock-on active (no switching tabs)."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 text-[#004AC6] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className="leading-tight mt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exam Outcome Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Shield size={18} className="text-emerald-500" />
                </div>
                <h3 className="text-[14px] font-extrabold text-slate-800">Exam Outcome</h3>
              </div>
              <ul className="space-y-3.5">
                {[
                  "Instant automated results for MCQs.",
                  "Detailed essay feedback within 48 hours.",
                  "National Z-score prediction report generated."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 text-[#004AC6] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Zap size={11} className="fill-blue-500 text-blue-500" />
                    </span>
                    <span className="leading-tight mt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ─────────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Eligibility Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[14px] font-extrabold text-slate-800">Eligibility</h3>
              <Shield size={16} className="text-slate-400" />
            </div>

            <div className="space-y-5">
              {/* Biology progress */}
              <div>
                <div className="flex justify-between text-[11px] font-extrabold mb-1">
                  <span className="text-emerald-600">BIOLOGY REVISION</span>
                  <span className="text-slate-700">{progressBio}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressBio}%` }}
                  />
                </div>
                <p className="flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-emerald-600">
                  <CheckCircle2 size={12} className="flex-shrink-0" />
                  Unlocked for Mock #4
                </p>
              </div>

              {/* Maths progress */}
              <div>
                <div className="flex justify-between text-[11px] font-extrabold mb-1">
                  <span className="text-orange-600">MATHS REVISION</span>
                  <span className="text-slate-700">{progressMaths}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressMaths}%` }}
                  />
                </div>
                <p className="flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-orange-600">
                  <Lock size={12} className="flex-shrink-0" />
                  Need 70% for Mock #3
                </p>
              </div>

              {/* Chemistry progress */}
              <div>
                <div className="flex justify-between text-[11px] font-extrabold mb-1">
                  <span className="text-purple-600">CHEMISTRY REVISION</span>
                  <span className="text-slate-700">{progressChem}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progressChem}%` }}
                  />
                </div>
                <p className="flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-red-500">
                  <Lock size={12} className="flex-shrink-0 text-red-400" />
                  Locked - 4 units remaining
                </p>
              </div>
            </div>

            {/* Complete Units Button */}
            <Link
              to="/revision"
              className="mt-6 w-full py-2.5 bg-blue-50 hover:bg-blue-100 border border-blue-100 text-[#004AC6] text-[13px] font-extrabold rounded-xl transition-all duration-200 flex items-center justify-center shadow-sm"
            >
              Complete Units to Unlock
            </Link>
          </div>

          {/* Sharpen Your Strategy Promo Card */}
          <div className="relative rounded-2xl overflow-hidden shadow-md group">
            {/* Background Image with blur loading */}
            <div className="absolute inset-0 bg-slate-900">
              <img
                src={strategyBanner}
                alt="Strategy study"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

            <div className="relative z-10 p-6 flex flex-col justify-end min-h-[220px]">
              <h4 className="text-[20px] font-black text-white leading-snug mb-2">
                Sharpen Your Strategy
              </h4>
              <p className="text-[12px] text-slate-300 leading-relaxed mb-5">
                Mocks are the best way to identify weak points before the real deal.
              </p>

              {/* Student avatars register indicator */}
              <div className="flex items-center gap-3.5">
                <div className="flex -space-x-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 border border-slate-950 flex items-center justify-center text-[9px] font-bold text-white uppercase shadow-md shadow-black/20">
                    KP
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 border border-slate-950 flex items-center justify-center text-[9px] font-bold text-white uppercase shadow-md shadow-black/20">
                    RN
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 border border-slate-950 flex items-center justify-center text-[9px] font-bold text-white uppercase shadow-md shadow-black/20">
                    SS
                  </div>
                </div>
                <span className="text-[11px] font-extrabold text-white/90">
                  +1,240 students registered this week
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Booking / Registration Confirmation Modal */}
      {bookingModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xl max-w-md w-full overflow-hidden p-6 relative">
            <button
              onClick={() => setBookingModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#004AC6]">
                <Sparkles size={20} className="fill-[#004AC6]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">
                {bookingModal.status === "bookable" ? "Book Your Seat" : "Exam Registration"}
              </h3>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              You are completing details for <span className="font-extrabold text-slate-800">{bookingModal.title}</span>.
            </p>

            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5 space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400 uppercase tracking-wide">Subject</span>
                <span className="font-bold text-slate-800">{bookingModal.subject}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400 uppercase tracking-wide">Session</span>
                <span className="font-bold text-slate-800">{bookingModal.session}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400 uppercase tracking-wide">Time Slot</span>
                <span className="font-bold text-slate-800">{bookingModal.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-slate-400 uppercase tracking-wide">Structure</span>
                <span className="font-bold text-slate-800">{bookingModal.format}</span>
              </div>
            </div>

            {bookingModal.status === "bookable" && (
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                  Select Exam Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="border border-blue-200 bg-blue-50/50 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer text-center hover:border-blue-300 transition-colors">
                    <input type="radio" name="mode" defaultChecked className="mb-2 accent-[#004AC6]" />
                    <span className="text-[12px] font-bold text-slate-800">Online Proctored</span>
                    <span className="text-[10px] text-slate-400">Via Webcam & Browser Lock</span>
                  </label>
                  <label className="border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer text-center hover:bg-slate-50 transition-colors">
                    <input type="radio" name="mode" className="mb-2 accent-[#004AC6]" />
                    <span className="text-[12px] font-bold text-slate-800">Physical Center</span>
                    <span className="text-[10px] text-slate-400">Sasnaka Hall (Colombo 07)</span>
                  </label>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setBookingModal(null)}
                className="flex-1 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-extrabold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                className="flex-1 py-2.5 bg-[#004AC6] hover:bg-[#003A9E] text-white text-xs font-extrabold rounded-xl transition-colors shadow-md shadow-blue-500/10"
              >
                {bookingModal.status === "bookable" ? "Confirm Seat" : "Complete Registration"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Calendar Modal */}
      {showCalendarModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xl max-w-lg w-full overflow-hidden p-6 relative">
            <button
              onClick={() => setShowCalendarModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#004AC6]">
                <CalendarDays size={20} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">Mock Exam Calendar</h3>
            </div>

            <p className="text-xs text-slate-500 mb-5 leading-relaxed">
              Check upcoming Sasnaka Sansada exam schedules for May / June 2025. Select highlighted days to view session details.
            </p>

            {/* Calendar Grid (Simple representation of May/June 2025) */}
            <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50 mb-5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">May / June 2025</span>
                <span className="text-[10px] text-slate-400 font-semibold">G.C.E. A/L Mock Sessions</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-2 border-b border-slate-100 pb-1">
                <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {/* May 2025 days */}
                <span className="text-slate-300 py-1.5">18</span>
                <span className="text-slate-300 py-1.5">19</span>
                {/* Bio Mock Day */}
                <button
                  onClick={() => setSelectedCalendarDate("20")}
                  className={`py-1.5 rounded-lg text-xs font-black relative flex items-center justify-center ${
                    selectedCalendarDate === "20"
                      ? "bg-[#004AC6] text-white shadow-md shadow-blue-500/20"
                      : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  }`}
                >
                  20
                  <span className="absolute bottom-1 w-1 h-1 bg-emerald-500 rounded-full"></span>
                </button>
                <span className="text-slate-600 py-1.5">21</span>
                <span className="text-slate-600 py-1.5">22</span>
                <span className="text-slate-600 py-1.5">23</span>
                <span className="text-slate-600 py-1.5">24</span>
                <span className="text-slate-600 py-1.5">25</span>
                <span className="text-slate-600 py-1.5">26</span>
                <span className="text-slate-600 py-1.5">27</span>
                <span className="text-slate-600 py-1.5">28</span>
                <span className="text-slate-600 py-1.5">29</span>
                <span className="text-slate-600 py-1.5">30</span>
                <span className="text-slate-600 py-1.5">31</span>
                {/* June 2025 days */}
                <span className="text-slate-600 py-1.5">01</span>
                <span className="text-slate-600 py-1.5">02</span>
                <span className="text-slate-600 py-1.5">03</span>
                <span className="text-slate-600 py-1.5">04</span>
                {/* Maths Mock Day */}
                <button
                  onClick={() => setSelectedCalendarDate("05")}
                  className={`py-1.5 rounded-lg text-xs font-black relative flex items-center justify-center ${
                    selectedCalendarDate === "05"
                      ? "bg-[#004AC6] text-white shadow-md shadow-blue-500/20"
                      : "bg-orange-100 text-orange-800 border border-orange-300"
                  }`}
                >
                  05
                  <span className="absolute bottom-1 w-1 h-1 bg-orange-500 rounded-full"></span>
                </button>
                <span className="text-slate-600 py-1.5">06</span>
                <span className="text-slate-600 py-1.5">07</span>
                <span className="text-slate-600 py-1.5">08</span>
                <span className="text-slate-600 py-1.5">09</span>
                <span className="text-slate-600 py-1.5">10</span>
                <span className="text-slate-600 py-1.5">11</span>
                <span className="text-slate-600 py-1.5">12</span>
                <span className="text-slate-600 py-1.5">13</span>
                <span className="text-slate-600 py-1.5">14</span>
                <span className="text-slate-600 py-1.5">15</span>
                <span className="text-slate-600 py-1.5">16</span>
                <span className="text-slate-600 py-1.5">17</span>
                {/* Chem Mock Day */}
                <button
                  onClick={() => setSelectedCalendarDate("18")}
                  className={`py-1.5 rounded-lg text-xs font-black relative flex items-center justify-center ${
                    selectedCalendarDate === "18"
                      ? "bg-[#004AC6] text-white shadow-md shadow-blue-500/20"
                      : "bg-purple-100 text-purple-800 border border-purple-300"
                  }`}
                >
                  18
                  <span className="absolute bottom-1 w-1 h-1 bg-purple-500 rounded-full"></span>
                </button>
                <span className="text-slate-600 py-1.5">19</span>
                <span className="text-slate-600 py-1.5">20</span>
              </div>
            </div>

            {/* Selected Date Session Details */}
            {selectedCalendarDate && calendarEvents[selectedCalendarDate] && (
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs">
                <p className="font-extrabold text-[#004AC6] text-xs mb-1 uppercase tracking-wide">
                  Session Details: Date {selectedCalendarDate}
                </p>
                <div className="space-y-1.5 mt-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Event:</span>
                    <span className="font-bold text-slate-800">{calendarEvents[selectedCalendarDate].title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Time:</span>
                    <span className="font-bold text-slate-800">{calendarEvents[selectedCalendarDate].time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Type:</span>
                    <span className="font-bold text-slate-850 bg-white border border-slate-200 rounded px-1.5 py-0.5">
                      {calendarEvents[selectedCalendarDate].type}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowCalendarModal(false)}
              className="mt-5 w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold rounded-xl transition-colors"
            >
              Close Calendar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockExamSchedullingPage;
